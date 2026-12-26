import type { Metadata } from "next";
import { ChevronRight, ClipboardList, Footprints, Info, Pill, ScanHeart, Search, Stethoscope, Trophy } from "lucide-react";
import {
  ButtonLink,
  Callout,
  Container,
  PageHero,
  ReviewBadge,
  Section,
  SectionHeading,
  SourceList,
} from "@/components/ui";
import { ScenarioExplorer } from "@/components/heart/scenario-explorer";
import { TestMatrix } from "@/components/heart/test-matrix";
import { findTreatMeta, scenarios, universalSteps } from "@/content/find-and-treat";

export const metadata: Metadata = {
  title: "Find It. Treat It. Play On.",
  description:
    "Some heart conditions can go unnoticed in young athletes. Learn how doctors detect them, what treatment options exist, and how families can make informed decisions about playing sports safely.",
};

/** Sections reached by in-page links sit just below the sticky header. */
const anchorOffset = "scroll-mt-[calc(var(--header-h)+1rem)]";

const journey = [
  { icon: Search, label: "Detect" },
  { icon: Stethoscope, label: "Treat" },
  { icon: ClipboardList, label: "Manage" },
  { icon: Trophy, label: "Return to play when medically cleared" },
];

const questions = [
  { icon: ScanHeart, title: "How is it detected?", text: "Family history, an ECG, an echocardiogram, a blood test, or symptoms that get checked." },
  { icon: Pill, title: "How is it treated?", text: "Medicine, a procedure, a device, or changes in activity, decided with a cardiologist." },
  { icon: Footprints, title: "What happens next?", text: "Family testing, a plan for sports, and being ready for emergencies." },
];

const importantToKnow = [
  "Screening can't detect every heart condition.",
  "Treatment depends on the individual condition and person.",
  "Decisions about playing sports need an individual medical evaluation.",
  "Finding a condition doesn't guarantee a particular outcome, but it opens the door to care.",
];

export default function FindAndTreatPage() {
  return (
    <>
      <PageHero
        compact
        eyebrow="Detection, treatment, next steps"
        title={
          <>
            <span className="whitespace-nowrap">Find it.</span> <span className="whitespace-nowrap">Treat it.</span>{" "}
            <span className="whitespace-nowrap text-cyan">Play on.</span>
          </>
        }
        intro="Some heart conditions can go unnoticed in young athletes. Learn how doctors detect them, what treatment options exist, and how families can make informed decisions about playing sports safely."
      >
        <ol aria-label="The journey" className="flex flex-wrap items-center gap-x-1 gap-y-1 sm:gap-y-2">
          {journey.map(({ icon: Icon, label }, i) => (
            <li key={label} className="flex items-center gap-1">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white sm:min-h-10 sm:gap-2 sm:rounded-full sm:border sm:border-white/20 sm:bg-white/5 sm:px-3 sm:py-1.5">
                <Icon aria-hidden className="size-4 shrink-0 text-cyan" />
                {label}
              </span>
              {i < journey.length - 1 && <ChevronRight aria-hidden className="size-4 text-white/60" />}
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="#scenarios">Explore the scenarios</ButtonLink>
          <ButtonLink href="#plan" variant="onDark">
            Your next steps
          </ButtonLink>
        </div>
      </PageHero>

      {/* THREE QUESTIONS (compact) */}
      <Section aria-labelledby="questions-heading" className="py-10 sm:py-14">
        <Container>
          <h2 id="questions-heading" className="font-display text-2xl font-bold sm:text-3xl">
            Three questions for every condition
          </h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-3">
            {questions.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="flex gap-4 rounded-2xl border border-line bg-bg-elev p-4 sm:p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand-ink">
                  <Icon aria-hidden className="size-6" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold">
                    <span className="sr-only">{i + 1}. </span>
                    {title}
                  </h3>
                  <p className="mt-1 text-base text-fg-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* SCENARIOS */}
      <Section id="scenarios" tone="elevated" aria-labelledby="scenarios-heading" className={`py-10 sm:py-14 ${anchorOffset}`}>
        <Container>
          <SectionHeading
            id="scenarios-heading"
            eyebrow="Six scenarios"
            title="Real conditions, real choices"
            intro="The athletes are fictional, but the conditions, tests, and treatments are real. Each scenario follows the same journey, from the first sign to a plan for sports."
          />
          <aside aria-labelledby="know-heading" className="mt-6 rounded-2xl border border-line bg-bg-elev p-4 sm:p-5">
            <h3 id="know-heading" className="flex items-center gap-2 font-semibold">
              <Info aria-hidden className="size-5 text-brand-ink" /> Important to know
            </h3>
            <ul className="mt-2 grid gap-x-6 gap-y-1 text-base text-fg-muted sm:grid-cols-2">
              {importantToKnow.map((t) => (
                <li key={t} className="flex gap-2">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-ink" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-base text-fg-muted">
              This is general education and does not replace a medical evaluation. If someone collapses, call 911 and
              start CPR.
            </p>
          </aside>
          <div className="mt-8">
            <ScenarioExplorer scenarios={scenarios} />
          </div>
        </Container>
      </Section>

      {/* WHICH TEST FINDS IT */}
      <Section id="tests" aria-labelledby="tests-heading" className={`py-10 sm:py-14 ${anchorOffset}`}>
        <Container>
          <SectionHeading
            id="tests-heading"
            eyebrow="At a glance"
            title="Which test finds it?"
            intro="No single test finds every condition. An ECG catches many electrical problems, an echocardiogram shows the heart's structure, and a blood test finds inherited high cholesterol."
          />
          <div className="mt-8">
            <TestMatrix />
          </div>
        </Container>
      </Section>

      {/* NEXT STEPS */}
      <Section id="plan" tone="elevated" tabIndex={-1} aria-labelledby="plan-heading" className={`py-10 outline-none sm:py-14 ${anchorOffset}`}>
        <Container>
          <SectionHeading
            id="plan-heading"
            eyebrow="Whatever the scenario"
            title="Your next steps"
            intro="These steps apply to every family and every athlete, whether or not anyone has symptoms."
          />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {universalSteps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-line bg-bg-elev p-5">
                <span className="flex size-8 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-1 text-base text-fg-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <Callout tone="warning" title="Education, not diagnosis" className="mt-8">
            This page explains how these conditions are generally found and treated. It can&apos;t tell you whether you
            have one, or decide whether you can play. Only a qualified healthcare professional who knows your history can
            do that. If someone collapses, call 911 and start CPR.
          </Callout>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/warning-signs">Know the warning signs</ButtonLink>
            <ButtonLink href="/dashboard" variant="secondary">
              My learning progress
            </ButtonLink>
            <ButtonLink href="/resources" variant="secondary">
              Parent & coach checklists
            </ButtonLink>
          </div>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SourceList ids={findTreatMeta.sources} comfortable />
            <ReviewBadge review={findTreatMeta.review} />
          </div>
        </Container>
      </Section>
    </>
  );
}
