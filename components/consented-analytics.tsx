"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { analyticsAllowed, consentEvent, measurementId, preferenceKey } from "@/lib/analytics-consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

export function ConsentedAnalytics() {
  const pathname = usePathname();
  useEffect(() => {
    const id = measurementId;
    if (!id) return;
    let recorded = false;
    function tag(..._params: unknown[]) {
      // The Google tag reads arguments objects queued before the external script is ready.
      (window.dataLayer ??= []).push(arguments);
    }
    function sync() {
      if (!analyticsAllowed()) {
        window[`ga-disable-${id}`] = true;
        recorded = false;
        return;
      }
      window[`ga-disable-${id}`] = false;
      if (!document.getElementById("redwood-google-tag")) {
        tag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
        tag("js", new Date());
        tag("config", id, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, cookie_domain: location.hostname });
        const script = document.createElement("script");
        script.id = "redwood-google-tag";
        script.async = true;
        script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
        document.head.appendChild(script);
      }
      if (!recorded) {
        tag("event", "page_view", { page_title: document.title, page_location: location.origin + location.pathname,
          page_referrer: document.referrer ? new URL(document.referrer).origin : "" });
        recorded = true;
      }
    }
    function storage(event: StorageEvent) { if (event.key === preferenceKey || event.key === null) sync(); }
    sync();
    window.addEventListener(consentEvent, sync);
    window.addEventListener("storage", storage);
    return () => { window.removeEventListener(consentEvent, sync); window.removeEventListener("storage", storage); };
  }, [pathname]);
  return null;
}
