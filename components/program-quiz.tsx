"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { analyticsProgram } from "@/lib/data/analytics-program";
import { engineeringProgram } from "@/lib/data/programs";
import { scienceProgram } from "@/lib/data/science-program";
import s from "./program-quiz.module.css";

export function ProgramQuiz({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [result, setResult] = useState<{ program: typeof analyticsProgram | typeof scienceProgram | typeof engineeringProgram; reason: string } | null>(null);

  useEffect(() => { dialog.current?.showModal(); }, []);
  useEffect(() => { title.current?.focus(); }, [result]);

  function recommend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const answers = new FormData(event.currentTarget);
    const goal = answers.get("goal");
    if (goal === "analytics") {
      setResult({ program: analyticsProgram, reason: "Work with Excel, SQL, and Python to turn business questions into dashboards and decisions." });
    } else if (goal === "engineering" && answers.get("experience") === "technical") {
      setResult({ program: engineeringProgram, reason: "Put your programming experience to work building AI applications with retrieval, APIs, and tools." });
    } else {
      setResult({ program: scienceProgram, reason: goal === "engineering"
        ? "Start with Python and machine learning before building your first AI applications. Applied AI Engineering assumes you already write and debug code."
        : "Start with Python and statistics, then train predictive models and test how well they work on new data." });
    }
  }

  return <dialog ref={dialog} className={s.dialog} aria-labelledby="quiz-title" onClose={onClose}>
    <button type="button" aria-label="Close quiz" className={s.close} onClick={() => dialog.current?.close()}>×</button>
    <h2 id="quiz-title" ref={title} tabIndex={-1}>{result ? result.program.name : "Which program fits you?"}</h2>
    <form hidden={Boolean(result)} onSubmit={recommend}>
      <fieldset><legend>How comfortable are you with code?</legend>
        <label><input type="radio" name="experience" value="beginner" required />I’m starting out or learning the basics.</label>
        <label><input type="radio" name="experience" value="technical" required />I can write and debug programs independently.</label>
      </fieldset>
      <fieldset><legend>What would you most like to build?</legend>
        <label><input type="radio" name="goal" value="analytics" required />Dashboards that answer business questions</label>
        <label><input type="radio" name="goal" value="models" required />Models that predict outcomes</label>
        <label><input type="radio" name="goal" value="engineering" required />AI applications that use documents and tools</label>
      </fieldset>
      <button className={s.action} type="submit">Find my program</button>
    </form>
    {result && <div className={s.result}>
      <small>{result.program.duration} · {result.program.audience}</small>
      <p>{result.reason}</p>
      <Link className={s.action} href={result.program.href} onClick={onClose}>View program →</Link>
      <button type="button" className={s.edit} onClick={() => setResult(null)}>Change answers</button>
    </div>}
  </dialog>;
}
