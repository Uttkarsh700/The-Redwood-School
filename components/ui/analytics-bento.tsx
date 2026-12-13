"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { categories, metrics, occupations, projection, wages } from "@/lib/data/career-market-data";
import { compactRange, payRange, tracks, type Track } from "@/lib/data/live-market";
import { HiringActivity, LivePay, useLiveMarket, type Market } from "./hiring-activity";
import css from "./analytics-bento.module.css";

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

function useReducedMotion() {
  const [r, setR] = React.useState(false);
  React.useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches);
    const on = () => setR(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return r;
}

function useSize() {
  const ref = React.useRef(null as HTMLDivElement | null);
  const [size, setSize] = React.useState({ w: 0, h: 0 });
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const w = Math.round(e.contentRect.width), h = Math.round(e.contentRect.height);
      setSize((p) => (p.w === w && p.h === h ? p : { w, h }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
}

function CountUp({ value, prefix = "", duration = 1100 }: { value: number; prefix?: string; duration?: number }) {
  const ref = React.useRef(null as HTMLSpanElement | null);
  const from = React.useRef(0);
  const reduce = useReducedMotion();
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) { el.textContent = prefix + fmt(value); from.current = value; return; }
    const a = from.current, t0 = performance.now();
    let raf = 0;
    const f = (now: number) => {
      const t = Math.min(1, (now - t0) / duration), v = a + (value - a) * ease(t);
      el.textContent = prefix + fmt(v); from.current = v;
      if (t < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [value, prefix, duration, reduce]);
  return <span ref={ref}>{prefix}{fmt(value)}</span>;
}

type Tip = { title: string; rows: { label: string; value: string; color?: string }[] };
type TipApi = { show: (x: number, y: number, t: Tip) => void; hide: () => void };
type TipRef = { current: TipApi | null };

function Tooltip({ mono, api }: { mono: string; api: TipRef }) {
  const [tip, setTip] = React.useState(null as (Tip & { x: number; y: number }) | null);
  const [pos, setPos] = React.useState({ l: 0, t: 0 });
  const box = React.useRef(null as HTMLDivElement | null);
  React.useEffect(() => {
    api.current = { show: (x, y, t) => setTip({ ...t, x, y }), hide: () => setTip(null) };
    return () => { api.current = null; };
  }, [api]);
  React.useLayoutEffect(() => {
    if (!tip || !box.current) return;
    const r = box.current.getBoundingClientRect();
    let l = tip.x + 14, t = tip.y - r.height - 12;
    if (l + r.width > window.innerWidth - 8) l = tip.x - r.width - 14;
    if (t < 8) t = tip.y + 16;
    setPos({ l: Math.max(8, l), t: Math.max(8, t) });
  }, [tip]);
  if (!tip) return null;
  return createPortal(
    <div
      ref={box}
      role="tooltip"
      className={`pointer-events-none fixed z-50 rounded-xl border border-solid border-[#39393e] bg-[#111114] px-2.5 py-2 text-xs text-white shadow-lg backdrop-blur-md transition-opacity duration-150 ${tip ? "opacity-100" : "opacity-0"}`}
      style={{ left: pos.l, top: pos.t, maxWidth: "min(320px, calc(100vw - 16px))" }}
    >
      {tip && (
        <>
          <div className="mb-1 text-muted-foreground">{tip.title}</div>
          {tip.rows.map((r) => (
            <div key={r.label} className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                {r.color && <i className="inline-block size-2 rounded-[2px]" style={{ background: r.color }} />}
                {r.label}
              </span>
              <b className="font-medium" style={{ fontFamily: mono, fontVariantNumeric: "tabular-nums" }}>{r.value}</b>
            </div>
          ))}
        </>
      )}
    </div>, document.body
  );
}
type Rect = { name: string; group: string; v: number; x: number; y: number; w: number; h: number };
function squarify(items: { name: string; group: string; v: number }[], x: number, y: number, w: number, h: number): Rect[] {
  const total = items.reduce((a, b) => a + b.v, 0) || 1, scale = (w * h) / total, out: Rect[] = [];
  let rest = items.map((i) => ({ ...i, a: i.v * scale }));
  const worst = (row: typeof rest, len: number) => {
    const s = row.reduce((a, b) => a + b.a, 0), mx = Math.max(...row.map((r) => r.a)), mn = Math.min(...row.map((r) => r.a));
    return Math.max((len * len * mx) / (s * s), (s * s) / (len * len * mn));
  };
  while (rest.length) {
    const len = Math.min(w, h);
    const row = [rest[0]];
    let i = 1;
    while (i < rest.length && worst([...row, rest[i]], len) <= worst(row, len)) row.push(rest[i++]);
    rest = rest.slice(i);
    const s = row.reduce((a, b) => a + b.a, 0);
    if (w >= h) { const cw = s / h; let cy = y; for (const r of row) { const rh = r.a / cw; out.push({ ...r, x, y: cy, w: cw, h: rh }); cy += rh; } x += cw; w -= cw; }
    else { const rh = s / w; let cx = x; for (const r of row) { const rw = r.a / rh; out.push({ ...r, x: cx, y, w: rw, h: rh }); cx += rw; } y += rh; h -= rh; }
  }
  return out;
}

const TileIcon = () => (
  <svg viewBox="0 0 14 14" className="size-3.5 shrink-0" aria-hidden="true">
    <rect x="1" y="1" width="12" height="12" rx="4" fill="currentColor" opacity=".9" />
    <path d="M7 3.6l1 2.4 2.4 1-2.4 1L7 10.4 6 8 3.6 7 6 6z" fill="var(--tile-bg)" />
  </svg>
);


const mono = "var(--font-geist-mono)";
const money = (value: number) => "$" + fmt(value);
const percent = (value: number) => value.toFixed(1) + "%";

function inspect(tip: TipRef, content: Tip) {
  const focus = (element: Element) => {
    const box = element.getBoundingClientRect();
    tip.current?.show(box.left + box.width / 2, box.top, content);
  };
  return {
    tabIndex: 0,
    "aria-label": [content.title, ...content.rows.map(row => row.label + " " + row.value)].join(", "),
    onPointerMove: (event: React.PointerEvent) => tip.current?.show(event.clientX, event.clientY, content),
    onFocus: (event: React.FocusEvent) => focus(event.currentTarget),
    onPointerDown: (event: React.PointerEvent) => focus(event.currentTarget),
    onBlur: () => tip.current?.hide(),
    onPointerLeave: () => tip.current?.hide(),
    onKeyDown: (event: React.KeyboardEvent) => { if (event.key === "Escape") tip.current?.hide(); },
  };
}

function LineChart({ demand = false, tip }: { demand?: boolean; tip: TipRef }) {
  const id = React.useId();
  const [hover, setHover] = React.useState<number | null>(null);
  const data = occupations[0], operations = occupations[2];
  const years = demand ? [projection.baseline, projection.end] : wages.map(w => w.year);
  const series = demand ? [
    { label: data.short, values: [100, projection.baseIndex + data.growth], colors: ["#22D3EE", "#3C2CFF"] },
    { label: operations.short, values: [100, projection.baseIndex + operations.growth], colors: ["#FFB800", "#FF3DA5"] },
  ] : [{ label: "Median salary", values: wages.map(w => w.value), colors: ["#22D3EE", "#3BF08C"] }];
  const min = demand ? 100 : 100000, max = demand ? 140 : 125000;
  const width = demand ? 370 : 260;
  const x = (i: number) => 38 + i / (years.length - 1) * (width - 56);
  const y = (v: number) => 114 - (v - min) / (max - min) * 88;
  const format = (v: number) => demand ? String(v) : money(v);
  return <div className={css.lineBox}>
    <svg viewBox={`0 0 ${width} 140`} aria-label={demand ? "Projected employment index, 2025 equals 100" : "Annual US data scientist median salary"} role="group">
      <defs>{series.map((line,i) => <linearGradient key={line.label} id={id+i}>
        <stop stopColor={line.colors[0]} /><stop offset="1" stopColor={line.colors[1]} />
      </linearGradient>)}<linearGradient id={id+"wash"} x2="0" y2="1"><stop stopColor="#3bf08c" stopOpacity=".19"/><stop offset="1" stopColor="#3bf08c" stopOpacity=".01"/></linearGradient></defs>
      {(demand ? [100,120,140] : [100000,110000,120000]).map(t => <g key={t}>
        <path d={`M35 ${y(t)}H${width-10}`} stroke="#2b2b30" />
        <text x="30" y={y(t)+3} textAnchor="end">{demand ? t : (t/1000)+"k"}</text>
      </g>)}
      {series.map((line, j) => {
        const path = line.values.map((v,i) => (i ? "L" : "M")+x(i)+" "+y(v)).join(" ");
        return <g key={line.label}>
          {!demand && <path d={path+`V114H${x(0)}Z`} fill={`url(#${id}wash)`} />}
          <path className={css.draw} pathLength="1" d={path} fill="none" stroke={`url(#${id+j})`} strokeWidth="2.6" />
          {line.values.map((v,i) => <circle key={i} cx={x(i)} cy={y(v)} r="3.3" fill={line.colors[1]} />)}
        </g>;
      })}
      {hover !== null && <g pointerEvents="none">
        <line x1={x(hover)} x2={x(hover)} y1="10" y2="116" stroke="#888891" />
        {series.map(s => <circle key={s.label} cx={x(hover)} cy={y(s.values[hover])} r="5" fill={s.colors[1]} stroke="#131315" strokeWidth="2"/>)}
      </g>}
      {years.map((year,i) => <g key={year} onPointerEnter={()=>setHover(i)} onPointerLeave={()=>setHover(null)} onFocus={()=>setHover(i)} onBlur={()=>setHover(null)}><text x={x(i)} y="133" textAnchor="middle">{year}</text>
        <rect role="img" x={i ? (x(i-1)+x(i))/2 : 0} y="0" height="140"
          width={(i===years.length-1 ? width : (x(i)+x(i+1))/2) - (i ? (x(i-1)+x(i))/2 : 0)} fill="transparent"
          {...inspect(tip,{title: String(year)+(demand && i ? " projection" : ""),rows:series.map(s=>({label:s.label,value:format(s.values[i]),color:s.colors[1]}))})}/>
      </g>)}
    </svg>
  </div>;
}

function Opportunities({ tip, market, currency }: { tip: TipRef; market: Market; currency: string }) {
  const [index, setIndex] = React.useState(-1);
  const [filter, setFilter] = React.useState<Track | "">("");
  const live = index < 0;
  const listingCount = market.snapshot?.listings.length ?? 0;
  const paths = tracks.map(track => {
    const jobs = (market.snapshot?.listings ?? []).filter(job => job.track === track.name);
    const share = listingCount ? (100 * jobs.length / listingCount).toFixed(1) + "%" : "—";
    return { ...track, jobs, share, range: payRange(jobs, currency), employers: new Set(jobs.map(j => j.employer)).size };
  });
  const [ref, size] = useSize();
  const metric = metrics[Math.max(0,index)];
  const total = (key: typeof metric.key) => occupations.reduce((sum,o) => sum+o[key],0);
  const items = occupations.map(o=>({name:o.name,group:o.group,v:o[metric.key]})).sort((a,b)=>b.v-a.v);
  const rects = size.w && size.h ? squarify(items,0,0,size.w,size.h) : [];
  const pay = metric.key === "salary";
  return <article className={css.opportunities}>
    <h3>The AI, ML &amp; Data Job Market</h3>
    {!live && <div className={css.legend}>{Object.values(categories).filter(g=>occupations.some(o=>categories[o.group]===g)).map(g=><span key={g.label}><i style={{background:g.color}}/>{g.label}</span>)}</div>}
    <div className={css.metrics}><button type="button" aria-pressed={live} onClick={()=>{setIndex(-1);tip.current?.hide();}}>
      <span>Hiring now</span><strong>{market.snapshot ? fmt(market.snapshot.listings.length) : "—"}</strong><small>Tracked openings</small>
    </button>{metrics.map((m,i)=><button key={m.key} type="button" aria-pressed={i===index} onClick={()=>{setIndex(i);tip.current?.hide();}}>
      <span>{m.label}</span><strong>{m.key === "salary" ? money(Math.max(...occupations.map(o=>o.salary))) : fmt(total(m.key))}</strong><small>{m.note}</small>
    </button>)}</div>
    {live && <div className={css.pathGrid} role="group" aria-label="Engineering career paths">{paths.map(path=>{
      const hover = inspect(tip, { title:path.name, rows:[
        {label:"Tracked openings",value:market.snapshot ? fmt(path.jobs.length) : "Awaiting feed"},
        {label:"Share of tracked openings",value:path.share},
        {label:"Hiring employers",value:market.snapshot ? fmt(path.employers) : "—"},
        {label:currency+" annual base",value:path.range ? compactRange(path.range) : "Undisclosed"},
      ]});
      return <button type="button" key={path.name} {...hover} aria-label={undefined} aria-description={hover["aria-label"]} aria-pressed={filter===path.name}
        className={css.pathTile} style={{gridArea:path.area,background:path.color,color:path.ink,"--tile-bg":path.color} as React.CSSProperties}
        onClick={()=>setFilter(filter===path.name ? "" : path.name)}>
        <span className={css.packLabel}><TileIcon/>{path.short}</span>
        <span className={css.packNumbers}><strong>{market.snapshot ? fmt(path.jobs.length) : "—"}</strong><small>{path.share}</small></span>
      </button>;
    })}</div>}
    <div hidden={live} className={css.tree} ref={ref} role="group" aria-label={metric.label+" for "+occupations.length+" US occupations"}>
      {rects.map(r=>{
        const o=occupations.find(item=>item.name===r.name)!;
        const g=categories[o.group], share=(100*r.v/total(metric.key)).toFixed(1)+"%";
        const compact=r.w<95 || r.h<59;
        return <div key={r.name} role="img" className={css.tile} style={{left:r.x+2,top:r.y+2,width:r.w-4,height:r.h-4,
          background:g.color,color:g.ink,"--tile-bg":g.color} as React.CSSProperties}
          {...inspect(tip,{title:o.name,rows:[{label:metric.label,value:pay ? money(r.v) : fmt(r.v),color:g.color},pay ? {label:"Projected job growth",value:percent(o.growth)} : {label:"Share of shown occupations",value:share}]})}>
          <span className={css.tileLabel}>{!compact && <TileIcon/>}{compact ? o.code : o.short}</span>
          {(pay || (r.h>49 && r.w>48)) && <span className={css.tileValue}>{pay ? (r.w>148 ? money(r.v) : "$"+(r.v/1000).toFixed(1)+"k") : compact ? (r.v/1000).toFixed(1)+"k" : fmt(r.v)}{r.w>205 && !pay && <small>{share}</small>}</span>}
        </div>;
      })}
    </div>
    <HiringActivity market={market} filter={filter} onFilter={setFilter}/>
    {live ? <details className={css.compare}><summary>Compare engineering paths</summary>
      <table><thead><tr><th>Career path</th><th>Open roles</th><th>Annual base · {currency}</th></tr></thead><tbody>
        {paths.map(path=><tr key={path.name}><th scope="row">{path.name}</th><td>{market.snapshot ? path.jobs.length : "—"}</td><td>{path.range ? compactRange(path.range) : "—"}</td></tr>)}
      </tbody></table></details> :
    <details className={css.compare}><summary>Compare all {occupations.length} occupations</summary><table><thead><tr><th>Occupation</th><th>Median salary</th><th>Growth</th></tr></thead>
      <tbody>{occupations.map(o=><tr key={o.code}><th scope="row" title={o.name}>{o.short}</th><td>{money(o.salary)}</td><td>+{percent(o.growth)}</td></tr>)}</tbody></table></details>}
  </article>;
}

function Outlook({tip,market,currency,changeCurrency}:{tip:TipRef;market:Market;currency:string;changeCurrency:(v:string)=>void}) {
  const [salary,setSalary]=React.useState(false);
  const axes = occupations.slice(0, 6);
  const radius=118, cx=166, cy=146, max=salary?160000:40;
  const polar=(i:number,r:number)=>{
    const theta=i*Math.PI/3-Math.PI/2;
    return {x:cx+r*Math.cos(theta),y:cy+r*Math.sin(theta)};
  };
  const [active, setActive] = React.useState<number | null>(null);
  const points = axes.map((o, i) => polar(i, radius * (salary ? o.salary : o.growth) / max));
  // Interpolate between the six measured axes with a closed Catmull–Rom curve.
  const path = points.reduce((d, start, i) => {
    const prior = points[(i + points.length - 1) % points.length];
    const end = points[(i + 1) % points.length];
    const next = points[(i + 2) % points.length];
    return d + ` C${start.x+(end.x-prior.x)/6} ${start.y+(end.y-prior.y)/6} ${end.x-(next.x-start.x)/6} ${end.y-(next.y-start.y)/6} ${end.x} ${end.y}`;
  }, `M${points[0].x} ${points[0].y}`) + " Z";
  const labels=["Data science","Software dev.","Operations","Computing R&D","Statistics","Data architecture"];
  return <article className={css.outlook}>
    <div className={css.headingRow}><h3>Career Growth Outlook</h3><div className={css.switcher}>
      {["Growth","Salary"].map((label,i)=><button type="button" key={label} aria-pressed={salary===Boolean(i)} onClick={()=>setSalary(Boolean(i))}>{label}</button>)}
    </div></div>
    <svg className={css.radar} viewBox="0 0 332 294" role="group" aria-label={salary?"Median annual salary, 0 to 160,000 dollars":"Projected employment growth, 0 to 40 percent"}>
      {[.25,.5,.75,1].map(t=><circle key={t} cx={cx} cy={cy} r={t*radius} fill="none" stroke="#2a2a2e"/>)}
      {axes.map((o,i)=>{
        const p=polar(i,radius),l=polar(i,radius+16);
        return <g key={o.code}><line x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#27272a"/>
          <text x={l.x} y={l.y+3} textAnchor="middle">{labels[i]}</text></g>;
      })}
      <path d={path} style={{d:`path("${path}")`}} className={css.contour}/>
      {axes.map((o,i)=>{
        const p = points[i], left = polar(i - .5, radius + 12), right = polar(i + .5, radius + 12);
        return <g key={o.code} onPointerEnter={()=>setActive(i)} onPointerLeave={()=>setActive(null)}
          onFocus={()=>setActive(i)} onBlur={()=>setActive(null)}>
          {active === i && <line x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#3bf08c" strokeDasharray="2 3"/>}
          <circle cx={p.x} cy={p.y} r={active===i ? 5 : 2.5} fill="#3bf08c"/>
          <path role="img" d={`M${cx} ${cy} L${left.x} ${left.y} A130 130 0 0 1 ${right.x} ${right.y} Z`} fill="transparent"
            {...inspect(tip,{title:o.name,rows:[{label:salary?"Median annual wage":"Projected growth",value:salary?money(o.salary):percent(o.growth)}]})}/>
        </g>;
      })}
      <g aria-hidden="true" pointerEvents="none" transform={`translate(${cx},${cy})`}>
        <circle r="9" fill="#0c0c0e" stroke="#333338"/>
        <path d="m0 -5 4.5 2.5v5L0 5l-4.5-2.5v-5z M0 -5v10 M-4.5 -2.5l9 5 M4.5 -2.5l-9 5" fill="none" stroke="#aaaab4" strokeWidth=".8"/>
      </g>
    </svg>
    <div className={css.scale}>{salary?"Annual wage · $0–$160k · $40k per ring":"Projected growth · 0–40% · 10% per ring"}</div>
    <div className={css.outlookStats}><LivePay market={market} currency={currency} changeCurrency={changeCurrency}/>
      <div><small>US data scientist job growth</small><strong>+{Math.round(occupations[0].growth)}%</strong><span>2025–2035 projection</span></div></div>
    <dl className={css.readings}>{axes.map(o=><div key={o.code}><dt>{o.short}</dt><dd>{salary?money(o.salary):"+"+percent(o.growth)}</dd></div>)}</dl>
  </article>;
}

export function AnalyticsBento() {
  const market = useLiveMarket();
  const [currency, setCurrency] = React.useState("USD");
  const tip=React.useRef<TipApi|null>(null);
  const last=wages[wages.length-1], prior=wages[wages.length-2], data=occupations[0];
  return <section className={css.section} aria-labelledby="market-heading">
    <div className={css.inner}>
      <header className={css.intro}><h2 id="market-heading">The future belongs to those who build it.</h2>
        <p>Explore evolving market demand, discover high-growth careers, and understand the earning potential of the skills shaping tomorrow's workforce.</p></header>
      <div className={css.grid}>
        <article className={css.salary}><div><h3>Data Scientist Median Salary</h3><strong className={css.number}><CountUp prefix="$" value={last.value}/></strong>
          <b className={css.delta}>↑ {percent(100*(last.value/prior.value-1))} YoY</b><p>US median annual wage · May {last.year}</p></div><LineChart tip={tip}/></article>
        <article className={css.demand}><div><h3>Data Science Employment Growth</h3><strong className={css.number}>+<CountUp value={Math.round(data.growth)}/>%</strong>
          <p>Projected US employment growth, 2025–2035</p><small>{fmt(data.openings)} projected annual openings</small>
          <div className={css.legend}><span><i className={css.blue}/>Data science</span><span><i className={css.pink}/>Operations research</span></div></div><LineChart demand tip={tip}/></article>
        <Opportunities tip={tip} market={market} currency={currency}/><Outlook tip={tip} market={market} currency={currency} changeCurrency={setCurrency}/>
      </div>

    </div>
    <Tooltip mono={mono} api={tip}/>
  </section>;
}
