"use client";

import { useEffect, useId, useRef, useState } from "react";
import s from "./closing.module.css";
import { analyticsAllowed, campaignIdsAllowed, campaignKey, consentEvent, measurementId, preferenceKey } from "@/lib/analytics-consent";

export function CopyrightYear({ initial }: { initial: number }) {
  const [year, setYear] = useState(initial);
  useEffect(() => { setYear(new Date().getUTCFullYear()); }, []);
  return year;
}

export function CookieSettings({ label = "Cookie settings", className }: { label?: string; className?: string } = {}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [allowed, setAllowed] = useState(false);
  const [campaigns, setCampaigns] = useState(false);
  const [saveError, setSaveError] = useState(false);
  function open() {
    setAllowed(analyticsAllowed());
    setCampaigns(campaignIdsAllowed());
    setSaveError(false);
    dialog.current?.showModal();
  }
  function save() {
    try {
      localStorage.setItem(campaignKey, allowed && campaigns ? "granted" : "denied");
      localStorage.setItem(preferenceKey, allowed ? "granted" : "denied");
    } catch { setSaveError(true); return; }
    window.dispatchEvent(new Event(consentEvent));
    if (!allowed) {
      for (const cookie of document.cookie.split(";")) {
        const name = cookie.split("=")[0].trim();
        if (name === "_ga" || name.startsWith("_ga_")) {
          document.cookie = name + "=; Max-Age=0; Path=/; Domain=" + location.hostname;
          document.cookie = name + "=; Max-Age=0; Path=/";
        }
      }
    }
    dialog.current?.close();
  }
  return <>
    <button className={className} type="button" onClick={open} aria-haspopup="dialog">{label}</button>
    <dialog ref={dialog} className={s.cookieDialog} aria-labelledby={titleId}>
      <h2 id={titleId}>Cookie settings</h2>
      <p>Allow Redwood to remember which pages and campaigns led to your call request for this visit.
        {measurementId && " Google Analytics also measures visits to Redwood pages."}</p>
      <label><input type="checkbox" checked={allowed} onChange={event => {
        setAllowed(event.target.checked);
        if (!event.target.checked) setCampaigns(false);
      }} /> Allow analytics</label>
      <label><input type="checkbox" disabled={!allowed} checked={campaigns} onChange={event => setCampaigns(event.target.checked)} /> Include ad click IDs with call requests</label>
      <button type="button" className={s.primary} onClick={save}>Save preferences</button>
      {saveError && <p role="alert">Your browser could not save this preference.</p>}
    </dialog>
  </>;
}
