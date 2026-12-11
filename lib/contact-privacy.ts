// "I understand" statements shown at sign-up. Each one is a required tick box.
// Keep in step with: ToS s.11 (keep it on the Platform) and s.12.8 / s.13 (under-18s),
// Mentor Agreement s.10.2(d) and s.11, and architecture doc 08 s.5 (who sees what).
// If you change the wording, bump CONTACT_NOTICE_VERSION so we know which text each person agreed to.

export const CONTACT_NOTICE_VERSION = "contact-privacy-2026-12-11";

export const CONTACT_NOTICE_WHY =
  "We keep contact details private. This keeps you safe, protects your money, and keeps every booking fair.";

export const MENTEE_CONTACT_ACKS = [
  "I understand that mentors never see my phone number, email, LinkedIn or date of birth on Ment-a-Mentee.",
  "I understand that a mentor sees only my first name and last initial (like “Priya K.”). After I book, they also see my 5-Year Roadmap form.",
  "I understand that before I pay, I see only a mentor’s first name and last initial (like “Aisha S.”), their stage, price and badges. I see their full name and LinkedIn after I book and pay.",
  "I understand that I may share my phone number or email during a paid video call, if I want to. I will not share them before that. If I am under 18, I will not share them at all.",
  "I understand that for 12 months after I meet a mentor here, I must book and pay for all mentoring on Ment-a-Mentee. If I pay a mentor directly, I lose refunds and safety help.",
] as const;

export const MENTOR_CONTACT_ACKS = [
  "I understand that before a mentee pays, they see only my first name and last initial (like “Aisha S.”), my stage, my price and my badges.",
  "I understand that a mentee sees my full name and LinkedIn only after they book and pay for a session with me.",
  "I understand that mentees never see my phone number or email on Ment-a-Mentee, and I never see theirs.",
  "I understand that I may share my phone number or email during a paid video call with an adult mentee, if I want to. I will never share or ask for contact details before payment.",
  "I understand that I must never share or ask for contact details with a mentee under 18. All contact with them stays on Ment-a-Mentee.",
  "I understand that for 12 months after I meet a mentee here, all paid mentoring must be booked and paid on Ment-a-Mentee. Taking payment outside breaks my Mentor Agreement.",
] as const;

export const ackName = (i: number) => `contact_ack_${i + 1}`;
