import { createRecord } from "@/lib/airtable";
import { CONTACT_NOTICE_VERSION, MENTEE_CONTACT_ACKS, ackName } from "@/lib/contact-privacy";
import { ADULT_AGE, MIN_AGE, ageBand, readDob } from "@/lib/age";
import { CORRIDORS } from "@/lib/corridors";
import { COUNTRY_CODES } from "@/lib/countries";
import { guardFormPost } from "@/lib/guard";
import { FormReader, backWithError, redirectTo } from "@/lib/form";
import {
  BUDGET_BANDS,
  DESTINATIONS,
  EXAMS,
  HEARD_FROM,
  MENTEE_STAGES,
  PROFESSIONS,
  targetYears,
  values,
} from "@/lib/options";

export const runtime = "nodejs";

const TABLE = process.env.AIRTABLE_WAITLIST_TABLE || "Waitlist";
const PRIVACY_VERSION = "waitlist-draft-2026-12-11b";

export async function POST(req: Request) {
  const refused = await guardFormPost(req, "waitlist");
  if (refused) return refused;
  const fd = await req.formData();
  const f = new FormReader(fd);
  // Send people back to the same journey page they started from.
  const journey = fd.get("corridor");
  const BACK = typeof journey === "string" && /^[a-z-]{1,60}$/.test(journey) ? `/join?journey=${journey}` : "/join";
  if (f.isBot()) return redirectTo(req, "/thanks?for=mentee");

  // We ask for the date of birth, then work out the age ourselves (in the person's own time zone).
  const tz = f.text("tz", { max: 60 });
  const dob = readDob(f.text("dob_day", { max: 2 }), f.text("dob_month", { max: 2 }), f.text("dob_year", { max: 4 }), tz);
  if (dob.ok && dob.age < MIN_AGE) {
    // Nothing is saved for people under 16.
    return backWithError(req, BACK, [
      `Ment-a-Mentee is for people aged ${MIN_AGE} and over. Please come back when you turn ${MIN_AGE}. We'd love to help you then`,
    ]);
  }
  if (!dob.ok) f.errors.push(dob.error);
  const age = dob.ok ? dob.age : undefined;
  const isMinor = age !== undefined && age < ADULT_AGE;

  const record = {
    "Full name": f.text("full_name", { required: true, max: 120, label: "Full name" }),
    Email: f.email("email", { required: true, label: "Email" }),
    WhatsApp: f.phone("whatsapp"),
    // Optional, adults only. Never shown to mentors.
    LinkedIn: isMinor ? "" : f.url("linkedin", { host: /(^|\.)linkedin\.com$/i, label: "LinkedIn profile" }),
    "Date of birth": dob.ok ? dob.iso : "",
    "Age at sign-up": age,
    "Age band": age === undefined ? "" : ageBand(age),
    "Under 18": isMinor,
    // Only keep guardian details when they are needed (data minimisation).
    "Guardian name": isMinor ? f.text("guardian_name", { max: 120 }) : "",
    "Guardian email": isMinor ? f.email("guardian_email", { label: "Parent or guardian email" }) : "",
    "Home country": f.choice("home_country", COUNTRY_CODES, { required: true, label: "Home country" }),
    "Country of residence": f.choice("residence_country", COUNTRY_CODES, {
      required: true,
      label: "Where you live now",
    }),
    Profession: f.choice("profession", values(PROFESSIONS), { required: true, label: "Profession" }),
    "Current stage": f.choice("stage", values(MENTEE_STAGES), { required: true, label: "Current stage" }),
    Destinations: f.many("destinations", values([...DESTINATIONS, { value: "UNSURE", label: "" }]), {
      required: true,
      label: "destination",
    }),
    "Target year": f.choice("target_year", values(targetYears(new Date().getFullYear() - 1))),
    "Exams taken or planned": f.many("exams", values(EXAMS)),
    "Biggest question": f.text("biggest_question", { required: true, max: 1000, label: "Your biggest question" }),
    "Budget per session": f.choice("budget", values(BUDGET_BANDS)),
    "Other languages": f.text("languages", { max: 120 }),
    "Heard from": f.choice("heard_from", values(HEARD_FROM)),
    Corridor: f.choice("corridor", new Set(CORRIDORS.map((c) => c.slug))),
    Timezone: tz,
    "Privacy consent": f.checked("consent_privacy"),
    // Policy: no marketing to under-18s, whatever box was ticked.
    "Updates consent": isMinor ? false : f.checked("consent_updates"),
    "Guardian confirmed": isMinor ? f.checked("guardian_confirm") : false,
    // True only when every "I understand" contact-privacy box was ticked.
    "Contact privacy acknowledgement": MENTEE_CONTACT_ACKS.every((_, i) => f.checked(ackName(i))),
    "Contact notice version": CONTACT_NOTICE_VERSION,
    "Privacy notice version": PRIVACY_VERSION,
    Status: "New",
  };

  if (!record["Contact privacy acknowledgement"])
    f.errors.push("Please tick every box under \"Your contact details stay private\"");
  if (!record["Privacy consent"]) f.errors.push("Please agree to the privacy notice so we can store your details");
  if (isMinor) {
    if (!record["Guardian name"] || !record["Guardian email"]) {
      f.errors.push("You are under 18, so please add a parent or guardian's name and email");
    }
    if (record["Guardian email"] && record["Guardian email"] === record.Email) {
      f.errors.push("Please use your parent or guardian's own email, not yours");
    }
    if (!record["Guardian confirmed"]) f.errors.push("Please confirm your parent or guardian knows you are joining");
  }

  if (f.errors.length) return backWithError(req, BACK, f.errors);

  // Drop empty values so Airtable doesn't reject blank select fields.
  const fields = Object.fromEntries(
    Object.entries(record).filter(([, v]) => v !== "" && v !== undefined && !(Array.isArray(v) && v.length === 0)),
  );

  const result = await createRecord(TABLE, fields);
  if (!result.ok) {
    console.error("[waitlist] save failed:", result.error);
    return backWithError(req, BACK, ["Something went wrong on our side and your details were not saved. Please try again in a minute"]);
  }
  return redirectTo(req, `/thanks?for=mentee${isMinor ? "&minor=1" : ""}`);
}
