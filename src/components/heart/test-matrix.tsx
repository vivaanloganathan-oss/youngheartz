import Link from "next/link";
import { CircleCheck, CircleDashed, Minus, TriangleAlert, type LucideIcon } from "lucide-react";
import { scenarios, testColumns, testMatrix, type TestUse } from "@/content/find-and-treat";
import { cx } from "@/components/ui";

export const testUseMeta: Record<TestUse, { label: string; icon: LucideIcon; className: string }> = {
  key: { label: "Key test", icon: CircleCheck, className: "text-brand-ink" },
  sometimes: { label: "Sometimes used", icon: CircleDashed, className: "text-fg-muted" },
  "can-miss": { label: "Can miss it", icon: TriangleAlert, className: "text-[var(--diagram-accent)]" },
};

export function TestLegend({ className }: { className?: string }) {
  return (
    <ul className={cx("flex flex-wrap gap-x-5 gap-y-2 text-sm", className)} aria-label="Key">
      {(Object.keys(testUseMeta) as TestUse[]).map((k) => {
        const { label, icon: Icon, className: c } = testUseMeta[k];
        return (
          <li key={k} className="inline-flex items-center gap-1.5">
            <Icon aria-hidden className={cx("size-5", c)} /> {label}
          </li>
        );
      })}
      <li className="inline-flex items-center gap-1.5">
        <Minus aria-hidden className="size-5 text-fg-muted" /> Not usually used
      </li>
    </ul>
  );
}

/** Six conditions × common tests. Every cell has an icon and visible/sr text, never color alone. */
export function TestMatrix() {
  return (
    <div>
      <TestLegend />
      <p className="mt-3 text-sm text-fg-muted md:hidden">Scroll sideways to see all tests.</p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-bg-elev">
        <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
          <caption className="sr-only">Which tests help find each condition</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="sticky left-0 z-10 bg-bg-elev px-4 py-3 font-semibold">
                Condition
              </th>
              {testColumns.map((c) => (
                <th key={c.id} scope="col" className="px-3 py-3 text-center font-semibold">
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {scenarios.map((s, i) => (
              <tr key={s.id} className={cx(i < scenarios.length - 1 && "border-b border-line")}>
                <th scope="row" className="sticky left-0 z-10 bg-bg-elev px-4 py-2 font-normal">
                  <Link
                    href={`/find-and-treat?condition=${s.id}`}
                    className="inline-flex min-h-11 flex-col justify-center font-semibold text-brand-ink underline-offset-2 hover:underline"
                  >
                    {s.short}
                  </Link>
                </th>
                {testColumns.map((c) => {
                  const use = testMatrix[s.id]?.[c.id];
                  if (!use) {
                    return (
                      <td key={c.id} className="px-3 py-2 text-center">
                        <Minus aria-hidden className="mx-auto size-5 text-fg-muted opacity-60" />
                        <span className="sr-only">Not usually used</span>
                      </td>
                    );
                  }
                  const { label, icon: Icon, className } = testUseMeta[use];
                  return (
                    <td key={c.id} className="px-3 py-2 text-center">
                      <Icon aria-hidden className={cx("mx-auto size-6", className)} />
                      <span className="sr-only">{label}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-base text-fg-muted">
        Based on the tests described in each scenario. For WPW, a heart rhythm specialist may also do an electrophysiology
        study. Which tests a person needs is decided by their doctor.
      </p>
    </div>
  );
}
