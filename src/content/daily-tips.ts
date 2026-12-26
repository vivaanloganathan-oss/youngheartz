import type { DailyTip } from "@/lib/native";
import { facts, myths } from "./labs";
import { warningSigns } from "./warning-signs";

/**
 * Daily Heart Tip notifications (native app only, opt-in).
 * Built entirely from content that already exists elsewhere in the app, so it
 * carries the same sources and the same pending clinical review status.
 */
const factHref: Record<string, string> = {
  activity: "/athlete-health",
  sleep: "/athlete-health",
  "cpr-rate": "/warning-signs#emergency",
  minutes: "/warning-signs#emergency",
};

const factTips: DailyTip[] = facts.map((f) => ({
  title: `Heart tip: ${f.stat}`,
  body: `${f.stat} ${f.text}`,
  href: factHref[f.id] ?? "/heart-lab",
}));

const mythTips: DailyTip[] = myths.map((m) => ({
  title: "Myth or fact?",
  body: `Myth: ${m.myth} Tap to see the facts.`,
  href: "/heart-lab#myths",
}));

const signTips: DailyTip[] = warningSigns.map((w) => ({
  title: "Warning sign to know",
  body: `${w.title}. Stop, tell an adult, and get checked.`,
  href: `/warning-signs#${w.id}`,
}));

/** Interleaved (fact, myth, sign, fact, …) so consecutive days vary. */
export const dailyTips: DailyTip[] = Array.from(
  { length: Math.max(factTips.length, mythTips.length, signTips.length) },
  (_, i) => [factTips[i], mythTips[i], signTips[i]],
)
  .flat()
  .filter((t): t is DailyTip => Boolean(t));
