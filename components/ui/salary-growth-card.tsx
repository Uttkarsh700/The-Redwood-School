"use client";

import { useState, type PointerEvent } from "react";
import styles from "./salary-growth-card.module.css";

const pwc = "https://www.pwc.com/gx/en/issues/artificial-intelligence/job-barometer/2026/2026-global-ai-jobs-barometer-full-report.pdf#page=23";
const wtw = "https://www.wtwco.com/en-gb/news/2026/05/us-pulls-further-ahead-on-ai-pay-as-europe-reshuffles-and-emerging-markets-accelerate";

type RecordPoint = { label: string; value: number; display: string };
type Benchmark = {
  title: string; headline: string; suffix: string; context: string;
  source: string; url: string; scale: number;
  summary: [string, string][];
  points: RecordPoint[];
};

const premiumPoints = [
  ["Government & public sector", 16], ["Health industries", 37],
  ["Financial services", 53], ["Professional services", 67],
  ["Manufacturing", 73], ["Energy, utilities & resources", 75],
  ["Technology, media & telecoms", 84], ["Consumer markets", 118],
] as const;

const benchmarks: Record<string, Benchmark> = {
  Premium: {
    title: "Peak AI wage premium", headline: "+118", suffix: "%",
    context: "2025 advertised pay · with vs. without AI skills", source: "PwC", url: pwc, scale: 120,
    summary: [["Sector range", "16–118%"], ["Global avg", "62%"]],
    points: premiumPoints.map(([label, value]) => ({ label, value, display: "+" + value + "%" })),
  },
  Pay: {
    title: "US median ML pay", headline: ">$170", suffix: "k",
    context: "Mid-level ML specialists · median annual total pay, USD", source: "WTW 2026", url: wtw, scale: 180,
    summary: [["UK median", "<$100k"], ["US median", ">$170k"]],
    // WTW publishes rounded medians and thresholds. Preserve those qualifiers in every readout.
    points: [
      { label: "United Kingdom", value: 100, display: "Just under $100,000" },
      { label: "Germany", value: 122, display: "Around $122,000" },
      { label: "United States", value: 170, display: "Over $170,000" },
    ],
  },
  Growth: {
    title: "ML salaries · Mexico", headline: "+19", suffix: "%",
    context: "Year-on-year change in median ML pay", source: "WTW 2026", url: wtw, scale: 30,
    summary: [["10-country avg", "+2% salary"], ["Mexico", "+19% salary"]],
    points: [
      { label: "10-country average · salary", value: 2, display: "+2%" },
      { label: "10-country average · total pay", value: 6, display: "+6%" },
      { label: "Mexico · salary", value: 19, display: "+19%" },
      { label: "Mexico · total pay", value: 29, display: "+29%" },
    ],
  },
};

export default function SalaryGrowthCard() {
  const [mode, setMode] = useState("Premium");
  const [active, setActive] = useState<number | null>(null);
  const view = benchmarks[mode];
  const records = view.points;
  const point = active === null ? null : records[active];
  const position = ((active ?? 0) + 0.5) / records.length * 100;
  const groupWidth = 396 / records.length;

  function inspect(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const index = Math.floor((event.clientX - rect.left) / rect.width * records.length);
    setActive(Math.min(records.length - 1, Math.max(0, index)));
  }

  return (
    <article className={styles.card} aria-labelledby="salary-title">
      <div className={styles.header}>
        <h2 id="salary-title">{view.title}</h2>
        <strong>{view.headline}<small>{view.suffix}</small></strong>
        <div className={styles.periods} role="group" aria-label="Pay benchmark">
          {Object.keys(benchmarks).map((name) => (
            <button key={name} type="button" aria-pressed={name === mode}
              onClick={() => { setMode(name); setActive(null); }}>{name}</button>
          ))}
        </div>
      </div>
      <div className={styles.body}>
        <div className={styles.plot} role="slider" tabIndex={0} aria-label={view.context}
          aria-valuemin={1} aria-valuemax={records.length} aria-valuenow={(active ?? 0) + 1}
          aria-valuetext={`${(point ?? records[0]).label}, ${(point ?? records[0]).display}`}
          onPointerMove={inspect} onPointerDown={inspect} onPointerLeave={() => setActive(null)}
          onFocus={() => setActive(0)} onBlur={() => setActive(null)}
          onKeyDown={(event) => {
            let next = active ?? 0;
            switch (event.key) {
              case "ArrowLeft": case "ArrowDown": next--; break;
              case "ArrowRight": case "ArrowUp": next++; break;
              case "Home": next = 0; break;
              case "End": next = records.length - 1; break;
              case "Escape": setActive(null); return;
              default: return;
            }
            event.preventDefault();
            setActive(Math.max(0, Math.min(records.length - 1, next)));
          }}>
          {point && <span className={styles.tip} style={{ left: position + "%", transform: `translateX(-${position}%)` }}>
            {point.label} <b>{point.display}</b>
          </span>}
          <svg key={mode} viewBox="0 0 396 124" aria-hidden="true">
            {records.map((record, i) => {
              const height = record.value / view.scale * 116;
              const columns = Math.max(2, Math.floor(groupWidth / 9) - 1);
              const rows = Math.max(1, Math.ceil(height / 9));
              const center = (i + .5) * groupWidth;
              return (
                <g key={record.label} className={styles.column}
                  fill={i === active || i === records.length - 1 ? "#444442" : "#aaa9a7"}
                  opacity={active === null || i === active ? 1 : .28}>
                  {Array.from({ length: rows * columns }, (_, dot) =>
                    <circle key={dot} cx={center + (dot % columns - (columns - 1) / 2) * 9}
                      cy={120 - height + Math.floor(dot / columns) * 9} r="2" />
                  )}
                </g>
              );
            })}
          </svg>
        </div>
        <dl>{view.summary.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <footer>{view.context}</footer>
      </div>
    </article>
  );
}
