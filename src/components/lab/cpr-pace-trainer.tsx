"use client";

import { useEffect, useRef, useState } from "react";
import { HeartPulse, Pause, Phone, Play } from "lucide-react";
import { haptic, useIsNativeApp } from "@/lib/native";
import { useSafeReducedMotion } from "@/lib/motion";
import { Button, SimulationLabel, cx } from "@/components/ui";

/** Middle of the AHA's 100–120 compressions/min range for Hands-Only CPR. */
const PACE = 110;
const INTERVAL_MS = 60_000 / PACE;

/**
 * Practice the rhythm of Hands-Only CPR. Visual pulse everywhere; a haptic tap
 * on every beat in the native app. Awareness only, not a substitute for training.
 */
export function CprPaceTrainer() {
  const isNative = useIsNativeApp();
  const reduced = useSafeReducedMotion();
  const [running, setRunning] = useState(false);
  const [count, setCount] = useState(0);
  const [beat, setBeat] = useState(false);
  const startedAt = useRef(0);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!running) return;
    startedAt.current = Date.now() - elapsed * 1000;
    const id = window.setInterval(() => {
      setCount((c) => c + 1);
      setElapsed(Math.floor((Date.now() - startedAt.current) / 1000));
      setBeat((b) => !b);
      haptic("medium");
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- elapsed is read once to resume
  }, [running]);

  const reset = () => {
    setRunning(false);
    setCount(0);
    setElapsed(0);
  };

  const mm = Math.floor(elapsed / 60);
  const ss = String(elapsed % 60).padStart(2, "0");

  return (
    <div className="rounded-3xl border border-line bg-bg-elev p-6 sm:p-8">
      <div className="grid items-center gap-8 md:grid-cols-[auto_1fr]">
        <div className="flex flex-col items-center">
          <div
            aria-hidden
            className={cx(
              "flex size-40 items-center justify-center rounded-full border-4 border-heart",
              !reduced && "transition-transform duration-100",
              running && beat && !reduced ? "scale-90 bg-heart/30" : "scale-100 bg-heart/10",
              running && reduced && (beat ? "bg-heart/30" : "bg-heart/10"),
            )}
          >
            <HeartPulse className="size-16 text-heart" />
          </div>
          <p className="mt-4 font-display text-5xl font-extrabold leading-none">{count}</p>
          <p className="text-sm text-fg-muted">
            compressions · {mm}:{ss}
          </p>
        </div>

        <div>
          <h3 className="font-display text-3xl font-bold uppercase">CPR pace trainer</h3>
          <p className="mt-2 text-fg-muted">
            Hands-Only CPR on a teen or adult means pushing hard and fast in the center of the chest at{" "}
            <strong className="text-fg">100–120 compressions a minute</strong>. Start the trainer and push along with
            the beat on a pillow or cushion to learn the rhythm (never on a person).
            {isNative ? " Your phone taps on every beat." : ""}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button
              onClick={() => {
                setRunning((r) => !r);
                haptic("light");
              }}
              aria-pressed={running}
            >
              {running ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
              {running ? "Pause" : count ? "Resume" : "Start practice"}
            </Button>
            {count > 0 && (
              <Button variant="secondary" onClick={reset}>
                Reset
              </Button>
            )}
            <a
              href="tel:911"
              className="inline-flex items-center gap-2 rounded-full border-2 border-heart px-5 py-2.5 font-bold text-red-ink hover:bg-heart/10"
            >
              <Phone aria-hidden className="size-4" /> Call 911
            </a>
          </div>
          <p className="mt-2 text-xs text-fg-muted">Outside the U.S., call your local emergency number.</p>
          <SimulationLabel>
            Practice rhythm only (110 per minute). This is not CPR training or certification. Take a hands-on class to
            learn proper technique.
          </SimulationLabel>
        </div>
      </div>
    </div>
  );
}
