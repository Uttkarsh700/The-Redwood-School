"use client";

import { useEffect, useId, useRef, useState } from "react";
import s from "./closing.module.css";

export function CopyrightYear({ initial }: { initial: number }) {
  const [year, setYear] = useState(initial);
  useEffect(() => { setYear(new Date().getUTCFullYear()); }, []);
  return year;
}

export function CookieSettings({ label = "Cookie settings", className }: { label?: string; className?: string } = {}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  return <>
    <button className={className} type="button" onClick={() => dialog.current?.showModal()} aria-haspopup="dialog">{label}</button>
    <dialog ref={dialog} className={s.cookieDialog} aria-labelledby={titleId}>
      <h2 id={titleId}>Cookie settings</h2>
      <p>The Redwood website currently uses no optional advertising or analytics cookies. If you open an external booking service, its own cookie preferences apply there.</p>
      <form method="dialog"><button className={s.primary}>Done</button></form>
    </dialog>
  </>;
}
