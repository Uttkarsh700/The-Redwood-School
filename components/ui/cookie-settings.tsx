"use client";

import { useEffect, useId, useRef, useState } from "react";
import s from "./closing.module.css";
import { analyticsAllowed, consentEvent, measurementId, preferenceKey } from "@/lib/analytics-consent";

export function CopyrightYear({ initial }: { initial: number }) {
  const [year, setYear] = useState(initial);
  useEffect(() => { setYear(new Date().getUTCFullYear()); }, []);
  return year;
}

export function CookieSettings({ label = "Cookie settings", className }: { label?: string; className?: string } = {}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [allowed, setAllowed] = useState(false);
  const [saveError, setSaveError] = useState(false);
  function open() {
    setAllowed(analyticsAllowed());
    setSaveError(false);
    dialog.current?.showModal();
  }
  function save() {
    try {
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
      {measurementId ? <>
        <p>You can allow Google Analytics to measure visits to Redwood pages. You can change this choice here at any time.</p>
        <label><input type="checkbox" checked={allowed} onChange={event => setAllowed(event.target.checked)} /> Allow analytics cookies</label>
        <button type="button" className={s.primary} onClick={save}>Save preferences</button>
        {saveError && <p role="alert">Your browser could not save this preference.</p>}
      </> : <>
        <p>The Redwood website currently uses no optional advertising or analytics cookies. If you open an external booking service, its own cookie preferences apply there.</p>
        <form method="dialog"><button className={s.primary}>Done</button></form>
      </>}
    </dialog>
  </>;
}
