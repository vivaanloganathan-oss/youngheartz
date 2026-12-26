"use client";

import { useId, useState } from "react";
import { Table2, BarChart3 } from "lucide-react";
import type { BarDatum } from "@/content/screening";
import { cx } from "@/components/ui";

interface Props {
  title: string;
  /** Describes the unit, e.g. "per 100,000 athletes per year". */
  unit: string;
  data: BarDatum[];
  /** Single series: one hue per chart. "heart" for deaths/risk, "cyan" for outcomes/improvement. */
  tone?: "heart" | "cyan";
  /** Appended to each value, e.g. "%". (A string, so server pages can pass it.) */
  suffix?: string;
  /** Optional index to emphasize; other bars are drawn in the de-emphasis tone. */
  highlight?: number;
}

const fill = { heart: "var(--chart-heart)", cyan: "var(--chart-cyan)" } as const;

/** Horizontal single-series bar chart with hover/focus tooltips and a table view. */
export function BarChart({ title, unit, data, tone = "heart", suffix = "", highlight }: Props) {
  const [showTable, setShowTable] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const id = useId();
  const max = Math.max(...data.map((d) => d.value));
  const format = (v: number) => `${v}${suffix}`;

  return (
    <figure className="rounded-3xl border border-line bg-bg-elev p-6">
      <div className="flex items-start justify-between gap-3">
        <figcaption>
          <p id={`${id}-t`} className="font-display text-xl font-bold uppercase">
            {title}
          </p>
          <p className="text-sm text-fg-muted">{unit}</p>
        </figcaption>
        <button
          type="button"
          onClick={() => setShowTable((s) => !s)}
          aria-pressed={showTable}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-bold text-fg-muted hover:text-fg"
        >
          {showTable ? <BarChart3 aria-hidden className="size-3.5" /> : <Table2 aria-hidden className="size-3.5" />}
          {showTable ? "Chart" : "Table"}
        </button>
      </div>

      {showTable ? (
        <table className="mt-5 w-full text-left text-sm" aria-labelledby={`${id}-t`}>
          <thead>
            <tr className="border-b border-line text-fg-muted">
              <th className="py-2 font-semibold">Group</th>
              <th className="py-2 text-right font-semibold">Value</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.label} className="border-b border-line/60">
                <td className="py-2">
                  {d.label}
                  {d.note && <span className="block text-xs text-fg-muted">{d.note}</span>}
                </td>
                <td className="py-2 text-right font-semibold tabular-nums">{format(d.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <ul className="mt-5 space-y-3" aria-labelledby={`${id}-t`}>
          {data.map((d, i) => {
            const dim = highlight !== undefined && highlight !== i;
            return (
              <li key={d.label} className="grid grid-cols-[minmax(0,11rem)_1fr] items-center gap-3 sm:grid-cols-[minmax(0,15rem)_1fr]">
                <span className="text-sm leading-tight text-fg-muted">{d.label}</span>
                <div
                  className="relative flex h-8 items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                  tabIndex={0}
                  aria-label={`${d.label}: ${format(d.value)}${d.note ? ` (${d.note})` : ""}`}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                >
                  {/* Baseline hairline */}
                  <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-[var(--chart-grid)]" />
                  <span
                    aria-hidden
                    className="h-5 rounded-r transition-opacity"
                    style={{
                      width: `${Math.max(1.5, (d.value / max) * 68)}%`,
                      background: fill[tone],
                      opacity: dim ? 0.35 : 1,
                    }}
                  />
                  <span aria-hidden className="ml-2 text-sm font-bold tabular-nums">
                    {format(d.value)}
                  </span>
                  {active === i && (
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute bottom-full left-0 z-10 mb-1 rounded-lg border border-line bg-bg px-3 py-2 text-xs shadow-lg"
                    >
                      <span className="block font-bold text-fg">{d.label}</span>
                      <span className="block text-fg-muted">
                        {format(d.value)} {unit}
                      </span>
                      {d.note && <span className="block text-fg-muted">{d.note}</span>}
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </figure>
  );
}

export function StatTile({ stat, text, sourceLabel, sourceUrl }: { stat: string; text: string; sourceLabel: string; sourceUrl: string }) {
  return (
    <div className={cx("flex h-full flex-col rounded-2xl border border-line bg-bg-elev p-6 shadow-sm shadow-black/5")}>
      <p className="font-display text-5xl font-extrabold leading-none">{stat}</p>
      <p className="mt-3 flex-1 text-fg-muted">{text}</p>
      <a
        href={sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex min-h-6 items-center text-xs text-fg-muted underline underline-offset-2 hover:text-fg"
      >
        Source: {sourceLabel}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
}
