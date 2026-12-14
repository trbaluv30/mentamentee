// Date of birth helpers for the mentee "find a mentor" form.
// We ask for the date of birth (not an age band) so we can:
//   1. check the person is 16 or older (Terms 5.1, verification module Level 0),
//   2. know when a parent or guardian must join (16 and 17), and
//   3. send a short birthday message.

export const MIN_AGE = 16; // Youngest age allowed to join.
export const ADULT_AGE = 18; // Age of majority in every source country we serve.
const MAX_AGE = 100;

export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Birth years for the form: from 10 years ago back to 90 years ago (newest first). */
export function birthYears(now = new Date()): number[] {
  const thisYear = now.getUTCFullYear();
  return Array.from({ length: 81 }, (_, i) => thisYear - 10 - i);
}

/** Today's date (year, month 1–12, day) in the person's time zone, or UTC if the zone is missing or unknown. */
export function todayIn(timeZone?: string, now = new Date()): { y: number; m: number; d: number } {
  try {
    if (timeZone) {
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).formatToParts(now);
      const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
      const y = get("year");
      const m = get("month");
      const d = get("day");
      if (y && m && d) return { y, m, d };
    }
  } catch {
    // Unknown time zone: fall back to UTC below.
  }
  return { y: now.getUTCFullYear(), m: now.getUTCMonth() + 1, d: now.getUTCDate() };
}

export type DobResult = { ok: true; iso: string; age: number } | { ok: false; error: string };

/** Checks a day/month/year from the form and works out the age in full years. */
export function readDob(day: string, month: string, year: string, timeZone?: string, now = new Date()): DobResult {
  if (!day || !month || !year) return { ok: false, error: "Please choose the day, month and year you were born" };
  if (![day, month, year].every((v) => /^\d{1,4}$/.test(v))) return { ok: false, error: "Date of birth doesn't look right" };

  const d = Number(day);
  const m = Number(month);
  const y = Number(year);
  const date = new Date(Date.UTC(y, m - 1, d));
  // Rejects dates that don't exist, like 31 April or 29 February in a non-leap year.
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) {
    return { ok: false, error: "That date of birth doesn't exist. Please check the day and month" };
  }

  const today = todayIn(timeZone, now);
  let age = today.y - y;
  if (today.m < m || (today.m === m && today.d < d)) age -= 1;

  if (age < 0) return { ok: false, error: "Your date of birth can't be in the future" };
  if (age > MAX_AGE) return { ok: false, error: "Please check the year you were born" };

  const iso = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  return { ok: true, iso, age };
}

/** Same bands as the old age question, so existing Airtable views keep working. */
export function ageBand(age: number): string {
  if (age < MIN_AGE) return "under_16";
  if (age < ADULT_AGE) return "16_17";
  if (age < 25) return "18_24";
  return "25_plus";
}
