"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Capacitor, type PluginListenerHandle } from "@capacitor/core";
import { refreshDailyTips } from "@/lib/native";
import { dailyTips } from "@/content/daily-tips";

/** Native-app setup. Does nothing on the website. */
export function NativeInit() {
  const router = useRouter();

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    document.documentElement.classList.add("native-app");
    import("@capacitor/status-bar").then(({ StatusBar, Style }) => {
      // Dark status-bar text over the white header (safe-area padding uses the header background).
      StatusBar.setStyle({ style: Style.Light }).catch(() => {});
    });

    const handles: Promise<PluginListenerHandle>[] = [];

    // Tapping a Daily Heart Tip opens the page it's about.
    import("@capacitor/local-notifications").then(({ LocalNotifications }) => {
      handles.push(
        LocalNotifications.addListener("localNotificationActionPerformed", (e) => {
          const href = e.notification.extra?.href;
          if (typeof href === "string" && href.startsWith("/")) router.push(href);
        }),
      );
    });

    import("@capacitor/app").then(({ App }) => {
      // Android hardware/gesture back: go back in history, or leave the app from the first screen.
      handles.push(
        App.addListener("backButton", ({ canGoBack }) => {
          if (canGoBack) window.history.back();
          else App.minimizeApp();
        }),
      );
    });

    // Keep the 30-day tip window topped up for people who opted in.
    refreshDailyTips(dailyTips).catch(() => {});

    return () => {
      handles.forEach((h) => h.then((x) => x.remove()));
    };
  }, [router]);

  return null;
}
