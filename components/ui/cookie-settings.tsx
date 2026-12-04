"use client";

import { useEffect, useRef, useState } from "react";
import s from "./closing.module.css";

export function CopyrightYear({ initial }: { initial: number }) {
  const [year, setYear] = useState(initial);
  useEffect(() => { setYear(new Date().getUTCFullYear()); }, []);
  return year;
}

export function CookieSettings() {
  const dialog = useRef<HTMLDialogElement>(null);
  return <>
    <button type="button" onClick={() => dialog.current?.showModal()} aria-haspopup="dialog">Cookie settings</button>
    <dialog ref={dialog} className={s.cookieDialog} aria-labelledby="cookie-heading">
      <h2 id="cookie-heading">Cookie settings</h2>
      <p>The Redwood website currently uses no optional advertising or analytics cookies. If you open an external booking service, its own cookie preferences apply there.</p>
      <form method="dialog"><button className={s.primary}>Done</button></form>
    </dialog>
  </>;
}
