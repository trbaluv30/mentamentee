// Shared option lists for both forms. The `value` is what gets stored in Airtable,
// and mirrors the enums in the platform blueprint (Section 4.1) so the Phase 2
// Postgres migration is a straight copy.

export type Option = { value: string; label: string };

export const DESTINATIONS: Option[] = [
  { value: "US", label: "United States" },
  { value: "AU", label: "Australia" },
  { value: "NZ", label: "New Zealand" },
];

export const PROFESSIONS: Option[] = [
  { value: "medicine", label: "Medicine (Doctor)" },
  { value: "nursing", label: "Nursing" },
  { value: "physiotherapy", label: "Physiotherapy" },
];

export const MENTEE_STAGES: Option[] = [
  { value: "high_school", label: "High School (Year 11–12 / A-Levels / HSC)" },
  { value: "uni_early", label: "University, 1st or 2nd Year" },
  { value: "uni_mid", label: "University, 3rd or 4th Year" },
  { value: "uni_final", label: "University, Final Year" },
  { value: "intern", label: "Internship / House Job / CRRI" },
  { value: "graduate", label: "Graduated, Preparing for Licensing Exams" },
  { value: "early_career", label: "Working Professional (Early Career)" },
];

export const MENTOR_STAGES: Option[] = [
  { value: "uni_mid", label: "University Student, 3rd or 4th Year" },
  { value: "uni_final", label: "University Student, Final Year" },
  { value: "intern", label: "Intern / House Officer / CRRI" },
  { value: "graduate_exam_cleared", label: "Graduate Who Has Cleared Licensing Exams" },
  { value: "resident_y1", label: "1st-Year Resident / PGY-1 / Intern Abroad" },
  { value: "resident_senior", label: "Senior Resident / Registrar" },
  { value: "junior_nurse", label: "Practising Nurse (0–5 Years Abroad)" },
  { value: "junior_physio", label: "Practising Physiotherapist (0–5 Years Abroad)" },
  { value: "attending_consultant", label: "Attending / Consultant" },
  { value: "senior_nurse_physio", label: "Senior Nurse or Physiotherapist (5+ Years)" },
];

export const EXAMS: Option[] = [
  { value: "IELTS", label: "IELTS" },
  { value: "OET", label: "OET" },
  { value: "USMLE_STEP1", label: "USMLE Step 1" },
  { value: "USMLE_STEP2CK", label: "USMLE Step 2 CK" },
  { value: "USMLE_STEP3", label: "USMLE Step 3" },
  { value: "NCLEX_RN", label: "NCLEX-RN" },
  { value: "AMC_MCQ", label: "AMC MCQ" },
  { value: "AMC_CLINICAL", label: "AMC Clinical / WBA" },
  { value: "NZREX", label: "NZREX Clinical" },
  { value: "NMBA_OSCE", label: "NMBA OBA (NCLEX + OSCE, Australia)" },
  { value: "NPTE", label: "NPTE (US Physio)" },
  { value: "APC", label: "Australian Physiotherapy Council Exams" },
];

export const FRAMEWORK_STAGES: Option[] = [
  { value: "years_1_2", label: "Years 1–2: Choosing a School, Budget, Early English Prep" },
  { value: "years_3_4", label: "Years 3–4: Rotations, Research, First Licensing Exams" },
  { value: "years_5_6", label: "Years 5–6: Electives, LoRs, Residency / Registration" },
];

export const BUDGET_BANDS: Option[] = [
  { value: "under_15", label: "Under US$15" },
  { value: "15_30", label: "US$15–30" },
  { value: "30_60", label: "US$30–60" },
  { value: "60_plus", label: "More than US$60" },
  { value: "unsure", label: "Not Sure Yet" },
];

export const HOURS_PER_MONTH: Option[] = [
  { value: "1_2", label: "1–2 Hours" },
  { value: "3_5", label: "3–5 Hours" },
  { value: "6_10", label: "6–10 Hours" },
  { value: "10_plus", label: "More than 10 Hours" },
];

export const HEARD_FROM: Option[] = [
  { value: "instagram", label: "Instagram" },
  { value: "facebook", label: "Facebook" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "whatsapp", label: "WhatsApp Group" },
  { value: "youtube", label: "YouTube" },
  { value: "tiktok", label: "TikTok" },
  { value: "reddit", label: "Reddit" },
  { value: "friend", label: "A Friend or Classmate" },
  { value: "college", label: "My School or University" },
  { value: "search", label: "Google Search" },
  { value: "other", label: "Other" },
];

export function targetYears(from = new Date().getFullYear()): Option[] {
  const years = Array.from({ length: 8 }, (_, i) => String(from + i));
  return [...years.map((y) => ({ value: y, label: y })), { value: "unsure", label: "Not Sure Yet" }];
}

/** Values allowed for a field, used by the server to reject anything not on the list. */
export const values = (opts: Option[]) => new Set(opts.map((o) => o.value));
