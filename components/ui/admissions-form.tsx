"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { type CountryOption, contactPermission, fieldLabels, marketingText, options, paymentPreferences } from "@/lib/data/admissions";
import { steps, uuidPattern, validate, type Errors } from "@/lib/admissions/validation";
import { submissionAttribution } from "../admissions-attribution";
import { AdmissionsChallenge } from "./admissions-challenge";
import { PhoneField } from "./admissions-phone";
import s from "./closing.module.css";

const titles = ["Let’s get to know you.", "Your professional background", "Your goals and availability"];
const stepNames = ["Personal information", "Professional information", "Learning goals and availability"];
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const fallbackError = "We couldn’t confirm your request. Please try again.";

// Only an opaque key survives a reload during an uncertain submission.
function pendingKey(action: "get" | "clear") {
  const key = "redwood.request:" + location.pathname;
  const fresh = crypto.randomUUID();
  try {
    if (action === "clear") {
      sessionStorage.removeItem(key);
      return "";
    }
    const previous = sessionStorage.getItem(key);
    if (previous && uuidPattern.test(previous)) return previous;
    sessionStorage.setItem(key, fresh);
  } catch { /* The in-memory key still covers retries within this page. */ }
  return fresh;
}

type Props = { countries: CountryOption[]; initialProgram?: string; offerGuide?: boolean };

export function AdmissionsForm({ countries, initialProgram = "", offerGuide = false }: Props) {
  const [step, setStep] = useState(0);
  const [sending, setSending] = useState(false);
  const [received, setReceived] = useState("");
  const [booking, setBooking] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [residence, setResidence] = useState("");
  const [zone, setZone] = useState("");
  const [zones, setZones] = useState<string[]>([]);
  const [challenge, setChallenge] = useState(0);
  const busy = useRef(false);
  const requestId = useRef("");
  const heading = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const final = step === steps.length - 1;
  const programValue = Object.keys(options.program).find(key => options.program[key] === initialProgram) ?? "";

  useEffect(() => {
    const detected = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    setZones([...new Set([detected, "UTC", ...(Intl.supportedValuesOf?.("timeZone") ?? [])])]);
    setZone(detected);
    // The carousel reserves scroll space during hydration above these anchors.
    const id = window.location.hash.slice(1);
    if (!["admissions", "resources", "faq"].includes(id)) return;
    const frame = requestAnimationFrame(() => {
      if (window.location.hash === "#" + id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function showStep(next: number, issues: Errors = {}) {
    setStep(next);
    setErrors(issues);
    setError("");
    requestAnimationFrame(() => {
      const field = form.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      (field ?? heading.current)?.focus();
    });
  }

  function resetKey() {
    requestId.current = "";
    pendingKey("clear");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const values = new FormData(event.currentTarget);
    const fields = {
      ...Object.fromEntries(values), consent: values.has("consent"),
      marketing: values.has("marketing"), requestGuide: values.has("requestGuide"),
    };
    const { errors: issues, data } = validate(fields);
    for (let n = 0; n <= step; n++) {
      const current = Object.fromEntries(steps[n].filter(k => issues[k]).map(k => [k, issues[k]]));
      if (Object.keys(current).length) return showStep(n, current);
    }
    if (!final) return showStep(step + 1);
    if (siteKey && !values.get("turnstileToken")) {
      setError("Complete the security check and try again.");
      setChallenge(count => count + 1);
      return;
    }
    busy.current = true;
    setSending(true);
    setErrors({});
    setError("");
    try {
      requestId.current ||= pendingKey("get");
      const res = await fetch("/api/admissions", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, submissionId: requestId.current, attribution: submissionAttribution() }),
        signal: AbortSignal.timeout(30000),
      });
      const result = await res.json();
      if (!res.ok || result.received !== true) {
        if (res.status === 409) resetKey();
        const message = res.status < 500 && typeof result.error === "string" ? result.error : fallbackError;
        const index = steps.findIndex(names => names.some(name => name === result.field));
        if (index >= 0) showStep(index, { [result.field]: message });
        else setError(message);
        return;
      }
      resetKey();
      setBooking(result.bookingUrl);
      setReceived(data.first_name);
      requestAnimationFrame(() => heading.current?.focus());
    } catch {
      setError(fallbackError);
    } finally {
      busy.current = false;
      setSending(false);
      setChallenge(count => count + 1);
    }
  }

  function invalid(key: string) {
    return { "aria-invalid": !!errors[key], "aria-describedby": errors[key] ? "error-" + key : undefined };
  }
  function issue(key: string) {
    return errors[key] && <small className={s.error} id={"error-" + key}>{errors[key]}</small>;
  }
  function choice(key: keyof typeof options) {
    return <label>{fieldLabels[key]}
      <select name={key} required defaultValue={key === "program" ? programValue : ""} {...invalid(key)}>
        <option disabled value="">Select an option</option>
        {Object.entries(options[key]).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>{issue(key)}
    </label>;
  }

  if (received) return <div className={s.confirmation} role="status">
    <span className={s.checkmark} aria-hidden="true">✓</span>
    <h3 ref={heading} tabIndex={-1}>Thank you, {received}!</h3>
    <p>Your consultation request has been received. Our admissions team will contact you to discuss your goals and arrange a convenient time to speak.</p>
    {booking && <a className={s.primary} href={booking}>Choose an appointment ↗</a>}
    <button type="button" className={s.primary} onClick={() => {
      setReceived(""); setResidence(""); setZone(zones[0] || "UTC"); showStep(0);
    }}>Done</button>
  </div>;

  return <form ref={form} noValidate method="post" className={s.form} onSubmit={submit}
    aria-labelledby="admissions-form-title" aria-busy={sending}
    onChange={event => {
      const field = event.target.getAttribute("name") ?? "";
      if (errors[field]) setErrors(previous => ({ ...previous, [field]: "" }));
    }}>
    <header className={s.formHead}>
      <div className={s.progress} aria-live="polite">Step {step + 1} of 3 · {stepNames[step]}</div>
      <div className={s.track} aria-hidden="true">{steps.map((_, i) => <span key={i} data-active={i <= step} />)}</div>
      <h3 id="admissions-form-title" ref={heading} tabIndex={-1}>{titles[step]}</h3>
    </header>
    <div hidden aria-hidden="true"><input name="website" autoComplete="off" tabIndex={-1} /></div>
    <fieldset className={s.fields} hidden={step !== 0} disabled={sending} aria-label={stepNames[0]}>
      <div className={s.nameRow}>
        <label>First name<input name="firstName" autoComplete="given-name" required maxLength={100} {...invalid("firstName")} />{issue("firstName")}</label>
        <label>Last name<input name="lastName" autoComplete="family-name" required maxLength={100} {...invalid("lastName")} />{issue("lastName")}</label>
      </div>
      <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} {...invalid("email")} />{issue("email")}</label>
      <label>Country of residence<select name="country" autoComplete="country" value={residence} required
        onChange={event => setResidence(event.target.value)} {...invalid("country")}>
        <option disabled value="">Choose country</option>
        {countries.map(item => <option key={item.code} value={item.code}>{item.flag} {item.name}</option>)}
      </select>{issue("country")}</label>
      <PhoneField countries={countries} errors={errors} residence={residence} />
    </fieldset>
    <fieldset className={s.fields} hidden={step !== 1} disabled={sending} aria-label={stepNames[1]}>
      {choice("employment")}{choice("background")}{choice("experience")}{choice("program")}
      {initialProgram && <label>Payment topic <small>(optional)</small>
        <select id="payment-preference" name="paymentPreference" defaultValue="" {...invalid("paymentPreference")}>
          <option value="">No preference</option>
          {Object.entries(paymentPreferences).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>{issue("paymentPreference")}</label>}
      {offerGuide && <label className={s.consent}><input id="request-program-guide" type="checkbox" name="requestGuide" />
        <span>I’d like a program guide for my selected program.</span></label>}
    </fieldset>
    <fieldset className={s.fields} hidden={!final} disabled={sending} aria-label={stepNames[2]}>
      {choice("objective")}{choice("timeline")}{choice("contactTime")}
      <label>Time zone<select name="timezone" required value={zone} onChange={event => setZone(event.target.value)} {...invalid("timezone")}>
        {zones.map(item => <option key={item} value={item}>{item.replaceAll("_", " ")}</option>)}
      </select>{issue("timezone")}</label>
      <div><label className={s.consent}><input type="checkbox" name="consent" required {...invalid("consent")} />
        <span>{contactPermission} <Link
          href="/policies#privacy-policy" target="_blank" rel="noopener">Privacy Policy</Link>.</span>
      </label>{issue("consent")}</div>
      <label className={s.consent}><input type="checkbox" name="marketing" /><span>{marketingText}</span></label>
      {final && siteKey && <AdmissionsChallenge key={challenge} siteKey={siteKey} />}
    </fieldset>
    {error && <p role="alert" className={s.error}>{error}</p>}
    <div className={s.formActions}>
      {step > 0 && <button type="button" className={s.back} disabled={sending} onClick={() => showStep(step - 1)}>Back</button>}
      <button type="submit" className={s.primary} disabled={sending}>
        {sending ? "Sending…" : !final ? "Continue →" : error ? "Try again" : "Request a call ↗"}
      </button>
    </div>
  </form>;
}
