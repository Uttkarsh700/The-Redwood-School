"use client";

import { useState } from "react";
import s from "./our-story.module.css";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const orders = [104, 102, 98, 100, 100];
const baskets = [78, 82, 82, 80, 80];
const refunds = [460, 380, 440, 400, 1600];
const netSales = orders.map((count, i) => count * baskets[i] - refunds[i]);

const overview = {
  label: "Net sales", currency: true, values: netSales, ceiling: 8000,
  finding: "Choose a question to see which part of the sales report can answer it.",
};

const clues = [
  { question: "Did fewer orders come in?", label: "Orders placed", currency: false, values: orders, ceiling: 120,
    finding: "Thursday and Friday each had 100 orders. Order volume held steady." },
  { question: "Did people spend less per order?", label: "Average order value", currency: true, values: baskets, ceiling: 100,
    finding: "The average basket was $80 on both days. Each day brought in $8,000 before refunds." },
  { question: "Did more money go back to customers?", label: "Refunds issued", currency: true, values: refunds, ceiling: 2000,
    finding: "Refunds rose from $400 to $1,600. That extra $1,200 accounts for the entire drop in net sales." },
];

const number = new Intl.NumberFormat("en-US");

export function LearningPhilosophy() {
  const [selected, setSelected] = useState<number | null>(null);
  const [day, setDay] = useState(4);
  const report = selected === null ? overview : clues[selected];
  const format = (value: number) => (report.currency ? "$" : "") + number.format(value);
  const y = (value: number) => 92 - value / report.ceiling * 84;
  const points = report.values.map((value, i) => `${i * 100},${y(value)}`).join(" ");

  return <section className={s.philosophy} aria-labelledby="story-question-title">
    <div className={s.investigation}>
      <p className={s.kicker}>Our learning philosophy</p>
      <h3 id="story-question-title">Find the question worth answering.</h3>
      <p>Net sales fell from $7,600 on Thursday to $6,400 on Friday. What would you check first?</p>
      <div className={s.questions}>
        {clues.map((clue, i) =>
          <button key={clue.label} type="button" aria-pressed={selected === i} aria-controls="story-evidence"
            onClick={() => { setSelected(selected === i ? null : i); setDay(4); }}>
            <span>{clue.question}</span><span aria-hidden="true">{selected === i ? "↙" : "↗"}</span>
          </button>)}
      </div>
    </div>
    <figure className={s.report} id="story-evidence" aria-label="Sales investigation using a practice dataset">
      <div className={s.reportHead}>
        <p className={s.kicker}>Sales notebook</p>
        <span>Practice dataset</span>
      </div>
      <div className={s.reportValue}>
        <p>{report.label}</p>
        <strong>{format(report.values[day])}</strong><span>{days[day]}</span>
      </div>
      <div className={s.chart}>
        <svg viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 8H400 M0 50H400 M0 92H400" fill="none" stroke="currentColor" strokeOpacity=".2" strokeDasharray="2 5" />
          <polygon points={`0,92 ${points} 400,92`} fill="currentColor" opacity=".09" />
          <polyline key={report.label} className={s.line} points={points} pathLength="1" fill="none" stroke="currentColor"
            strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {days.map((label, i) =>
          <button key={label} type="button" className={s.day} style={{ left: (i * 25) + "%" }}
            aria-label={`${label}, ${report.label}, ${format(report.values[i])}`} aria-pressed={day === i}
            onPointerEnter={event => { if (event.pointerType === "mouse") setDay(i); }}
            onClick={() => setDay(i)} onFocus={() => setDay(i)}>
            <i aria-hidden="true" style={{ top: y(report.values[i]) + "%" }} /><span>{label}</span>
          </button>)}
      </div>
      <figcaption aria-live="polite">{report.finding}</figcaption>
    </figure>
  </section>;
}
