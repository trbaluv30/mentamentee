// The free 5-Year Plan and the "Am I on track?" check (/plan).
// Everything here runs on the server from the plan template library. Nothing the student
// picks is saved: their answers live only in the page link.

import { CORRIDORS, type Corridor } from "./corridors";
import { COUNTRY_CODES, countryName } from "./countries";
import { DESTINATIONS, MENTEE_STAGES, PROFESSIONS } from "./options";
import { PLAN_TEMPLATES, type PlanMilestone } from "./plan-templates";

export type Band = "Y12" | "Y34" | "Y56";
export type Profession = "medicine" | "nursing" | "physiotherapy";
export type Destination = "US" | "AU" | "NZ";

export const BAND_INFO: Record<Band, { label: string; months: number; mentor: string }> = {
  Y12: { label: "Years 1–2", months: 12, mentor: "a final-year student from a country like yours" },
  Y34: { label: "Years 3–4", months: 18, mentor: "a recent graduate who just passed the exam you are facing" },
  Y56: { label: "Years 5–6", months: 24, mentor: "a junior doctor, nurse or physio already working abroad" },
};
const BANDS: Band[] = ["Y12", "Y34", "Y56"];

const PROF_CODE: Record<Profession, string> = { medicine: "MED", nursing: "NUR", physiotherapy: "PHY" };
const PROF_WORD: Record<Profession, string> = { medicine: "doctor", nursing: "nurse", physiotherapy: "physio" };

/** Where each stage from the join form starts in the 5–6 year framework. */
const STAGE_BAND: Record<string, Band> = {
  high_school: "Y12",
  uni_early: "Y12",
  uni_mid: "Y34",
  uni_final: "Y56",
  intern: "Y56",
  graduate: "Y56",
  early_career: "Y56",
};

/** Official bodies to check every step with. Links only; we are not affiliated with any of them. */
export const OFFICIAL_BODIES: Record<Profession, Record<Destination, { name: string; url: string }[]>> = {
  medicine: {
    US: [
      { name: "ECFMG / Intealth", url: "https://www.ecfmg.org" },
      { name: "USMLE", url: "https://www.usmle.org" },
      { name: "NRMP (the Match)", url: "https://www.nrmp.org" },
    ],
    AU: [
      { name: "Australian Medical Council", url: "https://www.amc.org.au" },
      { name: "Medical Board of Australia (AHPRA)", url: "https://www.medicalboard.gov.au" },
    ],
    NZ: [{ name: "Medical Council of New Zealand", url: "https://www.mcnz.org.nz" }],
  },
  nursing: {
    US: [
      { name: "NCSBN (NCLEX)", url: "https://www.ncsbn.org" },
      { name: "CGFNS International", url: "https://www.cgfns.org" },
    ],
    AU: [
      { name: "Nursing and Midwifery Board of Australia", url: "https://www.nursingmidwiferyboard.gov.au" },
      { name: "AHPRA", url: "https://www.ahpra.gov.au" },
    ],
    NZ: [{ name: "Nursing Council of New Zealand", url: "https://www.nursingcouncil.org.nz" }],
  },
  physiotherapy: {
    US: [
      { name: "FSBPT (NPTE)", url: "https://www.fsbpt.org" },
      { name: "FCCPT", url: "https://www.fccpt.org" },
    ],
    AU: [
      { name: "Australian Physiotherapy Council", url: "https://physiocouncil.com.au" },
      { name: "Physiotherapy Board of Australia", url: "https://www.physiotherapyboard.gov.au" },
    ],
    NZ: [{ name: "Physiotherapy Board of New Zealand", url: "https://www.physioboard.org.nz" }],
  },
};

export type PlanInput = { from: string; profession: Profession; to: Destination; stage: string };

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const many = (v: string | string[] | undefined) => (Array.isArray(v) ? v : v ? [v] : []);

/** Reads and checks the page link. Anything not on our lists is dropped. */
export function readPlanParams(sp: Record<string, string | string[] | undefined>) {
  const from = one(sp.from).toUpperCase();
  const profession = one(sp.profession);
  const to = one(sp.to).toUpperCase();
  const stage = one(sp.stage);
  const draft = {
    from: COUNTRY_CODES.has(from) ? from : "",
    profession: PROFESSIONS.some((p) => p.value === profession) ? (profession as Profession) : undefined,
    to: DESTINATIONS.some((d) => d.value === to) ? (to as Destination) : undefined,
    stage: MENTEE_STAGES.some((s) => s.value === stage) ? stage : "",
  };
  const input: PlanInput | null =
    draft.from && draft.profession && draft.to && draft.stage
      ? { from: draft.from, profession: draft.profession, to: draft.to, stage: draft.stage }
      : null;
  return {
    draft,
    input,
    checked: one(sp.checked) === "1",
    done: new Set(many(sp.done).filter((d) => /^Y\d\d\.[A-Z0-9-]{3,20}$/.test(d)).slice(0, 40)),
  };
}

export type DatedMilestone = PlanMilestone & { key: string; due: Date };
export type PlanBand = { band: Band; start: Date; milestones: DatedMilestone[] };

const addMonths = (d: Date, n: number) => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1));
export const monthYear = (d: Date) => d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

function bandMilestones(input: PlanInput, band: Band): (PlanMilestone & { key: string })[] {
  const list = PLAN_TEMPLATES[`${PROF_CODE[input.profession]}-${input.to}-${band}`] ?? [];
  return list
    .filter((m) => !(m.code === "O-ADMIT" && input.stage !== "high_school")) // "get a place" is for school students only
    .map((m) => ({ ...m, key: `${band}.${m.code}` }));
}

/** The student's own dated plan, from their stage today to their first job abroad. */
export function buildPlan(input: PlanInput, today = new Date()): PlanBand[] {
  const startBand = STAGE_BAND[input.stage] ?? "Y12";
  let start = addMonths(today, 0);
  const out: PlanBand[] = [];
  for (const band of BANDS.slice(BANDS.indexOf(startBand))) {
    out.push({
      band,
      start,
      milestones: bandMilestones(input, band).map((m) => ({ ...m, due: addMonths(start, m.month - 1) })),
    });
    start = addMonths(start, BAND_INFO[band].months);
  }
  return out;
}

/**
 * "Am I on track?" questions: the things a student at this stage should already have done.
 * School and early-uni students get the Years 1–2 basics. Later stages are checked on the
 * stage before theirs, plus the budget (the most common money mistake).
 */
export function trackQuestions(input: PlanInput) {
  const startBand = STAGE_BAND[input.stage] ?? "Y12";
  const skip = new Set(["G-REVIEW", "O-ADMIT"]);
  if (startBand === "Y12") {
    return bandMilestones(input, "Y12").filter((m) => !skip.has(m.code) && m.month <= 6);
  }
  const prev: Band = startBand === "Y34" ? "Y12" : "Y34";
  const qs = bandMilestones(input, prev).filter((m) => !skip.has(m.code) && !(prev === "Y34" && m.code === "G-GOAL"));
  if (prev === "Y34") {
    const budget = bandMilestones(input, "Y12").find((m) => m.code === "G-BUDGET");
    if (budget) qs.unshift(budget);
  }
  return qs;
}

export type TrackResult = { score: number; level: "green" | "amber" | "red"; missing: ReturnType<typeof trackQuestions> };

export function scoreTrack(input: PlanInput, done: Set<string>): TrackResult {
  const qs = trackQuestions(input);
  const yes = qs.filter((q) => done.has(q.key)).length;
  const score = qs.length ? Math.round((yes / qs.length) * 100) : 100;
  return {
    score,
    level: score >= 80 ? "green" : score >= 50 ? "amber" : "red",
    missing: qs.filter((q) => !done.has(q.key)),
  };
}

export function planTitle(input: PlanInput) {
  const dest = DESTINATIONS.find((d) => d.value === input.to)!.label;
  return `${countryName(input.from)} → ${dest}, as a ${PROF_WORD[input.profession]}`;
}

/** The journey landing page that matches this plan, if we have one. */
export function matchingCorridor(input: PlanInput): Corridor | undefined {
  return CORRIDORS.find((c) => c.from === input.from && c.profession === input.profession && c.to.includes(input.to));
}

export function planQuery(input: PlanInput, extra: Record<string, string> = {}) {
  return new URLSearchParams({ ...input, ...extra }).toString();
}
