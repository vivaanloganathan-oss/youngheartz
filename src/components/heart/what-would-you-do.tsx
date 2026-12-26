"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, CheckCircle2, Lightbulb, XCircle } from "lucide-react";
import type { Question } from "@/content/types";
import { cx } from "@/components/ui";
import { haptic } from "@/lib/native";

interface Props {
  question: Question;
  /** Which three of the question's options to show (must include the correct one). */
  optionIndexes: [number, number, number];
  /** Rendered after the feedback, or as the "continue without answering" action. */
  onContinue?: () => void;
  continueLabel?: string;
}

/** Optional, gentle "What would you do?" check built from an existing reviewed quiz question. */
export function WhatWouldYouDo({ question, optionIndexes, onContinue, continueLabel = "Continue" }: Props) {
  const [picked, setPicked] = useState<number | null>(null);
  const id = useId();
  const answered = picked !== null;
  const correct = picked === question.answerIndex;

  return (
    <section aria-labelledby={`${id}-title`} className="rounded-2xl border border-line bg-bg-sunken p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <Lightbulb aria-hidden className="size-5 text-brand-ink" />
        <h3 id={`${id}-title`} className="font-display text-xl font-bold">
          What would you do?
        </h3>
        <span className="ml-auto text-sm text-fg-muted">Optional</span>
      </div>
      {question.scenario && <p className="mt-3 text-base text-fg-muted">{question.scenario}</p>}
      <p id={`${id}-q`} className="mt-2 text-base font-semibold">
        {question.prompt}
      </p>

      <div role="group" aria-labelledby={`${id}-q`} className="mt-4 grid gap-2">
        {optionIndexes.map((i) => {
          const isRight = answered && i === question.answerIndex;
          const isWrongPick = answered && i === picked && !correct;
          return (
            <button
              key={i}
              type="button"
              disabled={answered}
              aria-pressed={picked === i}
              onClick={() => {
                setPicked(i);
                haptic(i === question.answerIndex ? "success" : "error");
              }}
              className={cx(
                "flex min-h-11 items-start gap-3 rounded-xl border bg-bg-elev px-4 py-3 text-left text-base transition-colors duration-200",
                !answered && "hover:border-brand",
                isRight && "border-emerald-600 bg-emerald-500/10",
                isWrongPick && "border-amber-500 bg-amber-500/10",
                answered && !isRight && !isWrongPick && "opacity-70",
                !isRight && !isWrongPick && "border-line",
              )}
            >
              <span className="flex-1">{question.options[i]}</span>
              {isRight && <CheckCircle2 aria-label="Best answer" className="mt-0.5 size-5 shrink-0 text-emerald-600" />}
              {isWrongPick && <XCircle aria-label="Your answer" className="mt-0.5 size-5 shrink-0 text-amber-600" />}
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        {answered && (
          <div className="mt-4 rounded-xl border border-line bg-bg-elev p-4">
            <p className="font-semibold">{correct ? "That's right." : "Good thinking, but there's a better choice."}</p>
            <p className="mt-1 text-base text-fg-muted">{question.explanation}</p>
            {question.related && (
              <Link href={question.related.href} className="mt-2 inline-flex min-h-11 items-center gap-1 font-semibold text-brand-ink underline underline-offset-2">
                Learn more: {question.related.label} <ArrowRight aria-hidden className="size-4" />
              </Link>
            )}
          </div>
        )}
      </div>

      {onContinue && (
        <button
          type="button"
          onClick={onContinue}
          className="mt-4 inline-flex min-h-11 items-center gap-1 rounded-full px-1 font-semibold text-brand-ink hover:underline"
        >
          {answered ? continueLabel : `Skip and ${continueLabel.toLowerCase()}`} <ArrowRight aria-hidden className="size-4" />
        </button>
      )}
    </section>
  );
}
