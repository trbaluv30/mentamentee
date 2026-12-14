// GENERATED from the project's plan template library
// (architecture/06-plan-templates/template_milestones.csv). Pathway facts checked 24 Nov 2026.
// Regulators change rules: re-check against each regulator's own website by 24 May 2027.
// Do not edit by hand: re-run the builder, then regenerate this file.

export type PlanMilestone = { code: string; title: string; what: string; month: number; outcome: boolean };

export const PLAN_FACTS_CHECKED = "24 November 2026";

export const PLAN_TEMPLATES: Record<string, PlanMilestone[]> = {
  "MED-US-Y12": [
    {
      "code": "G-GOAL",
      "title": "Write my 5-year goal",
      "what": "Write one page: where you want to work, in which job, and by which year. Your mentor checks it is realistic.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "G-BUDGET",
      "title": "Build my total budget",
      "what": "List every cost from now to your first job abroad: USMLE or NCLEX or NPTE fees, credential checks (ECFMG, CGFNS or FCCPT), English test, US electives or travel, application fees and the first months of living costs. Add how your family will pay, and a 15% buffer.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "P-SCHOOL",
      "title": "Check my school or program is accepted",
      "what": "Check the medical school is listed in the World Directory of Medical Schools (WDOMS) with an ECFMG note, and that it meets ECFMG's accreditation policy.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "P-PATH",
      "title": "Learn every step to United States",
      "what": "Draw your own timeline of these steps with target years: USMLE Step 1, USMLE Step 2 CK, OET Medicine, ECFMG Certification, then the NRMP Match.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "G-ENGLISH",
      "title": "Pick my English test and take a practice test",
      "what": "Choose the test your regulator accepts: OET Medicine (used by ECFMG for its English requirement; confirm on ecfmg.org). Take one full practice test and note your weakest skill.",
      "month": 3,
      "outcome": false
    },
    {
      "code": "P-HABIT",
      "title": "Build a weekly study habit",
      "what": "Set fixed study hours each week. Track them for 8 weeks in a row.",
      "month": 5,
      "outcome": false
    },
    {
      "code": "P-DOCS",
      "title": "Start my document folder",
      "what": "Save every mark sheet, syllabus, ID and certificate in one safe folder. Regulators ask for them years later.",
      "month": 6,
      "outcome": false
    },
    {
      "code": "O-ADMIT",
      "title": "Get a place on an accepted program (high-school students)",
      "what": "Apply to programs that passed the school check above. Skip if you are already enrolled.",
      "month": 9,
      "outcome": true
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 1-2)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 12,
      "outcome": false
    }
  ],
  "MED-US-Y34": [
    {
      "code": "G-GOAL",
      "title": "Update my 5-year goal",
      "what": "Check your goal and timeline still fit. Change them if your plans moved.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "P-ECFMGID",
      "title": "Get my USMLE/ECFMG ID and book Step 1",
      "what": "Open your ECFMG account, pick a test window and book Step 1. Step 1 is pass/fail.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "P-STEP1PLAN",
      "title": "Make my Step 1 study plan",
      "what": "Week-by-week plan with question banks and practice tests. Your mentor just passed and shares what worked.",
      "month": 3,
      "outcome": false
    },
    {
      "code": "O-STEP1",
      "title": "Pass USMLE Step 1",
      "what": "Sit and pass Step 1.",
      "month": 9,
      "outcome": true
    },
    {
      "code": "P-RESEARCH",
      "title": "Start one research project",
      "what": "Join a case report, audit or study. US programs value research.",
      "month": 8,
      "outcome": false
    },
    {
      "code": "O-PUBLISH",
      "title": "Get one abstract or paper published",
      "what": "Submit your work to a journal or conference.",
      "month": 16,
      "outcome": true
    },
    {
      "code": "P-STEP2PLAN",
      "title": "Plan Step 2 CK",
      "what": "Step 2 CK has a score and matters a lot for the Match. Plan it for a strong score.",
      "month": 12,
      "outcome": false
    },
    {
      "code": "O-ENGLISH",
      "title": "Pass my English test at the required score",
      "what": "Sit the real test. Reach the score your regulator needs in every section.",
      "month": 15,
      "outcome": true
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 3-4)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 18,
      "outcome": false
    }
  ],
  "MED-US-Y56": [
    {
      "code": "G-GOAL",
      "title": "Lock my final timeline",
      "what": "Set exact months for the last exams, applications and the move abroad.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "O-STEP2",
      "title": "Pass USMLE Step 2 CK",
      "what": "Sit Step 2 CK and aim for a strong score.",
      "month": 4,
      "outcome": true
    },
    {
      "code": "O-ELECTIVE",
      "title": "Finish US clinical experience",
      "what": "Do 2-3 months of US electives or observerships. Ask early; places fill up.",
      "month": 7,
      "outcome": true
    },
    {
      "code": "P-LORS",
      "title": "Get 3 US letters of recommendation",
      "what": "Ask US doctors who saw your work. Letters go straight into ERAS; nobody here reads them.",
      "month": 9,
      "outcome": false
    },
    {
      "code": "O-ECFMG",
      "title": "Get ECFMG Certification",
      "what": "Finish every ECFMG requirement. You need it before you can start residency.",
      "month": 10,
      "outcome": true
    },
    {
      "code": "P-ERAS",
      "title": "Submit my ERAS application",
      "what": "Polish your CV and personal statement with your mentor. Submit when ERAS opens.",
      "month": 11,
      "outcome": false
    },
    {
      "code": "P-INTERVIEW",
      "title": "Practise residency interviews",
      "what": "Do 2 mock interviews with your mentor.",
      "month": 13,
      "outcome": false
    },
    {
      "code": "O-MATCH",
      "title": "Match into a US residency",
      "what": "Submit your rank list and go through Match Week.",
      "month": 16,
      "outcome": true
    },
    {
      "code": "P-ARRIVE",
      "title": "Plan my arrival",
      "what": "J-1 or H-1B visa steps, housing, bank account, phone, hospital culture.",
      "month": 19,
      "outcome": false
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 5-6)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 24,
      "outcome": false
    }
  ],
  "MED-AU-Y12": [
    {
      "code": "G-GOAL",
      "title": "Write my 5-year goal",
      "what": "Write one page: where you want to work, in which job, and by which year. Your mentor checks it is realistic.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "G-BUDGET",
      "title": "Build my total budget",
      "what": "List every cost from now to your first job abroad: AMC or NMBA or APC assessment fees, English test, flights to sit exams in Australia, AHPRA fees, visa fees and the first months of living costs. Add how your family will pay, and a 15% buffer.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "P-SCHOOL",
      "title": "Check my school or program is accepted",
      "what": "Check the medical school is listed in WDOMS. The AMC needs this before you can sit its exams.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "P-PATH",
      "title": "Learn every step to Australia",
      "what": "Draw your own timeline of these steps with target years: AMC MCQ exam, then the AMC Clinical exam or a workplace-based assessment, then AHPRA registration.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "G-ENGLISH",
      "title": "Pick my English test and take a practice test",
      "what": "Choose the test your regulator accepts: IELTS Academic, OET, PTE Academic or TOEFL iBT, at the scores the regulator lists (AHPRA or the NZ council). Take one full practice test and note your weakest skill.",
      "month": 3,
      "outcome": false
    },
    {
      "code": "P-HABIT",
      "title": "Build a weekly study habit",
      "what": "Set fixed study hours each week. Track them for 8 weeks in a row.",
      "month": 5,
      "outcome": false
    },
    {
      "code": "P-DOCS",
      "title": "Start my document folder",
      "what": "Save every mark sheet, syllabus, ID and certificate in one safe folder. Regulators ask for them years later.",
      "month": 6,
      "outcome": false
    },
    {
      "code": "O-ADMIT",
      "title": "Get a place on an accepted program (high-school students)",
      "what": "Apply to programs that passed the school check above. Skip if you are already enrolled.",
      "month": 9,
      "outcome": true
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 1-2)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 12,
      "outcome": false
    }
  ],
  "MED-AU-Y34": [
    {
      "code": "G-GOAL",
      "title": "Update my 5-year goal",
      "what": "Check your goal and timeline still fit. Change them if your plans moved.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "P-EPIC",
      "title": "Open my AMC portfolio and start EPIC checks",
      "what": "Create your AMC account and start primary-source checks of your degree through ECFMG's EPIC service. This takes months, so start early.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "P-MCQPLAN",
      "title": "Make my AMC MCQ study plan",
      "what": "Week-by-week plan with practice questions. Your mentor just passed and shares what worked.",
      "month": 3,
      "outcome": false
    },
    {
      "code": "O-FIRSTEXAM",
      "title": "Pass the AMC MCQ",
      "what": "Sit and pass the exam.",
      "month": 12,
      "outcome": true
    },
    {
      "code": "P-ROTATIONS",
      "title": "Log my clinical rotations",
      "what": "Keep a log of cases and skills in each rotation. It helps your clinical exam and job interviews.",
      "month": 10,
      "outcome": false
    },
    {
      "code": "O-ENGLISH",
      "title": "Pass my English test at the required score",
      "what": "Sit the real test. Reach the score your regulator needs in every section.",
      "month": 15,
      "outcome": true
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 3-4)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 18,
      "outcome": false
    }
  ],
  "MED-AU-Y56": [
    {
      "code": "G-GOAL",
      "title": "Lock my final timeline",
      "what": "Set exact months for the last exams, applications and the move abroad.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "O-HOMEREG",
      "title": "Get registered in my home country",
      "what": "Most regulators abroad ask for your home registration. Register with PRC (Philippines), NMC or your state medical council (India), PMDC (Pakistan), BMDC (Bangladesh), Nepal Medical Council, or SLMC (Sri Lanka).",
      "month": 3,
      "outcome": true
    },
    {
      "code": "O-CLINICAL",
      "title": "Pass the AMC Clinical exam (or a workplace-based assessment job)",
      "what": "Sit and pass the clinical stage.",
      "month": 10,
      "outcome": true
    },
    {
      "code": "P-JOBS",
      "title": "Apply for my first job",
      "what": "Apply to hospital jobs that accept your pathway. Your mentor reviews your CV.",
      "month": 12,
      "outcome": false
    },
    {
      "code": "O-ABROADREG",
      "title": "Get registered with AHPRA (Medical Board of Australia)",
      "what": "Apply for registration once you have a job offer and the exams you need.",
      "month": 16,
      "outcome": true
    },
    {
      "code": "P-ARRIVE",
      "title": "Plan my arrival",
      "what": "Visa, housing, bank account, phone, hospital culture, supervision rules.",
      "month": 18,
      "outcome": false
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 5-6)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 24,
      "outcome": false
    }
  ],
  "MED-NZ-Y12": [
    {
      "code": "G-GOAL",
      "title": "Write my 5-year goal",
      "what": "Write one page: where you want to work, in which job, and by which year. Your mentor checks it is realistic.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "G-BUDGET",
      "title": "Build my total budget",
      "what": "List every cost from now to your first job abroad: exam and assessment fees, English test, council registration fees, visa fees and the first months of living costs. Add how your family will pay, and a 15% buffer.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "P-SCHOOL",
      "title": "Check my school or program is accepted",
      "what": "Check the medical school is listed in WDOMS. The Medical Council of NZ needs this.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "P-PATH",
      "title": "Learn every step to New Zealand",
      "what": "Draw your own timeline of these steps with target years: A first exam the Council accepts (for example USMLE Step 1 and 2 CK, or the AMC MCQ), then the NZREX Clinical exam, then Council registration.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "G-ENGLISH",
      "title": "Pick my English test and take a practice test",
      "what": "Choose the test your regulator accepts: IELTS Academic, OET, PTE Academic or TOEFL iBT, at the scores the regulator lists (AHPRA or the NZ council). Take one full practice test and note your weakest skill.",
      "month": 3,
      "outcome": false
    },
    {
      "code": "P-HABIT",
      "title": "Build a weekly study habit",
      "what": "Set fixed study hours each week. Track them for 8 weeks in a row.",
      "month": 5,
      "outcome": false
    },
    {
      "code": "P-DOCS",
      "title": "Start my document folder",
      "what": "Save every mark sheet, syllabus, ID and certificate in one safe folder. Regulators ask for them years later.",
      "month": 6,
      "outcome": false
    },
    {
      "code": "O-ADMIT",
      "title": "Get a place on an accepted program (high-school students)",
      "what": "Apply to programs that passed the school check above. Skip if you are already enrolled.",
      "month": 9,
      "outcome": true
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 1-2)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 12,
      "outcome": false
    }
  ],
  "MED-NZ-Y34": [
    {
      "code": "G-GOAL",
      "title": "Update my 5-year goal",
      "what": "Check your goal and timeline still fit. Change them if your plans moved.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "P-EPIC",
      "title": "Open my AMC portfolio and start EPIC checks",
      "what": "Create your AMC account and start primary-source checks of your degree through ECFMG's EPIC service. This takes months, so start early.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "P-MCQPLAN",
      "title": "Make my first accepted exam (for example the AMC MCQ, or USMLE Step 1 and 2 CK) study plan",
      "what": "Week-by-week plan with practice questions. Your mentor just passed and shares what worked.",
      "month": 3,
      "outcome": false
    },
    {
      "code": "O-FIRSTEXAM",
      "title": "Pass the first accepted exam (for example the AMC MCQ, or USMLE Step 1 and 2 CK)",
      "what": "Sit and pass the exam.",
      "month": 12,
      "outcome": true
    },
    {
      "code": "P-ROTATIONS",
      "title": "Log my clinical rotations",
      "what": "Keep a log of cases and skills in each rotation. It helps your clinical exam and job interviews.",
      "month": 10,
      "outcome": false
    },
    {
      "code": "O-ENGLISH",
      "title": "Pass my English test at the required score",
      "what": "Sit the real test. Reach the score your regulator needs in every section.",
      "month": 15,
      "outcome": true
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 3-4)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 18,
      "outcome": false
    }
  ],
  "MED-NZ-Y56": [
    {
      "code": "G-GOAL",
      "title": "Lock my final timeline",
      "what": "Set exact months for the last exams, applications and the move abroad.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "O-HOMEREG",
      "title": "Get registered in my home country",
      "what": "Most regulators abroad ask for your home registration. Register with PRC (Philippines), NMC or your state medical council (India), PMDC (Pakistan), BMDC (Bangladesh), Nepal Medical Council, or SLMC (Sri Lanka).",
      "month": 3,
      "outcome": true
    },
    {
      "code": "O-CLINICAL",
      "title": "Pass the NZREX Clinical exam",
      "what": "Sit and pass the clinical stage.",
      "month": 10,
      "outcome": true
    },
    {
      "code": "P-JOBS",
      "title": "Apply for my first job",
      "what": "Apply to hospital jobs that accept your pathway. Your mentor reviews your CV.",
      "month": 12,
      "outcome": false
    },
    {
      "code": "O-ABROADREG",
      "title": "Get registered with the Medical Council of NZ",
      "what": "Apply for registration once you have a job offer and the exams you need.",
      "month": 16,
      "outcome": true
    },
    {
      "code": "P-ARRIVE",
      "title": "Plan my arrival",
      "what": "Visa, housing, bank account, phone, hospital culture, supervision rules.",
      "month": 18,
      "outcome": false
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 5-6)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 24,
      "outcome": false
    }
  ],
  "NUR-US-Y12": [
    {
      "code": "G-GOAL",
      "title": "Write my 5-year goal",
      "what": "Write one page: where you want to work, in which job, and by which year. Your mentor checks it is realistic.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "G-BUDGET",
      "title": "Build my total budget",
      "what": "List every cost from now to your first job abroad: USMLE or NCLEX or NPTE fees, credential checks (ECFMG, CGFNS or FCCPT), English test, US electives or travel, application fees and the first months of living costs. Add how your family will pay, and a 15% buffer.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "P-SCHOOL",
      "title": "Check my school or program is accepted",
      "what": "Check your program is a bachelor's degree (BSN) with enough clinical hours. Many US boards and CGFNS check subject by subject. A diploma (for example GNM in India) may need extra study.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "P-PATH",
      "title": "Learn every step to United States",
      "what": "Draw your own timeline of these steps with target years: Home licence, CGFNS credentials review, NCLEX-RN, state RN licence, then a job offer and visa.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "G-ENGLISH",
      "title": "Pick my English test and take a practice test",
      "what": "Choose the test your regulator accepts: IELTS, TOEFL or OET Nursing, as your state board and CGFNS VisaScreen accept. Take one full practice test and note your weakest skill.",
      "month": 3,
      "outcome": false
    },
    {
      "code": "P-HABIT",
      "title": "Build a weekly study habit",
      "what": "Set fixed study hours each week. Track them for 8 weeks in a row.",
      "month": 5,
      "outcome": false
    },
    {
      "code": "P-DOCS",
      "title": "Start my document folder",
      "what": "Save every mark sheet, syllabus, ID and certificate in one safe folder. Regulators ask for them years later.",
      "month": 6,
      "outcome": false
    },
    {
      "code": "O-ADMIT",
      "title": "Get a place on an accepted program (high-school students)",
      "what": "Apply to programs that passed the school check above. Skip if you are already enrolled.",
      "month": 9,
      "outcome": true
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 1-2)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 12,
      "outcome": false
    }
  ],
  "NUR-US-Y34": [
    {
      "code": "G-GOAL",
      "title": "Update my 5-year goal",
      "what": "Check your goal and timeline still fit. Change them if your plans moved.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "P-REGCHECK",
      "title": "Do the regulator's self-check",
      "what": "Pick your target state. Read its board rules and the CGFNS steps it needs.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "P-CLINLOG",
      "title": "Log my clinical placement hours",
      "what": "Record hours and areas (medical, surgical, maternity, mental health, children). Regulators check these.",
      "month": 6,
      "outcome": false
    },
    {
      "code": "P-NCLEXSTART",
      "title": "Start NCLEX-RN practice",
      "what": "Do 20 practice questions a day. Learn the NCLEX question style early.",
      "month": 10,
      "outcome": false
    },
    {
      "code": "P-GRADES",
      "title": "Keep my grades strong",
      "what": "Check your grades each term with your mentor. Fix weak subjects early.",
      "month": 8,
      "outcome": false
    },
    {
      "code": "O-ENGLISH",
      "title": "Pass my English test at the required score",
      "what": "Sit the real test. Reach the score your regulator needs in every section.",
      "month": 15,
      "outcome": true
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 3-4)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 18,
      "outcome": false
    }
  ],
  "NUR-US-Y56": [
    {
      "code": "G-GOAL",
      "title": "Lock my final timeline",
      "what": "Set exact months for the last exams, applications and the move abroad.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "O-HOMEREG",
      "title": "Get registered in my home country",
      "what": "Most regulators abroad ask for your home registration. Register with PRC after the nurse licensure exam (Philippines), your state nursing council (India), PNMC (Pakistan), BNMC (Bangladesh), Nepal Nursing Council, or the Sri Lanka register.",
      "month": 3,
      "outcome": true
    },
    {
      "code": "O-CGFNS",
      "title": "Finish my CGFNS review",
      "what": "Complete the CGFNS credentials review your state needs.",
      "month": 7,
      "outcome": true
    },
    {
      "code": "O-NCLEX",
      "title": "Pass the NCLEX-RN",
      "what": "Sit and pass the NCLEX-RN.",
      "month": 10,
      "outcome": true
    },
    {
      "code": "O-ABROADREG",
      "title": "Get registered with a US state board (shown on Nursys)",
      "what": "Apply for your licence or registration.",
      "month": 16,
      "outcome": true
    },
    {
      "code": "P-JOBS",
      "title": "Get a job offer",
      "what": "Apply to hospitals or trusted agencies. Your mentor helps you spot unfair contracts.",
      "month": 17,
      "outcome": false
    },
    {
      "code": "P-ARRIVE",
      "title": "Plan my arrival",
      "what": "Visa, housing, bank account, phone, ward culture, first-month money plan.",
      "month": 20,
      "outcome": false
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 5-6)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 24,
      "outcome": false
    }
  ],
  "NUR-AU-Y12": [
    {
      "code": "G-GOAL",
      "title": "Write my 5-year goal",
      "what": "Write one page: where you want to work, in which job, and by which year. Your mentor checks it is realistic.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "G-BUDGET",
      "title": "Build my total budget",
      "what": "List every cost from now to your first job abroad: AMC or NMBA or APC assessment fees, English test, flights to sit exams in Australia, AHPRA fees, visa fees and the first months of living costs. Add how your family will pay, and a 15% buffer.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "P-SCHOOL",
      "title": "Check my school or program is accepted",
      "what": "Check your program against the NMBA self-check for internationally qualified nurses. A bachelor's degree is the safest choice.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "P-PATH",
      "title": "Learn every step to Australia",
      "what": "Draw your own timeline of these steps with target years: Home registration, NMBA self-check, NCLEX-RN, OSCE exam in Australia, then AHPRA registration.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "G-ENGLISH",
      "title": "Pick my English test and take a practice test",
      "what": "Choose the test your regulator accepts: IELTS Academic, OET, PTE Academic or TOEFL iBT, at the scores the regulator lists (AHPRA or the NZ council). Take one full practice test and note your weakest skill.",
      "month": 3,
      "outcome": false
    },
    {
      "code": "P-HABIT",
      "title": "Build a weekly study habit",
      "what": "Set fixed study hours each week. Track them for 8 weeks in a row.",
      "month": 5,
      "outcome": false
    },
    {
      "code": "P-DOCS",
      "title": "Start my document folder",
      "what": "Save every mark sheet, syllabus, ID and certificate in one safe folder. Regulators ask for them years later.",
      "month": 6,
      "outcome": false
    },
    {
      "code": "O-ADMIT",
      "title": "Get a place on an accepted program (high-school students)",
      "what": "Apply to programs that passed the school check above. Skip if you are already enrolled.",
      "month": 9,
      "outcome": true
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 1-2)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 12,
      "outcome": false
    }
  ],
  "NUR-AU-Y34": [
    {
      "code": "G-GOAL",
      "title": "Update my 5-year goal",
      "what": "Check your goal and timeline still fit. Change them if your plans moved.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "P-REGCHECK",
      "title": "Do the regulator's self-check",
      "what": "Do the NMBA self-check for internationally qualified nurses and save the result.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "P-CLINLOG",
      "title": "Log my clinical placement hours",
      "what": "Record hours and areas (medical, surgical, maternity, mental health, children). Regulators check these.",
      "month": 6,
      "outcome": false
    },
    {
      "code": "P-NCLEXSTART",
      "title": "Start NCLEX-RN practice",
      "what": "Do 20 practice questions a day. Learn the NCLEX question style early.",
      "month": 10,
      "outcome": false
    },
    {
      "code": "P-GRADES",
      "title": "Keep my grades strong",
      "what": "Check your grades each term with your mentor. Fix weak subjects early.",
      "month": 8,
      "outcome": false
    },
    {
      "code": "O-ENGLISH",
      "title": "Pass my English test at the required score",
      "what": "Sit the real test. Reach the score your regulator needs in every section.",
      "month": 15,
      "outcome": true
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 3-4)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 18,
      "outcome": false
    }
  ],
  "NUR-AU-Y56": [
    {
      "code": "G-GOAL",
      "title": "Lock my final timeline",
      "what": "Set exact months for the last exams, applications and the move abroad.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "O-HOMEREG",
      "title": "Get registered in my home country",
      "what": "Most regulators abroad ask for your home registration. Register with PRC after the nurse licensure exam (Philippines), your state nursing council (India), PNMC (Pakistan), BNMC (Bangladesh), Nepal Nursing Council, or the Sri Lanka register.",
      "month": 3,
      "outcome": true
    },
    {
      "code": "O-NCLEX",
      "title": "Pass the NCLEX-RN",
      "what": "Sit and pass the NCLEX-RN.",
      "month": 10,
      "outcome": true
    },
    {
      "code": "O-OSCE",
      "title": "Pass the OSCE in Australia",
      "what": "Sit the NMBA OSCE (the second stage of the outcomes-based assessment).",
      "month": 14,
      "outcome": true
    },
    {
      "code": "O-ABROADREG",
      "title": "Get registered with AHPRA (Nursing and Midwifery Board of Australia)",
      "what": "Apply for your licence or registration.",
      "month": 16,
      "outcome": true
    },
    {
      "code": "P-JOBS",
      "title": "Get a job offer",
      "what": "Apply to hospitals or trusted agencies. Your mentor helps you spot unfair contracts.",
      "month": 17,
      "outcome": false
    },
    {
      "code": "P-ARRIVE",
      "title": "Plan my arrival",
      "what": "Visa, housing, bank account, phone, ward culture, first-month money plan.",
      "month": 20,
      "outcome": false
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 5-6)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 24,
      "outcome": false
    }
  ],
  "NUR-NZ-Y12": [
    {
      "code": "G-GOAL",
      "title": "Write my 5-year goal",
      "what": "Write one page: where you want to work, in which job, and by which year. Your mentor checks it is realistic.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "G-BUDGET",
      "title": "Build my total budget",
      "what": "List every cost from now to your first job abroad: exam and assessment fees, English test, council registration fees, visa fees and the first months of living costs. Add how your family will pay, and a 15% buffer.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "P-SCHOOL",
      "title": "Check my school or program is accepted",
      "what": "Check your program against the Nursing Council of NZ rules. A bachelor's degree is the safest choice.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "P-PATH",
      "title": "Learn every step to New Zealand",
      "what": "Draw your own timeline of these steps with target years: Home registration, NCLEX-RN, the Council's NZ-specific steps, then Council registration.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "G-ENGLISH",
      "title": "Pick my English test and take a practice test",
      "what": "Choose the test your regulator accepts: IELTS Academic, OET, PTE Academic or TOEFL iBT, at the scores the regulator lists (AHPRA or the NZ council). Take one full practice test and note your weakest skill.",
      "month": 3,
      "outcome": false
    },
    {
      "code": "P-HABIT",
      "title": "Build a weekly study habit",
      "what": "Set fixed study hours each week. Track them for 8 weeks in a row.",
      "month": 5,
      "outcome": false
    },
    {
      "code": "P-DOCS",
      "title": "Start my document folder",
      "what": "Save every mark sheet, syllabus, ID and certificate in one safe folder. Regulators ask for them years later.",
      "month": 6,
      "outcome": false
    },
    {
      "code": "O-ADMIT",
      "title": "Get a place on an accepted program (high-school students)",
      "what": "Apply to programs that passed the school check above. Skip if you are already enrolled.",
      "month": 9,
      "outcome": true
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 1-2)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 12,
      "outcome": false
    }
  ],
  "NUR-NZ-Y34": [
    {
      "code": "G-GOAL",
      "title": "Update my 5-year goal",
      "what": "Check your goal and timeline still fit. Change them if your plans moved.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "P-REGCHECK",
      "title": "Do the regulator's self-check",
      "what": "Read the Nursing Council of NZ steps for nurses trained overseas and note what you are missing.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "P-CLINLOG",
      "title": "Log my clinical placement hours",
      "what": "Record hours and areas (medical, surgical, maternity, mental health, children). Regulators check these.",
      "month": 6,
      "outcome": false
    },
    {
      "code": "P-NCLEXSTART",
      "title": "Start NCLEX-RN practice",
      "what": "Do 20 practice questions a day. Learn the NCLEX question style early.",
      "month": 10,
      "outcome": false
    },
    {
      "code": "P-GRADES",
      "title": "Keep my grades strong",
      "what": "Check your grades each term with your mentor. Fix weak subjects early.",
      "month": 8,
      "outcome": false
    },
    {
      "code": "O-ENGLISH",
      "title": "Pass my English test at the required score",
      "what": "Sit the real test. Reach the score your regulator needs in every section.",
      "month": 15,
      "outcome": true
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 3-4)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 18,
      "outcome": false
    }
  ],
  "NUR-NZ-Y56": [
    {
      "code": "G-GOAL",
      "title": "Lock my final timeline",
      "what": "Set exact months for the last exams, applications and the move abroad.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "O-HOMEREG",
      "title": "Get registered in my home country",
      "what": "Most regulators abroad ask for your home registration. Register with PRC after the nurse licensure exam (Philippines), your state nursing council (India), PNMC (Pakistan), BNMC (Bangladesh), Nepal Nursing Council, or the Sri Lanka register.",
      "month": 3,
      "outcome": true
    },
    {
      "code": "O-NCLEX",
      "title": "Pass the NCLEX-RN",
      "what": "Sit and pass the NCLEX-RN.",
      "month": 10,
      "outcome": true
    },
    {
      "code": "P-NZSTEPS",
      "title": "Finish the Council's NZ-specific steps",
      "what": "Complete the Council's steps on NZ law, Te Tiriti o Waitangi and cultural safety (check the current list).",
      "month": 13,
      "outcome": false
    },
    {
      "code": "O-ABROADREG",
      "title": "Get registered with the Nursing Council of NZ",
      "what": "Apply for your licence or registration.",
      "month": 16,
      "outcome": true
    },
    {
      "code": "P-JOBS",
      "title": "Get a job offer",
      "what": "Apply to hospitals or trusted agencies. Your mentor helps you spot unfair contracts.",
      "month": 17,
      "outcome": false
    },
    {
      "code": "P-ARRIVE",
      "title": "Plan my arrival",
      "what": "Visa, housing, bank account, phone, ward culture, first-month money plan.",
      "month": 20,
      "outcome": false
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 5-6)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 24,
      "outcome": false
    }
  ],
  "PHY-US-Y12": [
    {
      "code": "G-GOAL",
      "title": "Write my 5-year goal",
      "what": "Write one page: where you want to work, in which job, and by which year. Your mentor checks it is realistic.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "G-BUDGET",
      "title": "Build my total budget",
      "what": "List every cost from now to your first job abroad: USMLE or NCLEX or NPTE fees, credential checks (ECFMG, CGFNS or FCCPT), English test, US electives or travel, application fees and the first months of living costs. Add how your family will pay, and a 15% buffer.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "P-SCHOOL",
      "title": "Check my school or program is accepted",
      "what": "US physical therapists now train to doctorate (DPT) level. FCCPT compares your course to it, and many foreign graduates need extra courses. Choose a program with strong clinical hours.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "P-PATH",
      "title": "Learn every step to United States",
      "what": "Draw your own timeline of these steps with target years: FCCPT credentials review, TOEFL, NPTE exam, state licence, then a job offer and visa.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "G-ENGLISH",
      "title": "Pick my English test and take a practice test",
      "what": "Choose the test your regulator accepts: TOEFL iBT (FCCPT and most state PT boards ask for it). Take one full practice test and note your weakest skill.",
      "month": 3,
      "outcome": false
    },
    {
      "code": "P-HABIT",
      "title": "Build a weekly study habit",
      "what": "Set fixed study hours each week. Track them for 8 weeks in a row.",
      "month": 5,
      "outcome": false
    },
    {
      "code": "P-DOCS",
      "title": "Start my document folder",
      "what": "Save every mark sheet, syllabus, ID and certificate in one safe folder. Regulators ask for them years later.",
      "month": 6,
      "outcome": false
    },
    {
      "code": "O-ADMIT",
      "title": "Get a place on an accepted program (high-school students)",
      "what": "Apply to programs that passed the school check above. Skip if you are already enrolled.",
      "month": 9,
      "outcome": true
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 1-2)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 12,
      "outcome": false
    }
  ],
  "PHY-US-Y34": [
    {
      "code": "G-GOAL",
      "title": "Update my 5-year goal",
      "what": "Check your goal and timeline still fit. Change them if your plans moved.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "P-SYLLABUS",
      "title": "Collect my course syllabus and hours",
      "what": "Get the official syllabus and teaching hours for every subject. FCCPT compares them to a US DPT.",
      "month": 4,
      "outcome": false
    },
    {
      "code": "P-CLINLOG",
      "title": "Log my clinical placement hours",
      "what": "Record hours by area (musculoskeletal, neuro, cardio-respiratory). Regulators check these.",
      "month": 6,
      "outcome": false
    },
    {
      "code": "P-CASE",
      "title": "Write one case study or audit",
      "what": "Do one small project with a supervisor. It helps your CV and interviews.",
      "month": 12,
      "outcome": false
    },
    {
      "code": "P-EXAMSTART",
      "title": "Start exam practice",
      "what": "Start NPTE-style practice questions.",
      "month": 14,
      "outcome": false
    },
    {
      "code": "O-ENGLISH",
      "title": "Pass my English test at the required score",
      "what": "Sit the real test. Reach the score your regulator needs in every section.",
      "month": 15,
      "outcome": true
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 3-4)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 18,
      "outcome": false
    }
  ],
  "PHY-US-Y56": [
    {
      "code": "G-GOAL",
      "title": "Lock my final timeline",
      "what": "Set exact months for the last exams, applications and the move abroad.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "O-HOMEREG",
      "title": "Get registered in my home country",
      "what": "Most regulators abroad ask for your home registration. Register with PRC (Philippines), Nepal Health Professional Council, or your state council where one exists (India). Where there is no register (Pakistan, Bangladesh), keep your degree and employer letters.",
      "month": 3,
      "outcome": true
    },
    {
      "code": "O-FCCPT",
      "title": "Finish my FCCPT credentials review",
      "what": "Send your documents to FCCPT for review.",
      "month": 8,
      "outcome": true
    },
    {
      "code": "O-NPTE",
      "title": "Pass the NPTE",
      "what": "Sit and pass the NPTE.",
      "month": 13,
      "outcome": true
    },
    {
      "code": "O-ABROADREG",
      "title": "Get registered with your state physical therapy board",
      "what": "Apply for your licence or registration.",
      "month": 16,
      "outcome": true
    },
    {
      "code": "P-JOBS",
      "title": "Get a job offer",
      "what": "Apply to clinics and hospitals. Your mentor reviews your CV.",
      "month": 17,
      "outcome": false
    },
    {
      "code": "P-ARRIVE",
      "title": "Plan my arrival",
      "what": "Visa, housing, bank account, phone, clinic culture.",
      "month": 20,
      "outcome": false
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 5-6)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 24,
      "outcome": false
    }
  ],
  "PHY-AU-Y12": [
    {
      "code": "G-GOAL",
      "title": "Write my 5-year goal",
      "what": "Write one page: where you want to work, in which job, and by which year. Your mentor checks it is realistic.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "G-BUDGET",
      "title": "Build my total budget",
      "what": "List every cost from now to your first job abroad: AMC or NMBA or APC assessment fees, English test, flights to sit exams in Australia, AHPRA fees, visa fees and the first months of living costs. Add how your family will pay, and a 15% buffer.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "P-SCHOOL",
      "title": "Check my school or program is accepted",
      "what": "Check your program will pass the Australian Physiotherapy Council (APC) assessment. Keep every syllabus from day one.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "P-PATH",
      "title": "Learn every step to Australia",
      "what": "Draw your own timeline of these steps with target years: APC paper assessment, APC written exam, APC clinical exam, then registration with the Physiotherapy Board of Australia.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "G-ENGLISH",
      "title": "Pick my English test and take a practice test",
      "what": "Choose the test your regulator accepts: IELTS Academic, OET, PTE Academic or TOEFL iBT, at the scores the regulator lists (AHPRA or the NZ council). Take one full practice test and note your weakest skill.",
      "month": 3,
      "outcome": false
    },
    {
      "code": "P-HABIT",
      "title": "Build a weekly study habit",
      "what": "Set fixed study hours each week. Track them for 8 weeks in a row.",
      "month": 5,
      "outcome": false
    },
    {
      "code": "P-DOCS",
      "title": "Start my document folder",
      "what": "Save every mark sheet, syllabus, ID and certificate in one safe folder. Regulators ask for them years later.",
      "month": 6,
      "outcome": false
    },
    {
      "code": "O-ADMIT",
      "title": "Get a place on an accepted program (high-school students)",
      "what": "Apply to programs that passed the school check above. Skip if you are already enrolled.",
      "month": 9,
      "outcome": true
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 1-2)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 12,
      "outcome": false
    }
  ],
  "PHY-AU-Y34": [
    {
      "code": "G-GOAL",
      "title": "Update my 5-year goal",
      "what": "Check your goal and timeline still fit. Change them if your plans moved.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "P-SYLLABUS",
      "title": "Collect my course syllabus and hours",
      "what": "Get the official syllabus and teaching hours for every subject. The APC paper assessment needs them.",
      "month": 4,
      "outcome": false
    },
    {
      "code": "P-CLINLOG",
      "title": "Log my clinical placement hours",
      "what": "Record hours by area (musculoskeletal, neuro, cardio-respiratory). Regulators check these.",
      "month": 6,
      "outcome": false
    },
    {
      "code": "P-CASE",
      "title": "Write one case study or audit",
      "what": "Do one small project with a supervisor. It helps your CV and interviews.",
      "month": 12,
      "outcome": false
    },
    {
      "code": "P-EXAMSTART",
      "title": "Start exam practice",
      "what": "Start APC written-exam practice.",
      "month": 14,
      "outcome": false
    },
    {
      "code": "O-ENGLISH",
      "title": "Pass my English test at the required score",
      "what": "Sit the real test. Reach the score your regulator needs in every section.",
      "month": 15,
      "outcome": true
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 3-4)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 18,
      "outcome": false
    }
  ],
  "PHY-AU-Y56": [
    {
      "code": "G-GOAL",
      "title": "Lock my final timeline",
      "what": "Set exact months for the last exams, applications and the move abroad.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "O-HOMEREG",
      "title": "Get registered in my home country",
      "what": "Most regulators abroad ask for your home registration. Register with PRC (Philippines), Nepal Health Professional Council, or your state council where one exists (India). Where there is no register (Pakistan, Bangladesh), keep your degree and employer letters.",
      "month": 3,
      "outcome": true
    },
    {
      "code": "O-APCPAPER",
      "title": "Pass the APC paper assessment",
      "what": "Send your syllabus, hours and documents to the APC.",
      "month": 7,
      "outcome": true
    },
    {
      "code": "O-APCEXAM",
      "title": "Pass the APC written and clinical exams",
      "what": "Sit both APC exams.",
      "month": 14,
      "outcome": true
    },
    {
      "code": "O-ABROADREG",
      "title": "Get registered with AHPRA (Physiotherapy Board of Australia)",
      "what": "Apply for your licence or registration.",
      "month": 16,
      "outcome": true
    },
    {
      "code": "P-JOBS",
      "title": "Get a job offer",
      "what": "Apply to clinics and hospitals. Your mentor reviews your CV.",
      "month": 17,
      "outcome": false
    },
    {
      "code": "P-ARRIVE",
      "title": "Plan my arrival",
      "what": "Visa, housing, bank account, phone, clinic culture.",
      "month": 20,
      "outcome": false
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 5-6)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 24,
      "outcome": false
    }
  ],
  "PHY-NZ-Y12": [
    {
      "code": "G-GOAL",
      "title": "Write my 5-year goal",
      "what": "Write one page: where you want to work, in which job, and by which year. Your mentor checks it is realistic.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "G-BUDGET",
      "title": "Build my total budget",
      "what": "List every cost from now to your first job abroad: exam and assessment fees, English test, council registration fees, visa fees and the first months of living costs. Add how your family will pay, and a 15% buffer.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "P-SCHOOL",
      "title": "Check my school or program is accepted",
      "what": "Check your program against the Physiotherapy Board of NZ rules. Keep every syllabus from day one.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "P-PATH",
      "title": "Learn every step to New Zealand",
      "what": "Draw your own timeline of these steps with target years: Physiotherapy Board of NZ assessment, then registration and a job offer.",
      "month": 2,
      "outcome": false
    },
    {
      "code": "G-ENGLISH",
      "title": "Pick my English test and take a practice test",
      "what": "Choose the test your regulator accepts: IELTS Academic, OET, PTE Academic or TOEFL iBT, at the scores the regulator lists (AHPRA or the NZ council). Take one full practice test and note your weakest skill.",
      "month": 3,
      "outcome": false
    },
    {
      "code": "P-HABIT",
      "title": "Build a weekly study habit",
      "what": "Set fixed study hours each week. Track them for 8 weeks in a row.",
      "month": 5,
      "outcome": false
    },
    {
      "code": "P-DOCS",
      "title": "Start my document folder",
      "what": "Save every mark sheet, syllabus, ID and certificate in one safe folder. Regulators ask for them years later.",
      "month": 6,
      "outcome": false
    },
    {
      "code": "O-ADMIT",
      "title": "Get a place on an accepted program (high-school students)",
      "what": "Apply to programs that passed the school check above. Skip if you are already enrolled.",
      "month": 9,
      "outcome": true
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 1-2)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 12,
      "outcome": false
    }
  ],
  "PHY-NZ-Y34": [
    {
      "code": "G-GOAL",
      "title": "Update my 5-year goal",
      "what": "Check your goal and timeline still fit. Change them if your plans moved.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "P-SYLLABUS",
      "title": "Collect my course syllabus and hours",
      "what": "Get the official syllabus and teaching hours for every subject. The Physiotherapy Board of NZ needs them.",
      "month": 4,
      "outcome": false
    },
    {
      "code": "P-CLINLOG",
      "title": "Log my clinical placement hours",
      "what": "Record hours by area (musculoskeletal, neuro, cardio-respiratory). Regulators check these.",
      "month": 6,
      "outcome": false
    },
    {
      "code": "P-CASE",
      "title": "Write one case study or audit",
      "what": "Do one small project with a supervisor. It helps your CV and interviews.",
      "month": 12,
      "outcome": false
    },
    {
      "code": "P-EXAMSTART",
      "title": "Start exam practice",
      "what": "Start practice for the NZ assessment.",
      "month": 14,
      "outcome": false
    },
    {
      "code": "O-ENGLISH",
      "title": "Pass my English test at the required score",
      "what": "Sit the real test. Reach the score your regulator needs in every section.",
      "month": 15,
      "outcome": true
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 3-4)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 18,
      "outcome": false
    }
  ],
  "PHY-NZ-Y56": [
    {
      "code": "G-GOAL",
      "title": "Lock my final timeline",
      "what": "Set exact months for the last exams, applications and the move abroad.",
      "month": 1,
      "outcome": false
    },
    {
      "code": "O-HOMEREG",
      "title": "Get registered in my home country",
      "what": "Most regulators abroad ask for your home registration. Register with PRC (Philippines), Nepal Health Professional Council, or your state council where one exists (India). Where there is no register (Pakistan, Bangladesh), keep your degree and employer letters.",
      "month": 3,
      "outcome": true
    },
    {
      "code": "O-PBNZASSESS",
      "title": "Pass the Physiotherapy Board of NZ assessment",
      "what": "Apply to the Board with your documents.",
      "month": 10,
      "outcome": true
    },
    {
      "code": "O-ABROADREG",
      "title": "Get registered with the Physiotherapy Board of NZ",
      "what": "Apply for your licence or registration.",
      "month": 16,
      "outcome": true
    },
    {
      "code": "P-JOBS",
      "title": "Get a job offer",
      "what": "Apply to clinics and hospitals. Your mentor reviews your CV.",
      "month": 17,
      "outcome": false
    },
    {
      "code": "P-ARRIVE",
      "title": "Plan my arrival",
      "what": "Visa, housing, bank account, phone, clinic culture.",
      "month": 20,
      "outcome": false
    },
    {
      "code": "G-REVIEW",
      "title": "End-of-plan review (Years 5-6)",
      "what": "Look back at every milestone with your mentor. Choose the next plan.",
      "month": 24,
      "outcome": false
    }
  ]
};
