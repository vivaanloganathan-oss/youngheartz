"use client";

import { useState } from "react";
import { Bell, BellOff } from "lucide-react";
import { dailyTips } from "@/content/daily-tips";
import { disableDailyTips, enableDailyTips, haptic, readTipSettings, useIsNativeApp } from "@/lib/native";
import { Button, Card } from "@/components/ui";

const times = [
  { label: "7:00 AM", hour: 7, minute: 0 },
  { label: "12:00 PM", hour: 12, minute: 0 },
  { label: "4:00 PM", hour: 16, minute: 0 },
  { label: "7:00 PM", hour: 19, minute: 0 },
];

/** Opt-in daily heart-health tip, scheduled on the device. Shown only in the native app. */
export function DailyTipsCard() {
  return useIsNativeApp() ? <DailyTipsControls /> : null;
}

function DailyTipsControls() {
  // Mounted only on the client inside the app, so reading localStorage here is safe.
  const [settings, setSettings] = useState(readTipSettings);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const turnOn = async (hour: number, minute: number) => {
    setBusy(true);
    setMessage(null);
    try {
      const ok = await enableDailyTips(dailyTips, hour, minute);
      if (ok) {
        setSettings({ enabled: true, hour, minute });
        haptic("success");
      } else {
        setMessage("Notifications are turned off for YoungHeartz. You can allow them in the Settings app.");
      }
    } catch {
      setMessage("Couldn't schedule tips. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const turnOff = async () => {
    setBusy(true);
    await disableDailyTips();
    setSettings((s) => ({ ...s, enabled: false }));
    haptic("light");
    setBusy(false);
  };

  return (
    <Card>
      <div className="flex items-start gap-3">
        <Bell aria-hidden className="mt-1 size-6 shrink-0 text-cyan-ink" />
        <div className="flex-1">
          <h2 className="font-display text-2xl font-bold uppercase">Daily Heart Tip</h2>
          <p className="mt-1 text-fg-muted">
            Get one short, sourced heart-health tip a day: a fact, a myth to bust, or a warning sign to know. Tips are
            scheduled on this device only. Nothing is sent or tracked.
          </p>

          <fieldset className="mt-4" disabled={busy}>
            <legend className="text-sm font-bold">Remind me at</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {times.map((t) => {
                const selected = settings.enabled && settings.hour === t.hour && settings.minute === t.minute;
                return (
                  <button
                    key={t.label}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => turnOn(t.hour, t.minute)}
                    className={
                      selected
                        ? "rounded-full border border-cyan bg-cyan px-4 py-2 text-sm font-bold text-navy"
                        : "rounded-full border border-line px-4 py-2 text-sm font-bold text-fg-muted hover:text-fg"
                    }
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <p className="mt-3 text-sm" role="status">
            {settings.enabled
              ? `On: a tip every day at ${times.find((t) => t.hour === settings.hour && t.minute === settings.minute)?.label ?? "your chosen time"}.`
              : "Off."}
          </p>
          {message && (
            <p className="mt-2 text-sm font-semibold text-red-ink" role="alert">
              {message}
            </p>
          )}
          {settings.enabled && (
            <Button variant="secondary" className="mt-3" onClick={turnOff} disabled={busy}>
              <BellOff aria-hidden className="size-4" /> Turn off tips
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
