"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";
import s from "./global-network.module.css";

const companies = ["Google","Microsoft","Amazon","Meta","Deloitte","Accenture","IBM","Adobe","Salesforce","Oracle","NVIDIA","Intel"];
const wordmarks = new Set(["IBM", "Intel", "Salesforce"]);

export function Case() {
  const [viewport, api] = useEmblaCarousel({align:"start", loop:true});
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!api || paused) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const element = api.rootNode();
    let visible = false;
    let timer: number | undefined;
    const schedule = () => {
      window.clearInterval(timer);
      if (visible && !reduced.matches && !document.hidden) {
        timer = window.setInterval(() => api.scrollNext(), 2600);
      }
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); });
    observer.observe(element);
    document.addEventListener("visibilitychange", schedule);
    reduced.addEventListener("change", schedule);
    return () => { window.clearInterval(timer); observer.disconnect(); document.removeEventListener("visibilitychange", schedule); reduced.removeEventListener("change", schedule); };
  }, [api,paused]);
  return <div className={s.companyBand}>
    <header className={s.bandHeader}><h2>Chosen by professionals from the world’s leading companies.</h2></header>
    <div ref={viewport} className={s.viewport} tabIndex={0} role="region" aria-label="Companies where Redwood learners work"
      onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      onKeyDown={e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); if (e.key === "ArrowRight") api?.scrollNext(); else api?.scrollPrev(); } }}>
      <ul className={s.logos}>{companies.map(name => <li key={name}><div className={s.logoTile}>
        {name === "Deloitte" ? <strong className={s.deloitte}>Deloitte<span>.</span></strong> :
          wordmarks.has(name) ? <img loading="lazy" decoding="async" className={s.wordmark} src={"/assets/companies/"+name.toLowerCase()+".svg"} alt={name}/> :
          <><img loading="lazy" decoding="async" src={"/assets/companies/"+name.toLowerCase()+".svg"} alt=""/><strong>{name}</strong></>}
      </div></li>)}</ul>
    </div>
  </div>;
}
