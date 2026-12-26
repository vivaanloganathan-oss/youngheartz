"use client";

import { useId, useState } from "react";
import { CheckCircle2, Search, Stethoscope, Footprints, Trophy } from "lucide-react";
import type { Scenario } from "@/content/find-and-treat";
import { SourceList, cx } from "@/components/ui";
import { haptic } from "@/lib/native";

/** Pick a scenario; see whether it's discoverable, how it's treated, and next steps. */
export function ScenarioExplorer({ scenarios }: { scenarios: Scenario[] }) {
  const [activeId, setActiveId] = useState(scenarios[0].id);
  const id = useId();
  const s = scenarios.find((x) => x.id === activeId)!;

  return (
    <div className="space-y-6">
      <div role="tablist" aria-label="Scenarios" className="flex flex-wrap gap-2">
        {scenarios.map((x) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`${id}-tab-${x.id}`}
            aria-selected={x.id === activeId}
            aria-controls={`${id}-panel`}
            onClick={() => {
              setActiveId(x.id);
              haptic("light");
            }}
            className={cx(
              "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
              x.id === activeId ? "border-brand bg-brand text-white" : "border-line bg-bg-elev text-fg-muted hover:border-brand hover:text-fg",
            )}
          >
            {x.short}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${s.id}`}
        className="rounded-3xl border border-line bg-bg-elev p-6 shadow-sm sm:p-8"
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-ink">Scenario</p>
        <h3 className="mt-1 font-display text-3xl font-bold">{s.condition}</h3>

        <div className="mt-5 rounded-2xl border-l-4 border-brand bg-bg-sunken p-5">
          <p className="font-semibold">{s.story.name}</p>
          <p className="mt-1 italic text-fg-muted">{s.story.text}</p>
        </div>
        <p className="mt-4 text-fg-muted">{s.what}</p>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          <section aria-label="Is it discoverable?" className="rounded-2xl border border-line p-5">
            <div className="flex items-center gap-2">
              <Search aria-hidden className="size-5 text-brand-ink" />
              <h4 className="font-display text-lg font-bold">Is it discoverable?</h4>
            </div>
            <p className="mt-2 font-semibold">{s.discoverable.verdict}</p>
            <ul className="mt-3 space-y-2 text-sm text-fg-muted">
              {s.discoverable.tests.map((t) => (
                <li key={t} className="flex gap-2">
                  <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0 text-cyan-ink" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            {s.discoverable.note && (
              <p className="mt-3 rounded-xl bg-bg-sunken p-3 text-sm text-fg-muted">{s.discoverable.note}</p>
            )}
          </section>

          <section aria-label="If discovered, how is it treated?" className="rounded-2xl border border-line p-5">
            <div className="flex items-center gap-2">
              <Stethoscope aria-hidden className="size-5 text-brand-ink" />
              <h4 className="font-display text-lg font-bold">If found, how is it treated?</h4>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-fg-muted">
              {s.treatment.map((t) => (
                <li key={t} className="flex gap-2">
                  <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0 text-cyan-ink" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-label="What's the next step?" className="rounded-2xl border border-line p-5">
            <div className="flex items-center gap-2">
              <Footprints aria-hidden className="size-5 text-brand-ink" />
              <h4 className="font-display text-lg font-bold">What&apos;s the next step?</h4>
            </div>
            <ol className="mt-3 space-y-2 text-sm text-fg-muted">
              {s.nextSteps.map((t, i) => (
                <li key={t} className="flex gap-2">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="mt-5 flex gap-3 rounded-2xl border border-brand/30 bg-brand/5 p-5">
          <Trophy aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-ink" />
          <p>
            <strong>Back in the game?</strong> <span className="text-fg-muted">{s.playOn}</span>
          </p>
        </div>

        <SourceList ids={s.sources} className="mt-6" />
      </div>
    </div>
  );
}
