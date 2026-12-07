"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { consentText, paymentPreferences, programChoices, type CountryOption } from "@/lib/data/admissions";
import s from "./closing.module.css";

export function AdmissionsForm({ countries, initialProgram = "", offerGuide = false }: { countries: CountryOption[]; initialProgram?: string; offerGuide?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "received">("idle");
  const [error, setError] = useState("");
  const [booking, setBooking] = useState<string | null>(null);
  const busy = useRef(false);
  const confirmation = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    // The project carousel reserves its scroll distance during hydration, above these anchors.
    const id = window.location.hash.slice(1);
    if (!["admissions", "resources", "faq"].includes(id)) return;
    const frame = requestAnimationFrame(() => {
      if (window.location.hash === "#" + id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => { if (status === "received") confirmation.current?.focus(); }, [status]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    busy.current = true;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/admissions", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, consent: fields.consent === "on", requestGuide: fields.requestGuide === "on" }) });
      const result = await res.json();
      if (!res.ok || !result.received) {
        const field = typeof result.field === "string" ? form.elements.namedItem(result.field) : null;
        if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) {
          field.setCustomValidity(result.error);
          field.reportValidity();
          field.setCustomValidity("");
        }
        throw new Error(result.error || "We couldn’t save your inquiry. Please try again.");
      }
      setBooking(result.bookingUrl);
      setStatus("received");
    } catch (failure) {
      setError(failure instanceof Error && !(failure instanceof TypeError || failure instanceof SyntaxError)
        ? failure.message : "We couldn’t reach admissions. Check your connection and try again.");
      setStatus("idle");
    } finally { busy.current = false; }
  }
  if (status === "received") return <div className={s.confirmation}>
    <span className={s.checkmark} aria-hidden="true">✓</span>
    <h3 ref={confirmation} tabIndex={-1}>Thank you for getting in touch.</h3>
    <p>We’ve received your details. Our admissions team will contact you to discuss your goals and the program.</p>
    {booking && <a className={s.primary} href={booking}>Choose an appointment ↗</a>}
  </div>;
  return <form className={s.form} onSubmit={submit} aria-labelledby="admissions-form-title" aria-busy={status === "sending"}>
    <header className={s.formHead}>
      <h3 id="admissions-form-title">Let’s get to know you.</h3>
      <p>Leave your details so an advisor can follow up.</p>
    </header>
    <div className={s.nameRow}>
      <label>First name<input name="firstName" autoComplete="given-name" required maxLength={100} /></label>
      <label>Last name<input name="lastName" autoComplete="family-name" required maxLength={100} /></label>
    </div>
    <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
    <div><label htmlFor="admission-phone">Phone number <small>(optional)</small></label>
      <div className={s.phone}><select aria-label="Phone country code" name="phoneRegion" defaultValue="US">
        {countries.map(item => <option key={item.code} value={item.code}>{item.code} {item.dial}</option>)}</select>
        <input id="admission-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} /></div></div>
    <label>Country of residence<select name="country" defaultValue="" autoComplete="country" required>
      <option disabled value="">Choose country</option>{countries.map(item => <option key={item.code} value={item.code}>{item.name}</option>)}</select></label>
    <label>Program of interest<select name="program" defaultValue={initialProgram} required>
      <option disabled value="">Choose program</option>{programChoices.map(name => <option key={name}>{name}</option>)}</select></label>
    {initialProgram && <label>Payment topic <small>(optional)</small><select id="payment-preference" name="paymentPreference" defaultValue="">
      <option value="">No preference</option>{Object.entries(paymentPreferences).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>}
    {offerGuide && <label className={s.consent}><input id="request-program-guide" type="checkbox" name="requestGuide" /><span>I’d like a program guide for my selected program.</span></label>}
    <label className={s.consent}><input type="checkbox" name="consent" required /><span>{consentText}</span></label>
    {error && <p role="alert" className={s.error}>{error}</p>}
    <button type="submit" className={s.primary} disabled={status === "sending"}>{status === "sending" ? "Sending inquiry…" : <>Request a call <span aria-hidden="true">↗</span></>}</button>
    <p className={s.privacy}>Learn how we use your details in our <Link href="/policies#privacy-policy">Privacy Policy</Link>.</p>
  </form>;
}
