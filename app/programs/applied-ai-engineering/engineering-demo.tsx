"use client";

import { useEffect, useState } from "react";
import s from "./engineering.module.css";

const policy = {
  name: "Remote access · §2.1",
  passage: "VPN access is limited to company-managed devices enrolled with IT.",
};

const requests = [
  {
    subject: "Personal laptop",
    question: "Can I use the VPN from my personal laptop?",
    status: "Answered",
    answer: "Use a company-managed laptop enrolled with IT. A personal laptop doesn’t meet the device requirement.",
    disclosure: "Read the cited passage",
    reference: policy.name,
    note: policy.passage,
  },
  {
    subject: "Loan device",
    question: "Can IT lend me a laptop while mine is being repaired?",
    status: "Needs review",
    answer: "The handbook covers device requirements, but says nothing about loan equipment. This request goes to IT support.",
    disclosure: "Inspect the handoff",
    reference: "Assigned to IT · Device support",
    note: "Confirm loaner availability and the collection process before replying. No equipment has been reserved.",
  },
];

const stages = [
  { label: "Check access", service: "FastAPI", title: "Search as the employee", detail: "Pass the employee’s handbook permissions to the search service before reading any documents.", field: "Collection", value: "Employee handbook" },
  { label: "Find a passage", service: "pgvector", title: "Retrieve the device policy", detail: policy.passage, field: "Passage", value: policy.name },
  { label: "Draft a reply", service: "Language model", title: "Write from the source", detail: "The model receives the question and the permitted passage. Its draft includes the section it used.", field: "Output", value: "Answer + source reference" },
  { label: "Check citation", service: "Validator", title: "Return a traceable answer", detail: "Resolve the citation against the retrieved passage. A missing reference sends the draft to review.", field: "Citation matched", value: policy.name },
];

export function RequestTrace() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const selected = stages[step];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (step === stages.length - 1) setPlaying(false);
      else setStep(step + 1);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [playing, step]);

  function selectStep(index: number) {
    setPlaying(false);
    setStep(index);
  }

  return (
    <figure className={s.trace}>
      <figcaption className={s.windowBar}><strong>Request inspector</strong><code>/support/answer</code></figcaption>
      <div className={s.traceBody}>
        <p className={s.requestQuestion}>{requests[0].question}</p>
        <div className={s.traceColumns}>
          <ol className={s.stageList} aria-label="Request stages">
            {stages.map((stage, index) => (
              <li key={stage.service} data-reached={index <= step}>
                <button type="button" aria-pressed={index === step} aria-controls="stage-detail" onClick={() => selectStep(index)}>
                  <span className={s.pin} aria-hidden="true" />
                  <span>{stage.label}<small>{stage.service}</small></span>
                </button>
              </li>
            ))}
          </ol>
          <div id="stage-detail" className={s.stageDetail} aria-live={playing ? "off" : "polite"}>
            <div key={step} className={s.reveal}>
              <span className={s.field}>{selected.service}</span>
              <strong>{selected.title}</strong>
              <p>{selected.detail}</p>
              <small>{selected.field}</small><code>{selected.value}</code>
            </div>
          </div>
        </div>
      </div>
      <div className={s.traceBar}>
        <span>Step {step + 1} of {stages.length}</span>
        <button type="button" onClick={() => {
          if (playing) setPlaying(false);
          else { setStep(0); setPlaying(true); }
        }}>{playing ? "Stop trace" : "Run trace"} <span aria-hidden="true">{playing ? "■" : "▶"}</span></button>
      </div>
    </figure>
  );
}

export function SupportDesk() {
  const [active, setActive] = useState(0);
  const request = requests[active];

  return (
    <figure className={s.desk}>
      <figcaption className={s.windowBar}><strong>Support desk</strong><span>Project preview</span></figcaption>
      <div className={s.inbox} role="group" aria-label="Choose a support request">
        {requests.map((item, index) => (
          <button type="button" key={item.subject} aria-pressed={index === active}
            aria-controls="support-reply" onClick={() => setActive(index)}>{item.subject}</button>
        ))}
      </div>
      <div id="support-reply" className={s.reply} aria-live="polite">
        <div key={request.subject} className={s.reveal}>
          <small className={s.state} data-review={active === 1}>{request.status}</small>
          <strong>{request.question}</strong>
          <p>{request.answer}</p>
          <details className={s.source}><summary>{request.disclosure}</summary>
            <div><b>{request.reference}</b><p>{request.note}</p></div>
          </details>
        </div>
      </div>
    </figure>
  );
}
