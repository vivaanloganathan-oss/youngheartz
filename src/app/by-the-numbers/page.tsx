import type { Metadata } from "next";
import { Activity, ShieldCheck, Stethoscope } from "lucide-react";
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
import { BarChart, StatTile } from "@/components/stats/bar-chart";
import { getReference } from "@/content/references";
import {
  causes,
  debate,
  falseAlarmSources,
  falseAlarms,
  headlineStats,
  italyTrend,
  recommendedSchedule,
  riskByGroup,
  riskSources,
  screeningLessons,
  screeningMeta,
} from "@/content/screening";

export const metadata: Metadata = {
  title: "By the Numbers: Young Athlete Heart Screening",
  description:
    "Sudden cardiac arrest in young athletes: how common it is, who is at higher risk, what ECG screening has shown in Italy and England, and why YoungHeartz supports routine ECGs in youth check-ups.",
};

export default function ByTheNumbersPage() {
  const aed = getReference("drezner-2013");
  return (
    <>
      <PageHero
        eyebrow="Heart screening by the numbers"
        title={
          <>
            Silent hearts <span className="text-cyan">on the field</span>
          </>
        }
        intro="Sudden cardiac arrest in young athletes is rare. But it is often the first sign of a hidden heart condition. Here is what the research shows, and what it means for screening."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#position">The YoungHeartz position</ButtonLink>
          <ButtonLink href="/warning-signs" variant="onDark">
            Know the warning signs
          </ButtonLink>
        </div>
      </PageHero>

      {/* HEADLINE STATS */}
      <Section aria-labelledby="stats-heading">
        <Container>
          <SectionHeading
            id="stats-heading"
            eyebrow="Key findings"
            title="What the numbers say"
            intro="No country keeps a mandatory count of sudden athlete deaths, so every number here should be read as a minimum."
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {headlineStats.map((s) => {
              const ref = getReference(s.source);
              return (
                <li key={s.stat}>
                  <StatTile stat={s.stat} text={s.text} sourceLabel={ref.organization} sourceUrl={ref.url} />
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      {/* RISK + CAUSES */}
      <Section aria-labelledby="risk-heading" tone="elevated">
        <Container>
          <SectionHeading
            id="risk-heading"
            eyebrow="Who and why"
            title="Risk isn't the same for everyone"
            intro="Male athletes and basketball players face the highest rates in U.S. studies. The most common causes are conditions that a standard physical exam usually can't detect."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="space-y-3">
              <BarChart
                title="Cardiac arrest or death by group"
                unit="per 100,000 athletes per year"
                data={riskByGroup}
                tone="heart"
              />
              <SourceList ids={riskSources} />
            </div>
            <div className="space-y-3">
              <BarChart
                title="Causes in young U.S. athletes"
                unit="share of 331 confirmed cases (2014–2018)"
                data={causes}
                tone="heart"
                suffix="%"
              />
              <SourceList ids={["peterson-2021"]} />
            </div>
          </div>
          <Callout tone="info" title="Congenital vs. inherited" className="mt-8">
            Coronary artery anomalies are present at birth and were the leading cause in middle schoolers (28%).
            Cardiomyopathies, which are often inherited and develop through the teen years, made up nearly half of
            cases in college and pro athletes.
          </Callout>
        </Container>
      </Section>

      {/* SCREENING EVIDENCE */}
      <Section aria-labelledby="evidence-heading">
        <Container>
          <SectionHeading
            id="evidence-heading"
            eyebrow="The screening evidence"
            title="What happened when countries screened"
            intro="An ECG (electrocardiogram) records the heart's electrical activity in a few minutes. It can show signs of conditions such as long QT, Wolff-Parkinson-White syndrome, and many cardiomyopathies."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="space-y-3">
              <BarChart
                title="Italy: athlete cardiac deaths"
                unit="per 100,000 athletes per year, Veneto region"
                data={italyTrend}
                tone="cyan"
                highlight={2}
              />
              <SourceList ids={["corrado-2006"]} />
            </div>
            <div className="space-y-3">
              <BarChart
                title="Fewer false alarms over time"
                unit="% of athletes flagged abnormal, by ECG reading criteria"
                data={falseAlarms}
                tone="cyan"
                suffix="%"
                highlight={3}
              />
              <SourceList ids={falseAlarmSources} />
            </div>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {screeningLessons.map((l) => (
              <li key={l.title}>
                <Card className="h-full">
                  <h3 className="font-display text-2xl font-bold">{l.title}</h3>
                  <p className="mt-2 text-fg-muted">{l.text}</p>
                  <SourceList ids={[l.source]} className="mt-4" />
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* BE READY */}
      <Section aria-labelledby="ready-heading" tone="elevated">
        <Container>
          <SectionHeading
            id="ready-heading"
            eyebrow="Be ready on the field"
            title="Screening and AEDs work together"
            intro="No screening catches everything. When a cardiac arrest happens, what saves a life is a fast response: call 911, start CPR, and use an AED."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-[1fr_2fr]">
            <StatTile
              stat="16 of 18"
              text="student-athletes who had a cardiac arrest during exercise at U.S. high schools with AED programs survived to leave the hospital (89%)."
              sourceLabel={aed.organization}
              sourceUrl={aed.url}
            />
            <Card>
              <ul className="space-y-3">
                {[
                  "An AED that can reach any field, court, or gym within about 3 minutes, including at practice.",
                  "A written, rehearsed emergency action plan: who calls 911, who starts CPR, who brings the AED.",
                  "CPR and AED training for coaches, athletic trainers, officials, and older players.",
                  "Treat any athlete who collapses without contact as being in cardiac arrest. Gasping or brief jerking is common and can be mistaken for a seizure.",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <ShieldCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-cyan-ink" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-3">
                <ButtonLink href="/warning-signs#emergency">Practice CPR pace</ButtonLink>
                <ButtonLink href="/find-and-treat" variant="secondary">
                  How conditions are found and treated
                </ButtonLink>
                <ButtonLink href="/resources#coaches" variant="secondary">
                  Coach checklist
                </ButtonLink>
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      {/* POSITION */}
      <Section id="position" aria-labelledby="position-heading" className="scroll-mt-28">
        <Container>
          <SectionHeading
            id="position-heading"
            eyebrow="The YoungHeartz position"
            title="Make the ECG part of routine check-ups"
            intro="Based on the evidence above, YoungHeartz supports adding a 12-lead ECG and a heart-history questionnaire to routine check-ups for every young person, athlete or not, repeated as the heart grows."
          />
          <Callout tone="warning" title="This is not current U.S. guidance" className="mt-8">
            The American Heart Association and American College of Cardiology do not currently recommend ECG screening
            for all young people. This page presents the case for changing that. <strong>Decisions about testing for
            any individual should be made with a doctor.</strong> Bring this page to your next check-up and ask.
          </Callout>

          <div className="mt-8 overflow-x-auto rounded-3xl border border-line bg-bg-elev">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <caption className="sr-only">Suggested heart check schedule</caption>
              <thead>
                <tr className="border-b border-line text-fg-muted">
                  <th scope="col" className="px-5 py-3 font-semibold">Age</th>
                  <th scope="col" className="px-5 py-3 font-semibold">What to ask about</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Why this age</th>
                </tr>
              </thead>
              <tbody>
                {recommendedSchedule.map((r, i) => (
                  <tr key={r.age} className={i < recommendedSchedule.length - 1 ? "border-b border-line/60" : undefined}>
                    <th scope="row" className="px-5 py-3 font-display text-lg font-bold whitespace-nowrap">
                      {r.age}
                    </th>
                    <td className="px-5 py-3">{r.what}</td>
                    <td className="px-5 py-3 text-fg-muted">{r.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              { icon: Stethoscope, title: "Read by experts", text: "ECGs should be read with the 2017 International Criteria by clinicians trained in young, athletic hearts." },
              { icon: Activity, title: "Follow up", text: "An echocardiogram (heart ultrasound) is the usual next step when the history, exam, or ECG is abnormal." },
              { icon: ShieldCheck, title: "Protect families", text: "When a young person dies suddenly, an expert autopsy and genetic testing can help screen their relatives." },
            ].map(({ icon: Icon, title, text }) => (
              <Card key={title}>
                <Icon aria-hidden className="size-6 text-cyan-ink" />
                <h3 className="mt-3 font-display text-xl font-bold">{title}</h3>
                <p className="mt-1 text-sm text-fg-muted">{text}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* DEBATE */}
      <Section aria-labelledby="debate-heading" tone="elevated">
        <Container>
          <SectionHeading
            id="debate-heading"
            eyebrow="Both sides"
            title="The questions people ask"
            intro="Experts disagree about universal ECG screening. Here are the main objections and what the evidence says."
          />
          <dl className="mt-10 grid gap-5 md:grid-cols-2">
            {debate.map((d) => (
              <Card key={d.question}>
                <dt className="font-display text-xl font-bold">{d.question}</dt>
                <dd className="mt-2 text-fg-muted">{d.answer}</dd>
              </Card>
            ))}
          </dl>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SourceList ids={screeningMeta.sources} />
            <ReviewBadge review={screeningMeta.review} />
          </div>
        </Container>
      </Section>
    </>
  );
}
