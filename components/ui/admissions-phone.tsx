"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AsYouType, parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js/max";
import type { CountryOption } from "@/lib/data/admissions";
import type { Errors } from "@/lib/admissions/validation";
import s from "./closing.module.css";

type Props = { countries: CountryOption[]; errors: Errors; residence: string };

export function PhoneField({ countries, errors, residence }: Props) {
  const [selected, setSelected] = useState<CountryCode>();
  const region = countries.find(c => c.code === (selected || residence || "US"))!;
  const [query, setQuery] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const open = query !== null;
  const phone = useRef<HTMLInputElement>(null);
  const filter = query?.trim().toLowerCase() ?? "";
  const matches = countries.filter(c => c.name.toLowerCase().includes(filter) ||
    c.code.toLowerCase() === filter || c.dial.includes(filter));

  useEffect(() => {
    if (open) document.getElementById("phone-option-" + index)?.scrollIntoView({ block: "nearest" });
  }, [index, open]);

  function select(code: CountryCode) {
    setSelected(code);
    setQuery(null);
    phone.current?.focus();
  }

  function navigate(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      setQuery(null);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) setQuery("");
      setIndex(Math.max(0, Math.min(matches.length - 1, index + (event.key === "ArrowDown" ? 1 : -1))));
    } else if (event.key === "Enter" && open) {
      event.preventDefault();
      if (matches[index]) select(matches[index].code);
    }
  }

  function format(field: HTMLInputElement, final = false) {
    const raw = field.value;
    if (!/^[+\d ().-]+$/.test(raw)) return;
    const formatter = new AsYouType(region.code);
    const formatted = formatter.input(raw);
    const parsed = parsePhoneNumberFromString(raw, { defaultCountry: region.code, extract: false });
    if (raw.startsWith("+") && parsed?.country) setSelected(parsed.country);
    if (final && parsed?.isValid()) {
      field.value = parsed.formatNational();
    } else if (field.selectionStart === raw.length && formatted && formatted !== raw) {
      field.value = formatted;
    }
  }

  return <div>
    <div className={s.phone}>
      <div className={s.dial}>
        <label htmlFor="phone-country">Calling code</label>
        <input type="hidden" name="phoneRegion" value={region.code} />
        <input id="phone-country" role="combobox" autoComplete="off"
          aria-autocomplete="list" aria-expanded={open} aria-controls="phone-countries"
          aria-activedescendant={open && matches[index] ? "phone-option-" + index : undefined}
          aria-label={"Country calling code, " + region.name + " " + region.dial}
          title={region.name + " " + region.dial} placeholder="Search"
          value={query ?? (region.flag + " " + region.dial)}
          onKeyDown={navigate} onFocus={() => { setQuery(""); setIndex(countries.indexOf(region)); }}
          onClick={() => { if (!open) setQuery(""); }}
          onBlur={() => setQuery(null)}
          onChange={event => { setIndex(0); setQuery(event.target.value); }} />
        {open && <ul className={s.countryList} id="phone-countries" role="listbox" aria-label="Phone country"
          onMouseDown={event => event.preventDefault()}>
          {matches.map((item, position) => <li id={"phone-option-" + position} role="option" key={item.code}
            aria-selected={index === position} onClick={() => select(item.code)}>
            <span aria-hidden="true">{item.flag}</span> {item.name} <span>{item.dial}</span>
          </li>)}
          {!matches.length && <li role="presentation">No countries found</li>}
        </ul>}
      </div>
      <label>Phone number<input ref={phone} name="phone" type="tel" autoComplete="tel" inputMode="tel"
        required maxLength={40} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "error-phone" : undefined}
        onChange={event => {
          if (!(event.nativeEvent as InputEvent).inputType?.startsWith("delete")) format(event.currentTarget);
        }} onBlur={event => format(event.currentTarget, true)} /></label>
    </div>
    {(errors.phoneRegion || errors.phone) && <small className={s.error} id="error-phone">{errors.phoneRegion || errors.phone}</small>}
  </div>;
}
