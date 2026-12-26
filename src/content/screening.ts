import { PENDING_REVIEW, type ContentMeta } from "./types";

/**
 * "By the Numbers": sudden cardiac arrest/death in young athletes, and heart screening.
 * Adapted from the "Silent Hearts on the Field" report (Oct 2026). Every figure is tied
 * to a peer-reviewed source in references.ts. Figures from the report's own estimates
 * are labeled as estimates. Pending clinical review like all other content.
 */
export const screeningMeta: ContentMeta = {
  category: "safety",
  readingLevel: "ambassador",
  sources: [
    "peterson-2021",
    "petek-2024",
    "harmon-2015",
    "harmon-2016",
    "maron-2009",
    "corrado-1998",
    "corrado-2006",
    "malhotra-2018",
    "bagnall-2016",
    "drezner-2013",
    "drezner-2017",
    "aha-ecg-2014",
    "cry-uk",
  ],
  review: PENDING_REVIEW("2026-12-26"),
};

export interface Stat {
  stat: string;
  text: string;
  source: string;
}

export const headlineStats: Stat[] = [
  {
    stat: "~43",
    text: "young U.S. competitive athletes (ages 11–29) die of sudden cardiac causes each year, based on 2014–2018 national surveillance. That's a minimum: no official count exists.",
    source: "peterson-2021",
  },
  {
    stat: "52%",
    text: "of confirmed cardiac arrests in young U.S. athletes were fatal: 173 of 331 cases.",
    source: "peterson-2021",
  },
  {
    stat: "80%",
    text: "of young people in the UK who died suddenly from an undiagnosed heart condition had no warning signs beforehand, according to the charity CRY.",
    source: "cry-uk",
  },
  {
    stat: "89%",
    text: "fewer athlete cardiac deaths in Italy's Veneto region after mandatory screening with an ECG (3.6 → 0.4 per 100,000 athletes per year).",
    source: "corrado-2006",
  },
];

export interface BarDatum {
  label: string;
  value: number;
  note?: string;
}

/** Sudden cardiac arrest/death per 100,000 athletes per year. */
export const riskByGroup: BarDatum[] = [
  { label: "U.S. Division I men's basketball", value: 19.2, note: "College, 2003–2013" },
  { label: "UK elite youth soccer (age ~16)", value: 6.8, note: "After screening, 1996–2016" },
  { label: "U.S. college males", value: 2.6 },
  { label: "U.S. high school males", value: 2.2 },
  { label: "U.S. college athletes (all)", value: 1.9 },
  { label: "U.S. high school athletes (all)", value: 1.5 },
];
export const riskSources = ["harmon-2015", "harmon-2016", "malhotra-2018"];

/** Share of U.S. young-athlete cardiac arrests/deaths with each cause (Peterson 2021). */
export const causes: BarDatum[] = [
  { label: "Hypertrophic cardiomyopathy (HCM)", value: 20.6 },
  { label: "Idiopathic left ventricular hypertrophy", value: 13.4 },
  { label: "Coronary artery anomalies (congenital)", value: 12.0 },
  { label: "Autopsy-negative (often electrical or genetic)", value: 9.6 },
  { label: "Other causes", value: 44.4 },
];

/** Veneto, Italy: sudden cardiovascular deaths in athletes per 100,000 per year (Corrado 2006). */
export const italyTrend: BarDatum[] = [
  { label: "Before screening", value: 4.2, note: "1979–1981" },
  { label: "Early screening", value: 2.4, note: "1982–1992" },
  { label: "Late screening", value: 0.9, note: "1993–2004" },
];

/** Share of athletes flagged "abnormal" by each set of ECG reading criteria. */
export const falseAlarms: BarDatum[] = [
  { label: "2010 ESC criteria", value: 22.3 },
  { label: "2013 Seattle criteria", value: 11.6 },
  { label: "2014 Refined criteria", value: 5.3 },
  { label: "2017 International criteria", value: 1.3, note: "Separate cohort of 5,258 U.S. college athletes" },
];
export const falseAlarmSources = ["drezner-2017"];

export const screeningLessons: { title: string; text: string; source: string }[] = [
  {
    title: "Italy: screening every year works",
    text: "Italy has required a yearly exam with a 12-lead ECG for competitive athletes ages 12–35 since 1982. Athlete cardiac deaths fell 89%, while deaths among unscreened non-athletes did not change significantly. The drop came mostly from fewer deaths from cardiomyopathies.",
    source: "corrado-2006",
  },
  {
    title: "HCM: found before it's fatal",
    text: "In Padua, screening found HCM in 22 athletes, who were withdrawn from competition. None of them died over about 8 years of follow-up. HCM caused only 2% of athlete deaths in the region.",
    source: "corrado-1998",
  },
  {
    title: "England: one test isn't enough",
    text: "The English Football Association screened 11,168 players around age 16. 42 (about 1 in 266) had a condition linked to sudden death. But 6 of the 8 players who later died had normal screening, on average almost 7 years earlier. Some conditions develop through the late teens and twenties.",
    source: "malhotra-2018",
  },
  {
    title: "Most deaths don't happen during sports",
    text: "In a study of young people ages 1–35 in Australia and New Zealand, most sudden cardiac deaths happened outside exercise. That means many at-risk young people never go through a sports physical.",
    source: "bagnall-2016",
  },
];

/** The YoungHeartz position (adapted from the report). Not current AHA guidance. */
export const recommendedSchedule: { age: string; what: string; why: string }[] = [
  {
    age: "About 12",
    what: "Heart-history questionnaire, physical exam, and a 12-lead ECG",
    why: "Coronary artery anomalies and electrical disorders are leading causes at this age.",
  },
  {
    age: "About 15–16",
    what: "Repeat the questionnaire and ECG; an echocardiogram if anything is abnormal",
    why: "Most cardiac arrests in young U.S. athletes happen in high school.",
  },
  {
    age: "About 18–19",
    what: "Repeat ECG",
    why: "Cardiomyopathies often appear after puberty.",
  },
  {
    age: "20–25",
    what: "Repeat ECG at least once",
    why: "In English youth soccer, deaths after normal screening came years later.",
  },
  {
    age: "Any age",
    what: "See a doctor right away",
    why: "Fainting or chest pain with exercise, palpitations, or a relative who died suddenly before 50.",
  },
];

export const debate: { question: string; answer: string }[] = [
  {
    question: "Don't guidelines say no?",
    answer:
      "In the U.S., the American Heart Association and American College of Cardiology do not currently recommend ECG screening for all young people (2014). The European Society of Cardiology has recommended ECG screening of athletes since 2005. Expert groups disagree.",
  },
  {
    question: "Won't it cause false alarms?",
    answer:
      "Older reading criteria flagged up to 22% of athletes as abnormal. Athlete-specific criteria cut that to about 1–2% in recent studies. Doctors trained in young, athletic hearts should read the ECG.",
  },
  {
    question: "Does it catch everything?",
    answer:
      "No. Some conditions develop later, which is why repeat ECGs through age 25, plus AEDs and CPR-trained adults on site, matter.",
  },
  {
    question: "Isn't it expensive?",
    answer:
      "Cost estimates vary widely. Adding an ECG to an existing check-up costs less than a separate screening program, but who pays is still debated.",
  },
];

/* ---------- Home page "eye opener" (subset of the stats above) ---------- */

/** Who is most at risk: sudden cardiac arrest/death per 100,000 athletes per year. */
export const homeRisk: BarDatum[] = [
  { label: "College Division I men's basketball", value: 19.2, note: "About 13× the high school average" },
  { label: "High school boys", value: 2.2, note: "About 5× high school girls" },
  { label: "All high school athletes", value: 1.5 },
  { label: "High school girls", value: 0.4 },
];
export const homeRiskSources = ["harmon-2015", "harmon-2016"];
