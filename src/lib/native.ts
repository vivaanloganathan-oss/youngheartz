"use client";

import { Capacitor } from "@capacitor/core";
import { useHydrated } from "./progress";

/** True only inside the iOS/Android app, and only after hydration (so SSR markup matches). */
export function useIsNativeApp() {
  return useHydrated() && Capacitor.isNativePlatform();
}

export async function shareText(title: string, text: string) {
  const { Share } = await import("@capacitor/share");
  await Share.share({ title, text, dialogTitle: title });
}

/* ---------- Haptics (no-ops on the website) ---------- */

type HapticKind = "light" | "medium" | "success" | "error";

/** Fire-and-forget haptic feedback. Never throws; does nothing outside the native app. */
export function haptic(kind: HapticKind) {
  if (!Capacitor.isNativePlatform()) return;
  import("@capacitor/haptics")
    .then(({ Haptics, ImpactStyle, NotificationType }) => {
      if (kind === "success") return Haptics.notification({ type: NotificationType.Success });
      if (kind === "error") return Haptics.notification({ type: NotificationType.Error });
      return Haptics.impact({ style: kind === "medium" ? ImpactStyle.Medium : ImpactStyle.Light });
    })
    .catch(() => {});
}

/* ---------- Daily heart tips (local notifications, opt-in) ---------- */

export interface DailyTip {
  title: string;
  body: string;
  /** In-app route opened when the notification is tapped. */
  href: string;
}

/** Fixed ID range so we can cancel exactly what we scheduled. */
const TIP_ID_BASE = 7000;
const TIP_DAYS = 30;
const TIPS_KEY = "heartlab:tips:v1";

export interface TipSettings {
  enabled: boolean;
  hour: number;
  minute: number;
}

export function readTipSettings(): TipSettings {
  try {
    const raw = window.localStorage.getItem(TIPS_KEY);
    if (raw) return { enabled: false, hour: 16, minute: 0, ...JSON.parse(raw) };
  } catch {}
  return { enabled: false, hour: 16, minute: 0 };
}

function saveTipSettings(s: TipSettings) {
  try {
    window.localStorage.setItem(TIPS_KEY, JSON.stringify(s));
  } catch {}
}

async function cancelTips() {
  const { LocalNotifications } = await import("@capacitor/local-notifications");
  const ids = Array.from({ length: TIP_DAYS }, (_, i) => ({ id: TIP_ID_BASE + i }));
  await LocalNotifications.cancel({ notifications: ids });
}

/**
 * Schedules one tip a day for the next 30 days, rotating through `tips`.
 * Everything is scheduled on the device; nothing is sent anywhere.
 * Returns false if the user declined notification permission.
 */
export async function enableDailyTips(tips: DailyTip[], hour: number, minute: number): Promise<boolean> {
  const { LocalNotifications } = await import("@capacitor/local-notifications");
  let perm = await LocalNotifications.checkPermissions();
  if (perm.display === "prompt" || perm.display === "prompt-with-rationale") {
    perm = await LocalNotifications.requestPermissions();
  }
  if (perm.display !== "granted") return false;

  await cancelTips();
  const now = new Date();
  const first = new Date(now);
  first.setHours(hour, minute, 0, 0);
  if (first <= now) first.setDate(first.getDate() + 1);
  // Start where the rotation left off by day of year, so re-enabling doesn't repeat tip #1.
  const offset = Math.floor(now.getTime() / 86_400_000);

  await LocalNotifications.schedule({
    notifications: Array.from({ length: TIP_DAYS }, (_, i) => {
      const at = new Date(first);
      at.setDate(first.getDate() + i);
      const tip = tips[(offset + i) % tips.length];
      return {
        id: TIP_ID_BASE + i,
        title: tip.title,
        body: tip.body,
        schedule: { at, allowWhileIdle: true },
        extra: { href: tip.href },
      };
    }),
  });
  saveTipSettings({ enabled: true, hour, minute });
  return true;
}

export async function disableDailyTips() {
  await cancelTips().catch(() => {});
  const s = readTipSettings();
  saveTipSettings({ ...s, enabled: false });
}

/** Re-schedules the 30-day window on launch so tips keep coming for regular users. */
export async function refreshDailyTips(tips: DailyTip[]) {
  const s = readTipSettings();
  if (!s.enabled) return;
  const { LocalNotifications } = await import("@capacitor/local-notifications");
  const perm = await LocalNotifications.checkPermissions();
  if (perm.display !== "granted") return;
  await enableDailyTips(tips, s.hour, s.minute);
}
