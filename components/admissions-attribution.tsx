"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { analyticsAllowed, campaignIdsAllowed, consentEvent } from "@/lib/analytics-consent";
import { cleanTouch, pagePath } from "@/lib/admissions/attribution";

const storageKey = "redwood.call.visit";
type Visit = {
  first: ReturnType<typeof cleanTouch>;
  last: ReturnType<typeof cleanTouch>;
  landing?: string;
  cta?: string;
};
let visit: Visit | undefined;
let firstPage = true;

function save() {
  try {
    if (visit) sessionStorage.setItem(storageKey, JSON.stringify(visit));
    else sessionStorage.removeItem(storageKey);
  } catch { /* In-memory attribution is sufficient when storage is unavailable. */ }
}

function capture() {
  if (!analyticsAllowed()) {
    visit = undefined;
    save();
    return;
  }
  const ads = campaignIdsAllowed();
  if (!visit) {
    try {
      const stored = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
      if (stored?.first && stored?.last) visit = stored;
    } catch { /* Start a fresh visit. */ }
  }
  const query = new URLSearchParams(location.search);
  let referrer: string | undefined;
  if (firstPage && document.referrer) {
    try {
      const url = new URL(document.referrer);
      if (url.origin !== location.origin) referrer = url.hostname;
    } catch { /* Missing referral data is optional. */ }
  }
  const touch = cleanTouch({
    utm_source: query.get("utm_source"), utm_medium: query.get("utm_medium"),
    utm_campaign: query.get("utm_campaign"), utm_term: query.get("utm_term"), utm_content: query.get("utm_content"),
    gclid: ads ? query.get("gclid") : null, fbclid: ads ? query.get("fbclid") : null,
    referrer, direct: firstPage && !document.referrer && !location.search,
  }, ads);
  firstPage = false;
  if (!visit) visit = { landing: pagePath(location.pathname), first: touch, last: touch };
  else {
    visit.first = cleanTouch(visit.first, ads);
    visit.last = cleanTouch(visit.last, ads);
    if (referrer || touch.utm_source || touch.utm_medium || touch.utm_campaign || touch.gclid || touch.fbclid) {
      visit.last = touch;
    }
  }
  save();
}

export function submissionAttribution() {
  if (!analyticsAllowed() || !visit) return;
  const ads = campaignIdsAllowed();
  return {
    ...visit, analytics: true, ads, first: cleanTouch(visit.first, ads), last: cleanTouch(visit.last, ads),
    page: pagePath(location.pathname), cta: visit.cta ?? "form",
    device: innerWidth < 680 ? "mobile" : innerWidth < 1024 ? "tablet" : "desktop",
  };
}

export function AdmissionsAttribution() {
  const path = usePathname();
  const params = useSearchParams();
  useEffect(() => {
    capture();
    function click(event: MouseEvent) {
      if (!visit || !analyticsAllowed() || !(event.target instanceof Element)) return;
      const link = event.target.closest('a[href$="#admissions"]');
      if (!link) return;
      if (link.closest("header,nav")) visit.cta = "header";
      else if (link.closest("footer")) visit.cta = "footer";
      else if (link.closest("#tuition")) visit.cta = "tuition";
      else if (link.closest("aside[aria-label='Program admissions']")) visit.cta = "sticky";
      else if (link.textContent?.includes("syllabus")) visit.cta = "syllabus";
      else visit.cta = link.closest("#program-intro") ? "hero" : "page";
      save();
    }
    document.addEventListener("click", click, true);
    window.addEventListener(consentEvent, capture);
    window.addEventListener("storage", capture);
    return () => {
      document.removeEventListener("click", click, true);
      window.removeEventListener(consentEvent, capture);
      window.removeEventListener("storage", capture);
    };
  }, [path, params]);
  return null;
}
