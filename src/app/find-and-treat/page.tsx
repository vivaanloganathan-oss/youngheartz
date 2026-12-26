import type { Metadata } from "next";
import { Search, Stethoscope, Footprints } from "lucide-react";
import {
  ButtonLink,
  Callout,
  Card,
  Container,
  PageHero,
  ReviewBadge,
  Section,
  SectionHeading,
  SourceList,
} from "@/components/ui";
import { ScenarioExplorer } from "@/components/heart/scenario-explorer";
import { findTreatMeta, scenarios, universalSteps } from "@/content/find-and-treat";

export const metadata: Metadata = {
  title: "Find It. Treat It. Play On.",
  description:
    "Can hidden heart conditions in young athletes be found? If they are, how are they treated, and what comes next? Explore six real-world scenarios.",
};

export default function FindAndTreatPage() {
  return (
    <>
      <PageHero
        eyebrow="Detection, treatment, next steps"
        title={
          <>
            Find it. Treat it. <span className="text-cyan">Play on.</span>
          </>
        }
        intro="Most hidden heart conditions in young people can be found, and most can be treated. Finding them early is what changes the outcome."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#scenarios">Explore the scenarios</ButtonLink>
          <ButtonLink href="#plan" variant="onDark">
            Your next steps
          </ButtonLink>
        </div>
      </PageHero>

      <Section aria-labelledby="questions-heading">
        <Container>
          <SectionHeading
            id="questions-heading"
            eyebrow="Three questions"
            title="What every family should ask"
            intro="For each condition below, we answer the same three questions."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { icon: Search, title: "Is it discoverable?", text: "Which tests can find it: family history, an ECG, an echocardiogram, a blood test, or symptoms that get checked." },
              { icon: Stethoscope, title: "If found, how is it treated?", text: "Medicine, a procedure, a device, or a change in activity, decided with a cardiologist." },
              { icon: Footprints, title: "What's the next step?", text: "Family testing, a sports plan, and being ready for emergencies." },
            ].map(({ icon: Icon, title, text }) => (
              <Card key={title}>
                <Icon aria-hidden className="size-7 text-brand-ink" />
                <h3 className="mt-3 font-display text-xl font-bold">{title}</h3>
                <p className="mt-1 text-fg-muted">{text}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="scenarios" tone="elevated" aria-labelledby="scenarios-heading" className="scroll-mt-28">
        <Container>
          <SectionHeading
            id="scenarios-heading"
            eyebrow="Six scenarios"
            title="Real conditions, real choices"
            intro="Pick a scenario. The people are fictional composites, but the conditions, tests, and treatments are real."
          />
          <div className="mt-10">
            <ScenarioExplorer scenarios={scenarios} />
          </div>
        </Container>
      </Section>

      <Section id="plan" aria-labelledby="plan-heading" className="scroll-mt-28">
        <Container>
          <SectionHeading
            id="plan-heading"
            eyebrow="Whatever the scenario"
            title="Your next steps"
            intro="These steps apply to every family and every athlete, whether or not anyone has symptoms."
          />
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {universalSteps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-line bg-bg-elev p-5 shadow-sm">
                <span className="flex size-8 items-center justify-center rounded-full bg-brand font-bold text-white">{i + 1}</span>
                <p className="mt-3 font-display text-lg font-bold">{s.title}</p>
                <p className="mt-1 text-sm text-fg-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <Callout tone="warning" title="Education, not diagnosis" className="mt-10">
            This page explains how these conditions are generally found and treated. It can&apos;t tell you whether you
            have one, or decide whether you can play. Only a qualified healthcare professional who knows your history can
            do that. If someone collapses, call 911 and start CPR.
          </Callout>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/warning-signs">Know the warning signs</ButtonLink>
            <ButtonLink href="/by-the-numbers" variant="secondary">
              See the numbers
            </ButtonLink>
            <ButtonLink href="/resources" variant="secondary">
              Parent & coach checklists
            </ButtonLink>
          </div>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SourceList ids={findTreatMeta.sources} />
            <ReviewBadge review={findTreatMeta.review} />
          </div>
        </Container>
      </Section>
    </>
  );
}
