/**
 * DRAFT — NOT PUBLISHED — REQUIRES QUALIFIED CLINICAL REVIEW
 *
 * "What would you do?" questions for the Find & Treat scenarios that have no
 * existing reviewed quiz question. This file is intentionally not imported by
 * any page. To publish a question after a clinician approves it:
 *   1. Move it into quizzes.ts (or topics.ts) with the reviewed wording.
 *   2. Reference it from the scenario's `quiz` field in find-and-treat.ts.
 */
import type { Question } from "./types";

export const draftScenarioQuestions: Record<string, Question & { status: "draft-pending-clinical-review" }> = {
  "long-qt": {
    status: "draft-pending-clinical-review",
    id: "draft-long-qt",
    kind: "scenario",
    scenario: "A teammate faints after diving into a cold pool. A minute later they say they feel fine and want to keep swimming.",
    prompt: "What's the best response?",
    options: [
      "Let them keep swimming since they feel fine now",
      "Have them stop, tell the coach, and get evaluated by a healthcare professional before swimming again",
      "Give them a sports drink and let them rest for five minutes",
    ],
    answerIndex: 1,
    explanation:
      "Fainting during exercise or with a sudden trigger can be a sign of a heart rhythm problem, even if the person feels fine afterward. It needs a medical evaluation.",
    related: { href: "/warning-signs#fainting", label: "Warning sign: unexplained fainting" },
  },
  fh: {
    status: "draft-pending-clinical-review",
    id: "draft-fh",
    kind: "scenario",
    scenario: "A fit 10-year-old's grandparent had a heart attack at 45, and a parent takes cholesterol medicine.",
    prompt: "What could the family ask the pediatrician about?",
    options: [
      "Nothing, because the child is active and healthy",
      "Whether a cholesterol blood test makes sense, given the family history",
      "Starting an extreme diet without talking to a doctor",
    ],
    answerIndex: 1,
    explanation:
      "Inherited high cholesterol usually causes no symptoms in children, and being fit doesn't rule it out. A blood test is how it is found.",
    related: { href: "/find-and-treat?condition=fh", label: "Inherited high cholesterol (FH)" },
  },
};
