"use client";

import { useEffect, useState } from "react";
import { compactRange, payRange, tracks, type Listing, type Snapshot, type Track } from "@/lib/data/live-market";
import css from "./analytics-bento.module.css";

export function useLiveMarket() {
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [failed, setFailed] = useState(false);
  const [checked, setChecked] = useState<Date | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    let pending = false;
    async function refresh() {
      if (pending || document.hidden) return;
      pending = true;
      try {
        const response = await fetch("/api/job-activity", { cache: "no-store", signal: controller.signal });
        if (!response.ok) throw new Error("Refresh failed");
        const next: Snapshot = await response.json();
        if (!controller.signal.aborted) {
          setSnapshot(next); setChecked(new Date()); setFailed(false);
        }
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      } finally { pending = false; }
    }
    void refresh();
    const timer = window.setInterval(refresh, 60000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort(); window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return { snapshot, failed, checked };
}
export type Market = ReturnType<typeof useLiveMarket>;

export function LivePay({ market, currency, changeCurrency }: { market: Market; currency: string; changeCurrency: (v: string) => void }) {
  const list = market.snapshot?.listings ?? [];
  const currencies = [...new Set(list.flatMap(job => job.pay.map(b => b.currency)))].sort();
  const range = payRange(list, currency);
  return <div className={css.livePay}><small>Advertised engineering &amp; data pay</small>
    <strong>{range ? compactRange(range) : "—"}</strong>
    <label><select aria-label="Annual pay currency" value={currency} onChange={e=>changeCurrency(e.target.value)}>
      {Array.from(new Set(["USD","CAD","EUR",currency,...currencies])).map(c=><option key={c}>{c}</option>)}
    </select> / year</label>
    <span>{range ? range.count + " openings with disclosed base pay" : market.snapshot ? "No disclosed range in this currency" : market.failed ? "Pay feed unavailable" : "Checking posted ranges…"}</span>
    {range && <span>{market.failed ? "Last successful check" : market.snapshot?.unavailable.length ? "Partial board coverage" : "Updated every minute"}</span>}
  </div>;
}

function EmployerLogo({ employer }: { employer: string }) {
  const [failed, setFailed] = useState(false);
  return <span className={css.employerLogo} aria-hidden="true">
    {failed ? employer.slice(0, 2).toUpperCase() : <img
      src={`/assets/companies/${encodeURIComponent(employer.toLowerCase())}.svg`}
      width="24" height="24" alt="" onError={() => setFailed(true)} />}
  </span>;
}

function JobRow({ job }: { job: Listing }) {
  return <li><a href={job.url} target="_blank" rel="noreferrer">
    <EmployerLogo key={job.employer} employer={job.employer} />
    <span className={css.jobCopy}>{job.title}<small>{job.employer} · {job.location}</small></span></a>
    <time dateTime={job.date}>{job.event} {new Date(job.date).toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"})}</time>
  </li>;
}

export function HiringActivity({ market, filter, onFilter }: { market: Market; filter: Track | ""; onFilter: (v: Track | "") => void }) {
  const { snapshot, failed, checked } = market;
  const [page, setPage] = useState(0);
  const [focused, setFocused] = useState(false);
  const [blurring, setBlurring] = useState(false);
  const list = (snapshot?.listings ?? []).filter(job => !filter || job.track === filter);
  const pages = Math.ceil(list.length / 3);
  const current = page % (pages || 1);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number, swap: number;
    function schedule() {
      window.clearTimeout(timer); window.clearTimeout(swap); setBlurring(false);
      if (focused || motion.matches || document.hidden || pages < 2) return;
      timer = window.setTimeout(() => {
        setBlurring(true);
        swap = window.setTimeout(() => { setPage(p => (p + 1) % pages); setBlurring(false); }, 230);
      }, 6500);
    }
    schedule();
    motion.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer); window.clearTimeout(swap);
      motion.removeEventListener("change", schedule); document.removeEventListener("visibilitychange", schedule);
    };
  }, [page, pages, focused, filter]);
  const status = failed ? (snapshot ? "Refresh delayed" : "Feed unavailable") : checked ? "Checked " + checked.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}) : "Checking listings…";
  return <section className={css.activity} aria-label="Engineering hiring activity"
    onFocus={e=>setFocused(e.target.tagName === "A")} onBlur={()=>setFocused(false)}>
    <div className={css.feedHead}><h4>Hiring activity</h4><span role="status">{status}</span></div>
    <div className={css.feedTools}><label><select aria-label="Filter hiring activity" value={filter} onChange={e=>{onFilter(e.target.value as Track|"");setPage(0);}}>
      <option value="">All career paths</option>{tracks.map(t=><option key={t.name}>{t.name}</option>)}
    </select></label><small>{snapshot ? list.length + " listings · " + snapshot.boards.length + " boards" : "Loading…"}</small></div>
    {snapshot?.unavailable.length ? <p>Refresh delayed for {snapshot.unavailable.join(", ")}.</p> : null}
    {list.length ? <>
      <ul key={filter} className={css.deck} data-blurring={blurring} aria-label="Latest listing updates">
        {list.slice(current*3,current*3+3).map(job=><JobRow key={job.url} job={job}/>)}
      </ul>
      {pages>1 && <div className={css.pager}><span>{current+1} / {pages}</span>
        <button type="button" aria-label="Previous listings" onClick={()=>setPage((current-1+pages)%pages)}>←</button>
        <button type="button" aria-label="Next listings" onClick={()=>setPage((current+1)%pages)}>→</button></div>}
    </> : <p>{failed && !snapshot ? "Unable to load openings. Retrying automatically." : snapshot ? "No current openings for this path on the available boards." : "Loading current openings…"}</p>}
  </section>;
}
