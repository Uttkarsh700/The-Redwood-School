import { parsePhoneNumberFromString } from "libphonenumber-js/max";
import { countries, fieldLabels, options, paymentPreferences } from "../data/admissions";

export const steps = [
  ["firstName", "lastName", "email", "country", "phoneRegion", "phone"],
  ["employment", "background", "experience", "program", "paymentPreference", "requestGuide"],
  ["objective", "timeline", "contactTime", "timezone", "consent", "marketing"],
] as const;
export const inputNames = new Set<string>([
  ...steps.flat(), "website", "submissionId", "attribution", "turnstileToken",
]);
export const uuidPattern = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
export type Answers = Record<string, unknown>;
export type Errors = Record<string, string>;

export function validTimezone(zone: string) {
  if (!/^[A-Za-z][A-Za-z0-9_+/-]{0,79}$/.test(zone)) return false;
  try {
    new Intl.DateTimeFormat("en", { timeZone: zone });
    return true;
  } catch { return false; }
}

export function validate(fields: Answers) {
  const errors: Errors = {};
  const value = (key: string) => {
    const raw = fields[key];
    return typeof raw === "string" ? raw.trim().normalize("NFC") : "";
  };
  function name(key: string) {
    const text = value(key);
    if (text.length > 100 || !/\p{L}/u.test(text) || /[\p{Cc}<>]/u.test(text)) {
      errors[key] = "Enter a name of up to 100 characters.";
    }
    return text;
  }
  const firstName = name("firstName");
  const lastName = name("lastName");
  const email = value("email").toLowerCase();
  const [local, domain] = email.split("@");
  if (email.length > 254 || local.length > 64 || local.startsWith(".") || local.endsWith(".") ||
      email.includes("..") || !/^[^\s@<>(),;:"\\\[\]\p{Cc}]+@[^\s@]+\.[^\s@]+$/u.test(email) ||
      !domain.split(".").every(part => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(part))) {
    errors.email = "Enter a valid email address.";
  }
  const residence = countries.find(item => item.code === fields.country);
  const region = countries.find(item => item.code === fields.phoneRegion);
  if (!residence) errors.country = "Select your country of residence.";
  if (!region) errors.phoneRegion = "Choose the country for your phone number.";
  const raw = value("phone");
  const phone = region && raw.length <= 40 && /^[+\d ().-]+$/.test(raw)
    ? parsePhoneNumberFromString(raw, { defaultCountry: region.code, extract: false }) : undefined;
  if (!phone?.isValid() || phone.country !== region?.code || phone.ext) {
    errors.phone = "Enter a valid number for the selected calling country.";
  }
  for (const key of Object.keys(options) as (keyof typeof options)[]) {
    const selected = fields[key];
    if (typeof selected !== "string" || !Object.hasOwn(options[key], selected)) {
      errors[key] = "Select your " + fieldLabels[key].toLowerCase() + ".";
    }
  }
  const payment = fields.paymentPreference ?? "";
  if (typeof payment !== "string" || (payment && !Object.hasOwn(paymentPreferences, payment))) {
    errors.paymentPreference = "Select an available payment topic.";
  }
  if (!validTimezone(value("timezone"))) errors.timezone = "Select a valid time zone.";
  if (fields.consent !== true) errors.consent = "Please give permission for us to contact you.";
  for (const key of ["marketing", "requestGuide"]) {
    if (fields[key] !== undefined && typeof fields[key] !== "boolean") errors[key] = "Invalid selection.";
  }
  const data = {
    first_name: firstName, last_name: lastName, email, country: residence?.name, country_iso: residence?.code,
    phone_country_iso: region?.code, country_code: region?.dial, phone_number: phone?.nationalNumber, phone_e164: phone?.number,
    employment_status: value("employment"), professional_background: value("background"), work_experience: value("experience"),
    program_interest: value("program"), learning_objective: value("objective"), start_timeline: value("timeline"),
    preferred_contact_time: value("contactTime"), timezone: value("timezone"), contact_consent: fields.consent === true,
    marketing_consent: fields.marketing === true, payment_preference: payment || null, requested_guide: fields.requestGuide === true,
  };
  return { data, errors };
}
