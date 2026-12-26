import type { ReactNode } from "react";
import type { Scenario } from "@/content/find-and-treat";

/**
 * Simplified "typical vs. this condition" illustrations for the Find & Treat scenarios.
 * Front view, not to scale; as in medical diagrams the heart's right side is on the viewer's left.
 * Structure uses neutral ink; what's different uses the amber --diagram-accent (never emergency red).
 * Labels are HTML (outside the SVG) so they stay readable on small screens.
 *
 * DRAFT ARTWORK: pending review for anatomical accuracy by a qualified clinician.
 */

const INK = "var(--fg-muted)";
const ACCENT = "var(--diagram-accent)";
const FILL = "var(--bg-sunken)";

/** Four-chamber schematic. `thickWall` shows a thickened left ventricle wall and septum (HCM). */
function Chambers({ thickWall = false }: { thickWall?: boolean }) {
  return (
    <g fill={FILL} strokeLinejoin="round">
      {/* great vessels */}
      <path d="M62 44 V14" stroke={INK} strokeWidth="12" strokeLinecap="round" fill="none" opacity="0.55" />
      <path d="M128 46 C128 18 160 10 166 30" stroke={INK} strokeWidth="13" strokeLinecap="round" fill="none" opacity="0.55" />
      {/* atria */}
      <rect x="14" y="44" width="80" height="52" rx="16" stroke={INK} strokeWidth="3" />
      <rect x="106" y="44" width="80" height="52" rx="16" stroke={INK} strokeWidth="3" />
      {/* right ventricle */}
      <path d="M14 104 H94 V168 Q70 176 46 160 Q14 138 14 118 Z" stroke={INK} strokeWidth="3" />
      {/* left ventricle */}
      <path
        d="M106 104 H186 V122 Q184 156 150 174 Q128 184 112 180 Q106 178 106 168 Z"
        stroke={INK}
        strokeWidth="3"
        fill={thickWall ? ACCENT : FILL}
      />
      {thickWall && (
        /* the smaller space left inside the thickened muscle */
        <path d="M128 116 H172 V124 Q170 146 148 158 Q136 164 130 162 Q128 160 128 154 Z" fill={FILL} stroke={INK} strokeWidth="2" />
      )}
      {/* septum between the ventricles */}
      <path d="M100 104 V172" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Ecg({ long = false }: { long?: boolean }) {
  // Q starts at x=46; the T wave ends at x=96 (typical) or x=136 (long QT). Illustrative only.
  const tStart = long ? 104 : 66;
  const tEnd = tStart + 30;
  const d = `M4 60 H22 q6 -10 12 0 H44 l3 6 l5 -42 l5 48 l3 -12 H${tStart} q15 -22 30 0 H196`;
  return (
    <g fill="none">
      <path d={d} stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* QT bracket */}
      <path d={`M46 86 V80 M46 83 H${tEnd} M${tEnd} 86 V80`} stroke={long ? ACCENT : INK} strokeWidth={long ? 3.5 : 2} />
    </g>
  );
}

function Panel({ label, children, viewBox = "0 0 200 190" }: { label: string; children: ReactNode; viewBox?: string }) {
  return (
    <figure className="min-w-0">
      <svg viewBox={viewBox} className="h-auto w-full" aria-hidden>
        {children}
      </svg>
      <figcaption className="mt-2 text-center text-sm font-semibold text-fg">{label}</figcaption>
    </figure>
  );
}

const diagrams: Record<
  Scenario["icon"],
  { conditionLabel: string; key: string; alt: string; typical: ReactNode; condition: ReactNode; viewBox?: string }
> = {
  muscle: {
    conditionLabel: "With HCM",
    key: "The left ventricle's muscle wall and the wall between the ventricles (septum) are much thicker, leaving less room inside.",
    alt: "Two simplified hearts. In the typical heart the walls of the lower left chamber are thin. In the heart with HCM those walls and the septum are much thicker and highlighted.",
    typical: <Chambers />,
    condition: <Chambers thickWall />,
  },
  rhythm: {
    conditionLabel: "Long QT",
    key: "On an ECG, the QT interval (from the start of the spike to the end of the T wave) lasts longer than usual.",
    alt: "Two simplified ECG tracings. In the long QT tracing, the bracket from the start of the main spike to the end of the following bump is much longer and highlighted.",
    viewBox: "0 0 200 100",
    typical: <Ecg />,
    condition: <Ecg long />,
  },
  pathway: {
    conditionLabel: "With WPW",
    key: "An extra electrical pathway connects an upper and a lower chamber, so signals can skip the heart's normal checkpoint (the AV node).",
    alt: "Two simplified hearts showing the electrical path from the upper right chamber through a checkpoint in the center and down the middle. The WPW heart also has a highlighted dashed extra pathway on the left side connecting an upper and a lower chamber.",
    typical: (
      <>
        <Chambers />
        <Conduction />
      </>
    ),
    condition: (
      <>
        <Chambers />
        <Conduction />
        <path d="M176 84 C190 96 190 112 176 122" stroke={ACCENT} strokeWidth="4" strokeDasharray="6 4" fill="none" strokeLinecap="round" />
        <circle cx="176" cy="84" r="4" fill={ACCENT} />
        <circle cx="176" cy="122" r="4" fill={ACCENT} />
      </>
    ),
  },
  artery: {
    conditionLabel: "Coronary artery anomaly",
    key: "The artery starts in an unusual spot and can run between the aorta and the pulmonary artery (PA), where it may be squeezed during hard exercise.",
    alt: "Two simplified drawings of the aorta and pulmonary artery side by side. In the typical drawing a heart artery leaves the aorta and runs down the outside. In the anomaly drawing a highlighted artery crosses between the aorta and pulmonary artery.",
    viewBox: "0 0 200 160",
    typical: (
      <>
        <GreatArteries />
        <path d="M118 112 C140 116 158 124 172 148" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
      </>
    ),
    condition: (
      <>
        <GreatArteries />
        <path d="M114 88 C102 88 88 88 80 98 C66 116 44 132 26 148" stroke={ACCENT} strokeWidth="5" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  inflamed: {
    conditionLabel: "With myocarditis",
    key: "Patches of the heart muscle become inflamed, usually after a viral infection, which can weaken the heart and disturb its rhythm.",
    alt: "Two simplified hearts. The myocarditis heart has highlighted spots of inflammation in the walls of the lower chambers.",
    typical: <Chambers />,
    condition: (
      <>
        <Chambers />
        {[
          [120, 120],
          [160, 132],
          [140, 160],
          [100, 140],
          [40, 128],
          [70, 150],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7" fill={ACCENT} fillOpacity="0.85" />
        ))}
      </>
    ),
  },
  cholesterol: {
    conditionLabel: "With FH",
    key: "Very high LDL cholesterol from birth slowly builds up inside the arteries over many years, narrowing them.",
    alt: "Two simplified artery cross-sections along their length. The typical artery is wide open. The FH artery has highlighted cholesterol buildup along its walls, narrowing the opening.",
    viewBox: "0 0 200 100",
    typical: <Artery />,
    condition: <Artery plaque />,
  },
};

function Conduction() {
  return (
    <g>
      <path d="M34 54 C60 70 84 86 100 100 V168" stroke={INK} strokeWidth="2.5" strokeDasharray="1 0" fill="none" />
      <circle cx="34" cy="54" r="5" fill={INK} />
      <circle cx="100" cy="100" r="5" fill={INK} />
    </g>
  );
}

function GreatArteries() {
  return (
    <g fill={FILL} stroke={INK} strokeWidth="3">
      {/* pulmonary artery (viewer's left) and aorta (viewer's right), seen from the front */}
      <rect x="34" y="12" width="40" height="92" rx="18" />
      <rect x="112" y="18" width="44" height="96" rx="20" />
      <path d="M10 150 Q100 128 190 150" fill="none" opacity="0.6" />
      <text x="54" y="62" textAnchor="middle" stroke="none" className="fill-fg text-[13px] font-semibold">PA</text>
      <text x="134" y="68" textAnchor="middle" stroke="none" className="fill-fg text-[11px] font-semibold">Aorta</text>
    </g>
  );
}

function Artery({ plaque = false }: { plaque?: boolean }) {
  return (
    <g>
      <rect x="6" y="20" width="188" height="60" rx="30" fill={FILL} stroke={INK} strokeWidth="3" />
      {plaque && (
        <>
          <path d="M50 23 C70 23 80 42 100 42 C120 42 130 23 150 23 Z" fill={ACCENT} />
          <path d="M60 77 C80 77 92 60 112 60 C132 60 140 77 160 77 Z" fill={ACCENT} />
        </>
      )}
      {[34, 70, 104, 138, 170].map((x) => (
        <circle key={x} cx={x} cy="50" r="5" fill={INK} opacity="0.5" />
      ))}
    </g>
  );
}

/** Side-by-side "Typical / This condition" illustration with an HTML key. */
export function ConditionDiagram({ icon }: { icon: Scenario["icon"] }) {
  const d = diagrams[icon];
  return (
    <figure className="max-w-xl rounded-2xl border border-line bg-bg-elev p-4 sm:p-5">
      <div role="img" aria-label={d.alt} className="mx-auto grid max-w-md grid-cols-2 gap-4 sm:gap-8">
        <Panel label="Typical" viewBox={d.viewBox}>
          {d.typical}
        </Panel>
        <Panel label={d.conditionLabel} viewBox={d.viewBox}>
          {d.condition}
        </Panel>
      </div>
      <figcaption className="mt-4 flex gap-3 border-t border-line pt-3 text-base">
        <span aria-hidden className="mt-1.5 size-3 shrink-0 rounded-sm bg-[var(--diagram-accent)]" />
        <span>
          <span className="font-semibold">Highlighted: </span>
          <span className="text-fg-muted">{d.key}</span>
          <span className="mt-1 block text-sm text-fg-muted">Simplified illustration, not to scale.</span>
        </span>
      </figcaption>
    </figure>
  );
}
