"use client";

import { useEffect, useRef, useState } from "react";
import { DynamicFrameLayout } from "./dynamic-frame-layout";
import s from "./redwood-experience.module.css";

const base = "/assets/experience/";
const lessons = [
  { tool: "python", file: "analysis.py", code: "orders.groupby('region').sales.sum()", question: "Which region led sales?", choices: ["North · $24k", "West · $38k", "East · $31k"], answer: 1 },
  { tool: "postgresql", file: "cohorts.sql", code: "SELECT COUNT(DISTINCT user_id)", question: "What does DISTINCT count here?", choices: ["Each user once", "Every visit", "Only new users"], answer: 0 },
  { tool: "docker", file: "Dockerfile", code: "FROM python:3.12-slim", question: "What does FROM define?", choices: ["A network port", "A build tag", "The base image"], answer: 2 },
];
const careers = [
  ["Data analyst", "Sales dashboard", "sales-insights"],
  ["Applied AI engineer", "Document assistant", "document-search"],
  ["Data scientist", "Forecast model", "demand-forecast"],
];
const stack = [
  ["python", "Python"], ["postgresql", "PostgreSQL"], ["docker", "Docker"], ["nginx", "NGINX"],
  ["github", "GitHub"], ["gitlab", "GitLab"], ["aws", "AWS"],
];
const workflows = [
  ["github", "Review a pull request"], ["docker", "Build a container"], ["gitlab", "Test the pipeline"], ["nginx", "Serve the application"],
];
const prompts = ["How do I test my forecast?", "Why did my join double the rows?", "How do I share this model?"];
const meetings = [
  ["Mon", "16:00", "Group office hours", "pair-programming.jpg"],
  ["Wed", "10:30", "One-on-one code review", "code-review.jpg"],
  ["Fri", "14:00", "Mock interview", "pair-programming.jpg"],
];
const benefits = [
  ["Learn with the tools teams use.", "Work through the same build, review, and deploy cycle you’ll encounter on a technical team."],
  ["Walk into interviews prepared.", "Practice explaining your decisions in a mock interview with an instructor."],
  ["Leave with work you can show.", "Connect a live project, a GitHub repository, and a case study in your portfolio."],
];

function Logo({ name }: { name: string }) {
  return <img className={s.logo} src={base + "logos/" + name + ".svg"} width="22" height="22" loading="lazy" alt="" />;
}

function PracticeResult({ tool, reveal }: { tool: string; reveal: boolean }) {
  if (tool === "python") {
    return <div className={s.bars} aria-label="Regional sales in thousands of dollars">
      {[["North", 24], ["West", 38], ["East", 31]].map(([region, sales]) =>
        <div key={region}><span>{region}</span><i><em style={{width: (Number(sales) / 40 * 100) + "%"}} data-highlight={region === "West" && reveal} /></i><b>${sales}k</b></div>)}
    </div>;
  }
  if (tool === "postgresql") {
    return <div className={s.distinct}><div><i>u01</i><i>u02</i><i>u01</i></div><span>↓</span><strong>2 unique users</strong></div>;
  }
  return <div className={s.layers}><span>Application code</span><span>Dependencies</span><b>python:3.12-slim</b></div>;
}

const buildSteps = ["Build image", "Run tests", "Serve app"];

function AssistantComposer({ prompt, running }: { prompt: string; running: boolean }) {
  const [length, setLength] = useState(0);
  useEffect(() => {
    if (!running) return;
    const start = performance.now();
    const timer = window.setInterval(() => {
      const count = Math.max(0, Math.floor((performance.now() - start - 220) / 55));
      setLength(Math.min(count, prompt.length));
      if (count >= prompt.length) window.clearInterval(timer);
    }, 50);
    return () => window.clearInterval(timer);
  }, [prompt, running]);
  return <div className={s.composer} role="img" aria-label={"Redwood Learning Assistant prompt: " + prompt}>
    <span className={s.prompt} aria-hidden="true">{running ? prompt.slice(0, length) : prompt}<i /></span>
    <span className={s.composerActions} aria-hidden="true"><span>＋</span><b>
      <svg viewBox="0 0 18 16" width="16" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M2 7v2m3-5v8m4-11v14m4-11v8m3-5v2"/></svg>Talk
    </b></span>
  </div>;
}
const reviews = [
  ["Review the join", "orders.merge(users)", "Name the key shared by both tables."],
  ["Revise the query", "on='user_id'", "Join orders to the user ID explicitly."],
  ["Check the result", "rows == orders.shape[0]", "One output row for each order."],
];

function SidePreview({ type, tick }: { type: "build" | "review"; tick: number }) {
  const [offset, setOffset] = useState(0);
  const build = type === "build";
  const phase = (Math.floor(tick / 2) + offset) % 3;
  return <article className={build ? s.buildPreview : s.reviewPreview}>
    <div className={s.previewHeading}><h3>{build ? "Deployment preview" : "Project review"}</h3>
      <button type="button" onClick={() => setOffset(n => (n + 1) % 3)} aria-label={build ? "Next deployment step" : "Next review step"}>→</button></div>
    {build ? <><div className={s.pipeline} aria-hidden="true">{["docker","gitlab","nginx"].map((id,i) =>
      <span key={id} data-active={phase === i}><Logo name={id} /></span>)}</div>
      <p><small>0{phase+1} / 03</small>{buildSteps[phase]}</p></>
      : <><strong>{reviews[phase][0]}</strong><code>{reviews[phase][1]}</code><p>{reviews[phase][2]}</p></>}
  </article>;
}

export function RedwoodExperience() {
  const grid = useRef<HTMLDivElement>(null);
  const [running, setRunning] = useState(false);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const element = grid.current;
    if (!element) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => setRunning(visible && !document.hidden && !motion.matches);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(element);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); motion.removeEventListener("change", sync); document.removeEventListener("visibilitychange", sync); };
  }, []);
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setTick(t => t + 1), 2000);
    return () => window.clearInterval(timer);
  }, [running]);

  const career = careers[Math.floor((tick + 1) / 4) % careers.length];
  const workflow = workflows[Math.floor(tick / 2) % workflows.length];
  const prompt = prompts[Math.floor(tick / 2) % prompts.length];
  const meeting = Math.floor(tick / 3) % meetings.length;
  return <section id="experience" className={s.section} aria-labelledby="experience-title"><div className={s.inner}>
    <header className={s.intro}><p>The Redwood Experience</p><h2 id="experience-title">Learn, study, build, connect.<br />All in one place.</h2></header>
    <div ref={grid} className={s.grid} data-running={running}>
      <div className={s.column}>
        <article className={s.practice}><h3>Hands-on practice in every lesson.</h3>
          <div className={s.lessonWindow}><div className={s.lessonTrack}>{[...lessons, lessons[0]].map((lesson, i) =>
          <div key={i} className={s.lessonSlide} aria-hidden={i === lessons.length || undefined}><div className={s.exercise}>
            <div className={s.file}><Logo name={lesson.tool} />{lesson.file}</div>
            <code>{lesson.code}</code>
            <strong>{lesson.question}</strong>
            <PracticeResult tool={lesson.tool} reveal />
            {lesson.tool !== "python" && <p className={s.solution}>{lesson.choices[lesson.answer]}</p>}
          </div></div>)}</div></div>
        </article>
        <article id="career-support" className={s.career}><h3>Your portfolio, profile, and next application.</h3>
          <div className={s.stackCards}>
            <div className={s.paper}><Logo name="github" /><span><b>{career[2]}</b><small>Project portfolio</small></span></div>
            <div className={s.paper}><Logo name="linkedin" /><span><b>{career[0]}</b><small>LinkedIn optimization · Featured case study</small></span></div>
            <div className={s.paper}><svg width="22" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 2h9l5 5v15H5z M14 2v6h5 M8 12h8m-8 4h6" /></svg><span><b>Application brief</b><small>{career[1]} · Project highlights</small></span></div>
          </div>
        </article>
      </div>
      <div className={s.column}>
        <DynamicFrameLayout scene={tick} running={running} />
        <article className={s.assistant}><h3>A second pair of eyes on your code.</h3>
          <div className={s.assistantDemo}><span className={s.assistantName}><svg viewBox="0 0 55 68" width="15" height="17" aria-hidden="true"><path d="M19 12 H48 V33 H35 V45 H21 V57 H7 V37 H27 Q31 37 31 28 V23 H19 Z" fill="#e64240"/></svg>Redwood Learning Assistant</span>
            <AssistantComposer key={prompt} prompt={prompt} running={running} /></div>
        </article>
      </div>
      <div className={s.column}>
        <article className={s.tools}><h3>Real tools, from notebook to deployment.</h3>
          <ul className={s.logos}>{stack.map(([id,name]) => <li key={id} data-brand={id}><Logo name={id} /><span>{name}</span></li>)}</ul>
          <div className={s.workflow}><Logo name={workflow[0]} /><span>{workflow[1]}</span><i aria-hidden="true">✓</i></div>
        </article>
        <article className={s.mentors}><h3>Office hours, one-on-ones, and interview practice.</h3>
          <div className={s.meetings} aria-label="Example weekly schedule">{meetings.map(([day,time,label,image],i) =>
            <div key={day} data-active={i === meeting}><img src={base + image} loading="lazy" alt="" /><span><small>{day} · {time}</small><b>{label}</b></span></div>)}</div>
        </article>
      </div>
      <SidePreview type="build" tick={tick} />
      <SidePreview type="review" tick={tick} />
    </div>
    <footer className={s.footer}><h3>Beyond the classroom.</h3><div>{benefits.map(([title,copy],i) => <section key={title}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d={["M8 7 3 12l5 5m8-10 5 5-5 5m-3-13-2 16","M4 5h16v11H9l-5 4zM8 9h8m-8 3h5","m3 8 9-5 9 5-9 5zm0 4 9 5 9-5M3 16l9 5 9-5"][i]} /></svg>
      <h4>{title}</h4><p>{copy}</p></section>)}</div></footer>
  </div></section>;
}
