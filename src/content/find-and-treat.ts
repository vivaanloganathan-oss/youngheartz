import { PENDING_REVIEW, type ContentMeta } from "./types";

/**
 * "Find it. Treat it. Play on." Scenarios are fictional composites (like the Stories page),
 * each built around a real condition and linked to public medical sources.
 * Pending clinical review like all other medical content.
 */
export const findTreatMeta: ContentMeta = {
  category: "conditions",
  readingLevel: "champion",
  sources: [
    "aha-hcm-athletes",
    "nhlbi-cardiomyopathy-treatment",
    "nhlbi-long-qt",
    "aha-wpw",
    "nhlbi-arrhythmia-treatment",
    "aha-coronary-anomaly",
    "nhlbi-heart-inflammation",
    "aha-fh",
    "nhlbi-defibrillators",
    "aha-acc-sports-2025",
  ],
  review: PENDING_REVIEW("2026-12-26"),
};

export type Findability = "ecg" | "imaging" | "blood" | "symptoms";

export interface Scenario {
  id: string;
  condition: string;
  /** Short label for the picker. */
  short: string;
  story: { name: string; text: string };
  /** One line on what the condition is. */
  what: string;
  discoverable: {
    verdict: string;
    tests: string[];
    note?: string;
  };
  treatment: string[];
  nextSteps: string[];
  /** Where sports usually land, always decided with the care team. */
  playOn: string;
  sources: string[];
}

export const scenarios: Scenario[] = [
  {
    id: "hcm",
    condition: "Hypertrophic cardiomyopathy (HCM)",
    short: "Thick heart muscle (HCM)",
    story: {
      name: "Jordan, 16, basketball",
      text: "Jordan's uncle died suddenly in his 30s. At a sports physical, Jordan's mom mentions it. The doctor hears nothing unusual, but orders an ECG because of the family history. It comes back abnormal.",
    },
    what: "An often-inherited condition where the heart muscle becomes abnormally thick, which can disturb blood flow and the heart's rhythm. It is one of the most common causes of sudden cardiac death in young athletes.",
    discoverable: {
      verdict: "Often, yes, especially with an ECG and family history.",
      tests: [
        "Family history questions (sudden death or HCM in a relative)",
        "12-lead ECG: abnormal in most people with HCM",
        "Echocardiogram (heart ultrasound) to measure the wall thickness",
        "Cardiac MRI and genetic testing in some cases",
      ],
      note: "A stethoscope alone often misses it. It can also develop through the teen years, so a normal test at 12 doesn't rule it out at 18.",
    },
    treatment: [
      "Regular follow-up with a cardiologist, ideally one who specializes in athletes or HCM",
      "Medicines that help the heart relax and fill, such as beta blockers",
      "An implantable defibrillator (ICD) for people at higher risk of a dangerous rhythm",
      "Procedures to reduce thickened muscle in some patients",
    ],
    nextSteps: [
      "See a cardiologist before returning to hard training or competition",
      "Screen parents, brothers, and sisters, because HCM often runs in families",
      "Make sure the team has an emergency action plan and an AED nearby",
    ],
    playOn: "Many people with HCM can stay active. Whether and how to compete is a shared decision between the athlete, family, and cardiologist, based on their individual risk.",
    sources: ["aha-hcm-athletes", "nhlbi-cardiomyopathy-treatment", "aha-acc-sports-2025"],
  },
  {
    id: "long-qt",
    condition: "Long QT syndrome",
    short: "Electrical problem (Long QT)",
    story: {
      name: "Aisha, 14, swimming",
      text: "Aisha fainted twice: once after jumping into a cold pool, and once when her alarm went off. Everyone thought she was dehydrated. Her coach insists she gets checked.",
    },
    what: "A disorder of the heart's electrical system, often inherited, that can cause sudden fast, chaotic heartbeats. Triggers can include exercise (especially swimming), sudden loud noises, or strong emotion.",
    discoverable: {
      verdict: "Yes, usually on a standard ECG.",
      tests: [
        "12-lead ECG measuring the QT interval",
        "Exercise stress test or wearable heart monitor if the resting ECG is borderline",
        "Genetic testing, which can also guide family screening",
      ],
      note: "Unexplained fainting, especially during exercise or with a startle, is a red flag. It is not just dehydration until a doctor says so.",
    },
    treatment: [
      "Beta blocker medicine, the most common treatment",
      "Avoiding medicines that lengthen the QT interval (the care team provides a list)",
      "Staying hydrated and keeping electrolytes balanced, especially when sick",
      "An ICD or other procedures for people at higher risk",
    ],
    nextSteps: [
      "Keep a list of medicines to avoid and share it with every doctor and pharmacist",
      "Test close family members",
      "Make sure coaches know the diagnosis and the emergency plan",
    ],
    playOn: "Many athletes with long QT return to sports on treatment after evaluation by a specialist, using shared decision-making.",
    sources: ["nhlbi-long-qt", "nhlbi-arrhythmia-treatment", "aha-acc-sports-2025"],
  },
  {
    id: "wpw",
    condition: "Wolff-Parkinson-White (WPW) syndrome",
    short: "Extra electrical pathway (WPW)",
    story: {
      name: "Diego, 13, soccer",
      text: "During sprints, Diego's heart suddenly races so fast he has to stop. It goes back to normal after a few minutes, so he never mentions it. A school screening ECG shows a pattern called a delta wave.",
    },
    what: "A condition present from birth where an extra electrical pathway connects the heart's upper and lower chambers, which can cause episodes of very fast heartbeat.",
    discoverable: {
      verdict: "Yes. It often shows a typical pattern on an ECG.",
      tests: [
        "12-lead ECG (the WPW pattern)",
        "Heart monitor to capture episodes",
        "Electrophysiology study to map the extra pathway",
      ],
    },
    treatment: [
      "Catheter ablation, a minimally invasive procedure that can often eliminate the extra pathway for good",
      "Medicines to control episodes in some cases",
    ],
    nextSteps: [
      "See a heart rhythm specialist (electrophysiologist)",
      "Report any racing heartbeat, dizziness, or fainting right away",
    ],
    playOn: "After successful treatment, many athletes return to full sports once cleared by their specialist.",
    sources: ["aha-wpw", "nhlbi-arrhythmia-treatment", "aha-acc-sports-2025"],
  },
  {
    id: "coronary",
    condition: "Coronary artery anomaly",
    short: "Misplaced artery (from birth)",
    story: {
      name: "Sam, 12, cross-country",
      text: "Sam gets chest pain and once nearly passes out near the end of a hard race. The ECG at the doctor's office is normal, but the doctor still orders an echocardiogram because the symptoms came with exercise.",
    },
    what: "A heart artery that starts in the wrong place or takes an unusual path, present from birth. During hard exercise it can get squeezed and limit blood flow to the heart. It is a leading cause in middle schoolers.",
    discoverable: {
      verdict: "Sometimes. It is often missed by an ECG, so symptoms matter most.",
      tests: [
        "Echocardiogram, which can often see where the arteries start",
        "CT or MRI of the heart's arteries for a clear picture",
        "Exercise testing in some cases",
      ],
      note: "This is why chest pain or fainting during exercise always needs a medical evaluation, even if a previous ECG was normal.",
    },
    treatment: [
      "Careful evaluation of the artery's type and risk by a pediatric cardiologist",
      "Heart surgery to reroute or repair the artery for higher-risk types",
      "Monitoring for some lower-risk types",
    ],
    nextSteps: [
      "Stop hard exercise until a cardiologist has evaluated it",
      "Follow up with a congenital heart specialist after any repair",
    ],
    playOn: "After successful repair and recovery, many young athletes return to sports with their surgeon's and cardiologist's approval.",
    sources: ["aha-coronary-anomaly", "aha-acc-sports-2025"],
  },
  {
    id: "myocarditis",
    condition: "Myocarditis",
    short: "Inflamed heart (after a virus)",
    story: {
      name: "Riley, 17, volleyball",
      text: "A week after a bad flu, Riley comes back to practice and feels short of breath, with chest pain and a fluttering heartbeat. Riley wants to push through for the playoffs.",
    },
    what: "Inflammation of the heart muscle, most often after a viral infection. It can weaken the heart and trigger dangerous rhythms during intense exercise.",
    discoverable: {
      verdict: "Yes, when symptoms are reported and checked.",
      tests: [
        "ECG",
        "Blood tests that show heart muscle injury",
        "Echocardiogram",
        "Cardiac MRI",
      ],
      note: "New chest pain, shortness of breath, or palpitations after being sick means stop and get checked, not play through.",
    },
    treatment: [
      "Rest from sports and hard exercise while the heart heals, usually for several months",
      "Medicines to support the heart or control rhythm if needed",
      "Repeat testing before returning to play",
    ],
    nextSteps: [
      "No sports until the doctor clears you",
      "Plan a gradual return with your care team",
    ],
    playOn: "Most young people recover fully and return to sports after the inflammation resolves and repeat tests are normal.",
    sources: ["nhlbi-heart-inflammation", "aha-acc-sports-2025"],
  },
  {
    id: "fh",
    condition: "Familial hypercholesterolemia (FH)",
    short: "Inherited high cholesterol (FH)",
    story: {
      name: "Priya, 10, gymnastics",
      text: "Priya's grandfather had a heart attack at 45, and her dad takes cholesterol medicine. Priya is fit and healthy, so nobody thinks to test her, until a pediatrician asks about family history.",
    },
    what: "An inherited condition that causes very high LDL (\"bad\") cholesterol from birth. It silently damages arteries over many years and leads to early heart attacks if it isn't treated. Being fit and thin doesn't protect you.",
    discoverable: {
      verdict: "Yes, with a simple cholesterol blood test.",
      tests: [
        "Cholesterol (lipid) blood test",
        "Family history of high cholesterol or early heart attacks",
        "Genetic testing to confirm and guide family testing",
      ],
      note: "FH usually causes no symptoms in young people. A blood test is the only way to know.",
    },
    treatment: [
      "Heart-healthy eating and regular activity",
      "Cholesterol-lowering medicine such as statins, which doctors may start in childhood",
      "Regular follow-up of cholesterol levels",
    ],
    nextSteps: [
      "Test parents, brothers, sisters, and children (\"cascade screening\")",
      "Ask your pediatrician about cholesterol testing, especially if early heart disease runs in your family",
    ],
    playOn: "FH doesn't usually limit sports. Staying active is part of the treatment.",
    sources: ["aha-fh"],
  },
];

/** The universal plan, whatever the scenario. */
export const universalSteps: { title: string; text: string }[] = [
  {
    title: "Know your family history",
    text: "Ask relatives about heart conditions, high cholesterol, pacemakers or defibrillators, and anyone who died suddenly or unexpectedly before age 50.",
  },
  {
    title: "Talk to your doctor",
    text: "Share that history at every check-up and sports physical. Ask whether an ECG, echocardiogram, or cholesterol test makes sense.",
  },
  {
    title: "Report symptoms right away",
    text: "Fainting, chest pain, a racing heart, or unusual breathlessness during exercise means stop, tell an adult, and get checked.",
  },
  {
    title: "If something is found",
    text: "See a cardiologist, ideally one experienced with young athletes. Ask about treatment, family testing, and a written plan for sports.",
  },
  {
    title: "Be ready for emergencies",
    text: "Learn CPR, know where the AED is, and make sure every team has a rehearsed emergency action plan.",
  },
];
