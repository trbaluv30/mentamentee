import { createRecord } from "@/lib/airtable";
import { CONTACT_NOTICE_VERSION, MENTOR_CONTACT_ACKS, ackName } from "@/lib/contact-privacy";
import { COUNTRY_CODES } from "@/lib/countries";
import { guardFormPost } from "@/lib/guard";
import { FormReader, backWithError, redirectTo } from "@/lib/form";
import {
  DESTINATIONS,
  EXAMS,
  FRAMEWORK_STAGES,
  HEARD_FROM,
  HOURS_PER_MONTH,
  MENTOR_STAGES,
  PROFESSIONS,
  values,
} from "@/lib/options";

export const runtime = "nodejs";

const TABLE = process.env.AIRTABLE_MENTORS_TABLE || "Mentor Applications";
const PRIVACY_VERSION = "waitlist-draft-2026-12-11b";
const BACK = "/become-a-mentor";

export async function POST(req: Request) {
  const refused = await guardFormPost(req, "mentor-application");
  if (refused) return refused;
  const f = new FormReader(await req.formData());
  if (f.isBot()) return redirectTo(req, "/thanks?for=mentor");

  const record = {
    "Full name": f.text("full_name", { required: true, max: 120, label: "Full name" }),
    Email: f.email("email", { required: true, label: "Email" }),
    // Required for mentors. Many US mentors don't use WhatsApp, so it is a plain mobile number with a WhatsApp tick box.
    "Mobile number": f.text("mobile", { max: 25 }),
    "On WhatsApp": f.checked("on_whatsapp"),
    LinkedIn: f.url("linkedin", { host: /(^|\.)linkedin\.com$/i, label: "LinkedIn profile" }),
    "Home country": f.choice("home_country", COUNTRY_CODES, { required: true, label: "Home country" }),
    "Country now": f.choice("current_country", COUNTRY_CODES, {
      required: true,
      label: "Where you live now",
    }),
    Profession: f.choice("profession", values(PROFESSIONS), { required: true, label: "Profession" }),
    "Current stage": f.choice("stage", values(MENTOR_STAGES), { required: true, label: "Current stage" }),
    Specialty: f.text("specialty", { max: 120 }),
    "Exams cleared": f.many("exams", values(EXAMS)),
    "Registration body": f.text("registration_body", { max: 160 }),
    "Can advise on": f.many("destinations", values(DESTINATIONS), { required: true, label: "destination" }),
    "Framework stages": f.many("framework_stages", values(FRAMEWORK_STAGES), {
      required: true,
      label: "stage you can guide",
    }),
    "Hours per month": f.choice("hours", values(HOURS_PER_MONTH), { required: true, label: "Hours per month" }),
    "Other languages": f.text("languages", { max: 120 }),
    Motivation: f.text("motivation", { required: true, max: 1500, label: "Why you want to mentor" }),
    "Heard from": f.choice("heard_from", values(HEARD_FROM)),
    Timezone: f.text("tz", { max: 60 }),
    "Confirms 18+": f.checked("adult"),
    "Verification consent": f.checked("consent_verification"),
    "Peer guide acknowledgement": f.checked("peer_guide_ack"),
    "Privacy consent": f.checked("consent_privacy"),
    // True only when every "I understand" contact-privacy box was ticked.
    "Contact privacy acknowledgement": MENTOR_CONTACT_ACKS.every((_, i) => f.checked(ackName(i))),
    "Contact notice version": CONTACT_NOTICE_VERSION,
    "Privacy notice version": PRIVACY_VERSION,
    Status: "New",
  };

  // Mentors must give both, so we can verify them. Mentees never see the number.
  if (!record["Mobile number"]) f.errors.push("Please add your mobile number");
  else if (!/^\+[0-9 ()-]{7,20}$/.test(record["Mobile number"]))
    f.errors.push("Please start your mobile number with + and your country code");
  if (!record.LinkedIn) f.errors.push("Please add your LinkedIn profile link");
  else if (!/^https?:\/\/([a-z]{2,3}\.)?linkedin\.com\/in\/[^/?#]+/i.test(record.LinkedIn))
    f.errors.push("Please use your LinkedIn profile link, like linkedin.com/in/your-name");
  if (!record["Confirms 18+"]) f.errors.push("Mentors must be 18 or older");
  if (!record["Verification consent"]) f.errors.push("Please agree to identity and credential verification");
  if (!record["Peer guide acknowledgement"])
    f.errors.push("Please confirm that you mentor as a peer guide, not as a legal, immigration or medical adviser");
  if (!record["Contact privacy acknowledgement"])
    f.errors.push("Please tick every box under \"Your contact details stay private\"");
  if (!record["Privacy consent"]) f.errors.push("Please agree to the privacy notice so we can store your details");

  if (f.errors.length) return backWithError(req, BACK, f.errors);

  const fields = Object.fromEntries(
    Object.entries(record).filter(([, v]) => v !== "" && !(Array.isArray(v) && v.length === 0)),
  );

  const result = await createRecord(TABLE, fields);
  if (!result.ok) {
    console.error("[mentor-application] save failed:", result.error);
    return backWithError(req, BACK, ["Something went wrong on our side and your application was not saved. Please try again in a minute"]);
  }
  return redirectTo(req, "/thanks?for=mentor");
}
