"use client";

import { useEffect, useState } from "react";
import s from "./program.module.css";

export function AdmissionsStrip({ name = "Data Analytics & AI", duration = "4 months" }: { name?: string; duration?: string }) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("program-intro");
    const tuition = document.getElementById("tuition");
    if (!hero || !tuition || dismissed) return;
    function update() {
      setVisible(hero!.getBoundingClientRect().bottom <= 0 && tuition!.getBoundingClientRect().top >= window.innerHeight);
    }
    let frame = 0;
    function scheduleUpdate() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    }
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    update();
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, [dismissed]);
  if (!visible || dismissed) return null;
  return <aside className={s.dock} aria-label="Program admissions"><span>{name}<small>{duration} · Live online</small></span><a className={s.black} href="#admissions">Book a call ↗</a><button type="button" onClick={() => setDismissed(true)} aria-label="Dismiss admissions shortcut">×</button></aside>;
}
