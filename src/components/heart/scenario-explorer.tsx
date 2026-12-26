"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useSyncExternalStore, type ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  ClipboardList,
  Droplets,
  HeartPulse,
  Info,
  LayoutGrid,
  Microscope,
  Route,
  ScanHeart,
  Stethoscope,
  Thermometer,
  Trophy,
  UserRound,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { Scenario, ScenarioIcon } from "@/content/find-and-treat";
import { knowledgeChallenge, scenarioChallenge } from "@/content/quizzes";
import type { Question } from "@/content/types";
import { SourceList, cx } from "@/components/ui";
import { useProgress } from "@/lib/progress";
import { haptic } from "@/lib/native";
import { WhatWouldYouDo } from "./what-would-you-do";
import { ConditionDiagram } from "./condition-diagram";

const icons: Record<ScenarioIcon, LucideIcon> = {
  muscle: HeartPulse,
  rhythm: Activity,
  pathway: Zap,
  artery: Route,
  inflamed: Thermometer,
  cholesterol: Droplets,
};

export function ScenarioGlyph({ icon, className }: { icon: ScenarioIcon; className?: string }) {
  const Icon = icons[icon];
  return <Icon aria-hidden className={className} />;
}

/* ---------- ?condition= URL state (works with static export, refresh, back/forward) ---------- */

const PARAM = "condition";
const CHANGE_EVENT = "yh:condition-change";
/** Old or alternative ids that should keep working. */
const ALIASES: Record<string, string> = { coronary: "coronary-anomaly" };

function subscribe(cb: () => void) {
  window.addEventListener("popstate", cb);
  window.addEventListener(CHANGE_EVENT, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(CHANGE_EVENT, cb);
  };
}
const getParam = () => new URLSearchParams(window.location.search).get(PARAM);
const getServerParam = () => null;

function pushCondition(id: string) {
  const url = new URL(window.location.href);
  url.searchParams.set(PARAM, id);
  url.hash = "";
  window.history.pushState(null, "", url);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

const questionsById = new Map<string, Question>(
  [...knowledgeChallenge.questions, ...scenarioChallenge.questions].map((q) => [q.id, q]),
);

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ---------- Component ---------- */

export function ScenarioExplorer({ scenarios }: { scenarios: Scenario[] }) {
  const rawParam = useSyncExternalStore(subscribe, getParam, getServerParam);
  const param = rawParam ? (ALIASES[rawParam] ?? rawParam) : null;
  const matchIndex = param ? scenarios.findIndex((s) => s.id === param) : -1;
  const invalidParam = rawParam !== null && matchIndex === -1;
  const index = Math.max(0, matchIndex);
  const s = scenarios[index];
  const total = scenarios.length;

  const { progress, markScenarioExplored } = useProgress();
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const listHeadingRef = useRef<HTMLHeadingElement>(null);
  const id = useId();

  // A scenario counts as explored when it is opened via a valid link or a selection.
  useEffect(() => {
    if (matchIndex >= 0) markScenarioExplored(scenarios[matchIndex].id);
  }, [matchIndex, scenarios, markScenarioExplored]);

  const select = useCallback(
    (nextIndex: number) => {
      const next = scenarios[nextIndex];
      if (!next) return;
      if (next.id !== param) pushCondition(next.id);
      haptic("light");
      requestAnimationFrame(() => {
        panelRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
        headingRef.current?.focus({ preventScroll: true });
      });
    },
    [scenarios, param],
  );

  const viewAll = () => {
    document.getElementById("scenario-list")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    listHeadingRef.current?.focus({ preventScroll: true });
  };

  const goToPlan = () => {
    const plan = document.getElementById("plan");
    plan?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    plan?.focus({ preventScroll: true });
  };

  const exploredCount = scenarios.filter((x) => progress.scenariosExplored[x.id]).length;
  const quizQuestion = s.quiz ? questionsById.get(s.quiz.questionId) : undefined;
  const isLast = index === total - 1;

  return (
    <div className="space-y-8">
      {/* Scenario picker */}
      <div id="scenario-list" className="scroll-mt-[calc(var(--header-h)+1rem)]">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h3 ref={listHeadingRef} tabIndex={-1} className="font-display text-2xl font-bold outline-none">
            Choose a scenario
          </h3>
          <p className="text-sm text-fg-muted" aria-live="polite">
            {exploredCount} of {total} explored
          </p>
        </div>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {scenarios.map((x, i) => {
            const selected = i === index;
            const explored = !!progress.scenariosExplored[x.id];
            return (
              <li key={x.id}>
                <button
                  type="button"
                  onClick={() => select(i)}
                  aria-current={selected ? "true" : undefined}
                  aria-controls={`${id}-panel`}
                  aria-label={`Explore scenario: ${x.short}, ${x.condition}. ${x.story.name}.${explored ? " Explored." : ""}`}
                  className={cx(
                    "group flex h-full w-full items-center gap-4 rounded-2xl border bg-bg-elev p-4 text-left transition-colors duration-200 sm:flex-col sm:items-start sm:p-5",
                    selected ? "border-brand bg-brand/5 ring-2 ring-brand/25" : "border-line hover:border-brand/60 hover:bg-bg-sunken",
                  )}
                >
                  <span
                    className={cx(
                      "flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 sm:size-12",
                      selected ? "bg-brand text-white" : "bg-brand/10 text-brand-ink",
                    )}
                  >
                    <ScenarioGlyph icon={x.icon} className="size-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-semibold text-fg">{x.short}</span>
                    <span className="block text-sm text-fg-muted">{x.condition}</span>
                    <span className="mt-1 hidden items-center gap-1.5 text-sm text-fg-muted sm:flex">
                      <UserRound aria-hidden className="size-4" /> {x.story.name}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-3 sm:mt-auto sm:w-full sm:justify-between sm:pt-2">
                    <span className="hidden items-center gap-1 text-sm font-semibold text-brand-ink sm:inline-flex">
                      {selected ? "Viewing" : "Explore scenario"}
                      {!selected && <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />}
                    </span>
                    {explored ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                        <CircleCheck aria-hidden className="size-4" />
                        <span className="hidden sm:inline">Explored</span>
                      </span>
                    ) : (
                      <ChevronRight aria-hidden className="size-5 text-fg-muted sm:hidden" />
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {invalidParam && (
        <p role="status" className="flex items-start gap-2 rounded-2xl border border-line bg-bg-elev p-4 text-base">
          <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-ink" />
          We couldn&apos;t find that scenario, so we&apos;re showing the first one. Choose any scenario above.
        </p>
      )}

      {/* Scenario: sticky navigation + journey */}
      <div>
        <nav
          aria-label="Scenario navigation"
          className="sticky top-[var(--header-h)] z-30 -mx-4 border-y border-line bg-bg-elev/95 px-4 py-2 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border"
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => select(index - 1)}
              disabled={index === 0}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-full border border-line px-3 text-sm font-semibold transition-colors duration-200 hover:border-brand disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line"
            >
              <ChevronLeft aria-hidden className="size-4" />
              <span className="hidden sm:inline">Previous</span>
              <span className="sr-only sm:hidden">Previous scenario</span>
            </button>
            <p className="min-w-0 flex-1 text-center text-sm">
              <span className="font-semibold">
                Scenario {index + 1} of {total}
              </span>
              <span className="hidden text-fg-muted sm:inline"> · {s.short}</span>
            </p>
            {isLast ? (
              <button
                type="button"
                onClick={goToPlan}
                className="inline-flex min-h-11 items-center justify-center gap-1 rounded-full bg-brand px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#163d6c]"
              >
                Next steps <ChevronRight aria-hidden className="size-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => select(index + 1)}
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-full bg-brand px-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#163d6c]"
              >
                <span className="hidden sm:inline">Next</span>
                <span className="sr-only sm:hidden">Next scenario</span>
                <ChevronRight aria-hidden className="size-4" />
              </button>
            )}
            <button
              type="button"
              onClick={viewAll}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-line px-3 text-sm font-semibold transition-colors duration-200 hover:border-brand"
            >
              <LayoutGrid aria-hidden className="size-4" />
              <span className="hidden md:inline">View all scenarios</span>
              <span className="sr-only md:hidden">View all scenarios</span>
            </button>
          </div>
        </nav>

        <p className="sr-only" aria-live="polite">
          Showing scenario {index + 1} of {total}: {s.condition}.
        </p>

        <article
          ref={panelRef}
          id={`${id}-panel`}
          aria-labelledby={`${id}-title`}
          className="mt-4 scroll-mt-[calc(var(--header-h)+5rem)] rounded-2xl border border-line bg-bg-elev p-5 shadow-sm sm:p-8"
        >
          <header className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand text-white sm:size-14">
              <ScenarioGlyph icon={s.icon} className="size-7" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-cyan-ink">
                Scenario {index + 1} of {total} · {s.short}
              </p>
              <h3 id={`${id}-title`} ref={headingRef} tabIndex={-1} className="mt-1 font-display text-2xl font-bold text-balance outline-none sm:text-3xl">
                {s.condition}
              </h3>
            </div>
          </header>

          <ol className="mt-8 space-y-6">
            <JourneyStep n={1} icon={UserRound} title="Meet the athlete">
              <figure className="rounded-2xl border-l-4 border-brand bg-bg-sunken p-4 sm:p-5">
                <figcaption className="font-semibold">{s.story.name}</figcaption>
                <blockquote className="mt-1 text-base text-fg-muted">{s.story.text}</blockquote>
              </figure>
            </JourneyStep>

            <JourneyStep n={2} icon={ScanHeart} title="Recognize the concern">
              <p className="text-base text-fg-muted">{s.concern.text}</p>
              <Link
                href={s.concern.href}
                className="mt-2 inline-flex min-h-11 items-center gap-1 font-semibold text-brand-ink underline underline-offset-2"
              >
                Warning sign: {s.concern.label} <ArrowRight aria-hidden className="size-4" />
              </Link>
            </JourneyStep>

            <JourneyStep n={3} icon={Microscope} title="How doctors investigate">
              <p className="text-base font-semibold">{s.discoverable.verdict}</p>
              <BulletList items={s.discoverable.tests} />
              <a href="#tests" className="mt-2 inline-flex min-h-11 items-center gap-1 font-semibold text-brand-ink underline underline-offset-2">
                Compare tests across all six conditions <ArrowRight aria-hidden className="size-4" />
              </a>
              {s.discoverable.note && (
                <p className="mt-3 flex gap-2 rounded-xl border border-line bg-bg-sunken p-3 text-base text-fg-muted">
                  <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-ink" />
                  <span>{s.discoverable.note}</span>
                </p>
              )}
            </JourneyStep>

            <JourneyStep n={4} icon={HeartPulse} title="Understanding the condition">
              <p className="text-base text-fg-muted">{s.what}</p>
              <div className="mt-4">
                <ConditionDiagram icon={s.icon} />
              </div>
            </JourneyStep>

            <JourneyStep n={5} icon={Stethoscope} title="Treatment and management">
              <BulletList items={s.treatment} />
            </JourneyStep>

            <JourneyStep n={6} icon={ClipboardList} title="Family next steps and sports participation" last>
              <ol className="space-y-2">
                {s.nextSteps.map((t, i) => (
                  <li key={t} className="flex gap-3 text-base text-fg-muted">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xs font-bold text-brand-ink">
                      {i + 1}
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-4 flex gap-3 rounded-xl border border-brand/30 bg-brand/5 p-4">
                <Trophy aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-ink" />
                <p className="text-base">
                  <strong>Playing sports:</strong> <span className="text-fg-muted">{s.playOn}</span>
                </p>
              </div>
            </JourneyStep>
          </ol>

          {quizQuestion && s.quiz && (
            <div className="mt-8">
              <WhatWouldYouDo
                key={s.id}
                question={quizQuestion}
                optionIndexes={s.quiz.options}
                onContinue={isLast ? goToPlan : () => select(index + 1)}
                continueLabel={isLast ? "Go to your next steps" : "Continue to the next scenario"}
              />
            </div>
          )}

          <details className="group mt-8 rounded-xl border border-line">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
              Sources for this scenario ({s.sources.length})
              <ChevronRight aria-hidden className="size-4 transition-transform duration-200 group-open:rotate-90" />
            </summary>
            <div className="border-t border-line px-4 pb-4 pt-3">
              <SourceList ids={s.sources} comfortable />
            </div>
          </details>
        </article>
      </div>
    </div>
  );
}

function JourneyStep({
  n,
  icon: Icon,
  title,
  children,
  last = false,
}: {
  n: number;
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  last?: boolean;
}) {
  return (
    <li className="relative grid grid-cols-[2.5rem_1fr] gap-4">
      {!last && <span aria-hidden className="absolute bottom-[-1.5rem] left-5 top-11 w-px -translate-x-1/2 bg-line" />}
      <span className="relative flex size-10 items-center justify-center rounded-full border border-line bg-bg-elev text-brand-ink">
        <Icon aria-hidden className="size-5" />
      </span>
      <div className="min-w-0 pb-1">
        <h4 className="flex flex-wrap items-baseline gap-x-2 font-display text-lg font-bold sm:text-xl">
          <span className="text-sm font-semibold text-fg-muted">Step {n}</span>
          {title}
        </h4>
        <div className="mt-2">{children}</div>
      </div>
    </li>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 space-y-2">
      {items.map((t) => (
        <li key={t} className="flex gap-2 text-base text-fg-muted">
          <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-cyan-ink" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}
