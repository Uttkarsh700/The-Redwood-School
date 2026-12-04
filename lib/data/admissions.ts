import { getCountries, getCountryCallingCode } from "libphonenumber-js/min";

export const programNames = ["Data Analytics & AI", "Data Science & Artificial Intelligence", "Applied AI Engineering"];
export const programChoices = [...programNames, "I’m not sure yet — help me decide"];
export const consentText = "I agree to be contacted by The Redwood School regarding my program inquiry.";
const names = new Intl.DisplayNames(["en"], { type: "region" });
export const countries = getCountries().map(code => ({ code, name: names.of(code) ?? code, dial: "+" + getCountryCallingCode(code) }))
  .sort((a, b) => a.name.localeCompare(b.name, "en"));
export type CountryOption = (typeof countries)[number];
