import type { Metadata } from "next";
import Image from "next/image";
import { BookOpenCheck, ExternalLink, Eye, HeartHandshake, HeartPulse, ShieldCheck, Stethoscope, Target, Trophy } from "lucide-react";
import { ButtonLink, Callout, Card, Container, PageHero, Section, SectionHeading } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "The mission, vision, and content standards behind YoungHeartz.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About YoungHeartz"
        title={
          <>
            Know your <span className="text-cyan">heart</span>
          </>
        }
        intro={site.tagline}
      />

      <Section>
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Mission" title="Heart-smart athletes" />
            <p className="mt-4 text-lg text-fg-muted">
              YoungHeartz empowers student-athletes with accessible, evidence-based cardiovascular health education so
              they can better understand their hearts, recognize potential warning signs, build healthy habits, and know
              when to seek medical help.
            </p>
          </div>
          <div>
            <SectionHeading eyebrow="Vision" title="A culture that speaks up" />
            <p className="mt-4 text-lg text-fg-muted">
              We picture teams where every athlete knows the warning signs, every coach has a rehearsed emergency action
              plan, every family knows its heart history, and reporting a symptom is seen as strength — not weakness.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="elevated" aria-labelledby="founder-heading">
        <Container className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <SectionHeading id="founder-heading" eyebrow="Meet the founder" title="Why I built YoungHeartz" />
            <div className="mt-6 space-y-4 text-lg text-fg-muted">
              <p>
                I&apos;m <strong className="text-fg">Vivaan Loganathan</strong>, a student-athlete at San Ramon Valley
                High School in Danville, California (Class of 2029), and I care deeply about preventive heart health.
              </p>
              <p>
                For me, this is personal. I&apos;ve watched members of my own family go through heart disease, and I saw
                how much it affects not just one person, but everyone around them. It also taught me something most
                people my age never hear: heart disease that runs in families is{" "}
                <strong className="text-fg">not only an old-age disease</strong>. Hidden risk can start young, often
                with no symptoms at all, and the earlier it&apos;s found, the more can be done about it.
              </p>
              <p>
                I&apos;m also an athlete. Soccer has been my sport since 2017, and today I play wing and attacking
                midfield for The Town FC at the MLS NEXT 2 U16 level, training six days a week. I know how much young
                athletes push their bodies, and how easy it is to ignore a warning sign to stay on the field.
              </p>
              <p>
                That&apos;s why I built YoungHeartz: so student-athletes, parents, and coaches can learn how the heart
                works, recognize the warning signs, know their family history, and ask their doctor the right
                questions, before an emergency, not after.
              </p>
            </div>
            <blockquote className="mt-8 border-l-4 border-brand pl-5 text-xl font-semibold text-fg">
              “Every family should know its heart history, and every athlete should know it&apos;s strong, not weak, to
              speak up.”
            </blockquote>
          </div>

          <div className="space-y-5">
            <figure className="overflow-hidden rounded-3xl border border-line bg-bg-elev shadow-sm">
              <Image
                src="/images/vivaan-loganathan.jpg"
                alt="Vivaan Loganathan in a white number 7 soccer uniform, dribbling the ball on the field"
                width={575}
                height={720}
                unoptimized
                className="aspect-[4/5] h-auto w-full object-cover"
              />
              <figcaption className="px-5 py-4">
                <p className="font-display text-lg font-bold text-fg">Vivaan Loganathan</p>
                <p className="text-sm text-fg-muted">Founder, YoungHeartz · Co-founder, Vazcular · SRVHS Class of 2029</p>
              </figcaption>
            </figure>
            <Card>
              <HeartPulse aria-hidden className="size-7 text-brand-ink" />
              <h3 className="mt-3 font-display text-xl font-bold">Co-founder, Vazcular</h3>
              <p className="mt-1 text-fg-muted">
                A preventive cardiovascular care platform focused on familial heart conditions in young people,
                including awareness of genetic testing for Familial Hypercholesterolemia (FH) and screening for hidden
                cardiac risk in student-athletes.
              </p>
              <a href="https://vazcular.com/" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-ink underline underline-offset-2">
                vazcular.com <ExternalLink aria-hidden className="size-3.5" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Card>
            <Card>
              <Trophy aria-hidden className="size-7 text-brand-ink" />
              <h3 className="mt-3 font-display text-xl font-bold">Athlete and builder</h3>
              <ul className="mt-2 space-y-1.5 text-fg-muted">
                <li>MLS NEXT 2 soccer player, The Town FC U16</li>
                <li>Co-founder and technical developer, Secure Seniorz, protecting seniors from online scams</li>
                <li>Founder, Home Risk Radar, including how air quality and wildfire smoke affect athletes&apos; health</li>
              </ul>
              <a href="https://www.vivaanloganathan.com/" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-ink underline underline-offset-2">
                vivaanloganathan.com <ExternalLink aria-hidden className="size-3.5" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Card>
            <p className="text-sm text-fg-muted">
              YoungHeartz is a student-led education project. Medical content is pending review by a qualified
              clinician, and nothing here replaces advice from your own doctor.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading eyebrow="How we work" title="Our content standards" />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: BookOpenCheck, title: "Evidence-based", text: "Content draws on public guidance from organizations such as the AHA, CDC, NHLBI, AAP, and ACC. Every page lists its sources." },
              { icon: Stethoscope, title: "Clinically reviewed before launch", text: "All medical content is marked “Clinical review: pending” until a qualified clinician has reviewed it. We never claim a review that hasn't happened." },
              { icon: ShieldCheck, title: "Education, not diagnosis", text: "We don't diagnose, assess fitness, or determine sports clearance. Simulations are clearly labeled as illustrations." },
              { icon: Target, title: "Built for every level", text: "Learning paths for middle school, high school, and college athletes, plus resources for parents and coaches." },
              { icon: HeartHandshake, title: "Encouraging, not frightening", text: "We focus on empowerment and action. Stories are fictional composites and avoid graphic content." },
              { icon: Eye, title: "Privacy-first", text: "No accounts, no ads, no trackers. Learning progress stays in your browser." },
            ].map(({ icon: Icon, title, text }) => (
              <Card key={title}>
                <Icon aria-hidden className="size-7 text-cyan-ink" />
                <h3 className="mt-3 font-display text-2xl font-bold">{title}</h3>
                <p className="mt-1 text-fg-muted">{text}</p>
              </Card>
            ))}
          </div>
          <Callout tone="warning" title="Medical disclaimer" className="mt-10">
            {site.disclaimer} In an emergency, call 911 (or your local emergency number).
          </Callout>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/references">See our references</ButtonLink>
            <ButtonLink href="/privacy" variant="secondary">Privacy policy</ButtonLink>
            <ButtonLink href="/accessibility" variant="secondary">Accessibility</ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
