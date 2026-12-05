import { getCountries, getCountryCallingCode } from "libphonenumber-js/min";
import { programs } from "./programs";

export const programNames = programs.map(program => program.name);
export const programChoices = [...programNames, "I’m not sure yet — help me decide"];
export const consentText = "I agree to be contacted by The Redwood School regarding my program inquiry.";
const names = new Intl.DisplayNames(["en"], { type: "region" });
export const countries = getCountries().map(code => ({ code, name: names.of(code) ?? code, dial: "+" + getCountryCallingCode(code) }))
  .sort((a, b) => a.name.localeCompare(b.name, "en"));
export type CountryOption = (typeof countries)[number];
export const paymentPreferences = { upfront: "Upfront payment", discuss: "Discuss flexible payment arrangements" } as const;
export type PaymentPreference = keyof typeof paymentPreferences;
