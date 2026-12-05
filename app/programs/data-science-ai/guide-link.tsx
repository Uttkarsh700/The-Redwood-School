"use client";

import s from "../data-analytics-ai/program.module.css";

export function GuideLink() {
  function selectGuide() {
    const checkbox = document.getElementById("request-program-guide");
    if (checkbox instanceof HTMLInputElement) checkbox.checked = true;
  }
  return <a className={s.outline} href="#admissions" onClick={selectGuide}>Get the syllabus →</a>;
}
