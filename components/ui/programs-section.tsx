"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { programs } from "@/lib/data/programs";
import styles from "./programs-section.module.css";

const filters = ["All programs", "For beginners", "For tech professionals"] as const;
type Filter = typeof filters[number];
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2, minimumFractionDigits: 0 });

function CalendarIcon() {
  return <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.45" aria-hidden="true">
    <rect x="2.5" y="4" width="15" height="13" rx="2" /><path d="M6 2v4m8-4v4M3 8h14" strokeLinecap="round" />
  </svg>;
}

export function ProgramsSection() {
  const [filter, setFilter] = useState<Filter>("All programs");
  useEffect(() => {
    function openLinkedProgram() {
      const program = programs.find(item => location.hash === "#program-" + item.id);
      if (!program) return;
      setFilter("All programs");
      requestAnimationFrame(() => document.getElementById("program-" + program.id)?.scrollIntoView());
    }
    openLinkedProgram();
    window.addEventListener("hashchange", openLinkedProgram);
    return () => window.removeEventListener("hashchange", openLinkedProgram);
  }, []);
  return <section id="programs" className={styles.section} aria-labelledby="programs-title">
    <div className={styles.panel}>
      <header className={styles.header}>
        <p className={styles.kicker}>The Redwood School / Programs</p>
        <h2 id="programs-title">Choose your path<br />into Data &amp; AI.</h2>
        <p className={styles.subtitle}>Programs for beginners and tech professionals, built around live instruction, real projects, and career growth.</p>
      </header>
      <div className={styles.filters} role="group" aria-label="Filter programs by audience">
        {filters.map(option => <button type="button" key={option} aria-pressed={filter === option}
          onClick={() => setFilter(option)}>{option}</button>)}
      </div>
      <div className={styles.list}>
        {programs.filter(p => filter === "All programs" || p.audience === filter).map(p => (
          <div key={p.id} id={"program-" + p.id} className={styles.entry}>
            <Link href={p.href} className={styles.row} aria-label={p.name + ", see details"}>
              <span className={styles.index}>{p.id}</span>
              <span className={styles.content}>
                <span className={styles.name}>{p.name}</span>
                <span className={styles.badges}><span data-professional={p.audience === filters[2]}>{p.audience}</span><span><CalendarIcon />{p.duration}</span></span>
                <span className={styles.description}>{p.description}</span>
              </span>
              <span className={styles.action}>
                <strong>{usd.format(p.tuition)}</strong>
                <span className={styles.details}>See details <span aria-hidden="true">→</span></span>
              </span>
              <svg className={styles.chevron} width="18" height="22" viewBox="0 0 18 22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m5 3 8 8-8 8" /></svg>
            </Link>
          </div>
        ))}
      </div>
      <footer className={styles.footer}><span>Live instruction. Project-based learning. Career support.</span><strong>Beginner → Builder → Professional</strong></footer>
    </div>
  </section>;
}
