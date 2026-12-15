import { getCountries, getCountryCallingCode } from "libphonenumber-js/min";
import { programs } from "./programs";

const names = new Intl.DisplayNames(["en"], { type: "region" });
export const countries = getCountries().map(code => ({
  code, name: names.of(code) ?? code, dial: "+" + getCountryCallingCode(code),
  flag: String.fromCodePoint(...Array.from(code, letter => letter.charCodeAt(0) + 127397)),
})).sort((a, b) => a.name.localeCompare(b.name, "en"));
export type CountryOption = (typeof countries)[number];

export const paymentPreferences = { upfront: "Upfront payment", discuss: "Discuss flexible payment arrangements" } as const;
export type PaymentPreference = keyof typeof paymentPreferences;

export const options = {
  employment: {
    full_time: "Employed Full-Time", part_time: "Employed Part-Time", self_employed: "Self-Employed",
    student: "Student", unemployed: "Currently Unemployed", career_break: "Career Break",
  },
  background: {
    it: "Information Technology", healthcare: "Healthcare", finance: "Banking & Finance",
    sales_marketing: "Sales & Marketing", customer_service: "Customer Service", business: "Business & Management",
    education: "Education", engineering: "Engineering", operations: "Operations & Logistics",
    retail: "Retail & E-commerce", hr: "Human Resources", manufacturing: "Manufacturing",
    other: "Other", none: "No Professional Background",
  },
  experience: {
    none: "No Experience", under_1: "Less Than 1 Year", years_1_3: "1–3 Years", years_4_6: "4–6 Years",
    years_7_10: "7–10 Years", over_10: "More Than 10 Years",
  },
  program: {
    ...Object.fromEntries(programs.map(p => [p.href.split("/").pop()!, p.name])),
    help_me_choose: "Help Me Choose",
  } as Record<string, string>,
  objective: {
    switch: "Switch My Career", first_job: "Get My First Job", upskill: "Upskill in My Current Role",
    promotion: "Get a Promotion", learn_ai: "Learn Artificial Intelligence",
    business: "Start My Own Business", explore: "Explore Career Opportunities",
  },
  timeline: {
    now: "Immediately", two_weeks: "Within 2 Weeks", one_month: "Within 1 Month",
    three_months: "Within 3 Months", later: "After 3 Months", exploring: "Just Exploring",
  },
  contactTime: {
    morning: "Morning (9 AM – 12 PM)", afternoon: "Afternoon (12 PM – 4 PM)", evening: "Evening (4 PM – 8 PM)",
  },
};
export const fieldLabels = {
  employment: "Current employment status", background: "Professional background", experience: "Work experience",
  program: "Program of interest", objective: "Learning objective", timeline: "Preferred start timeline",
  contactTime: "Preferred contact time",
};
export const contactPermission = "I agree to be contacted by The Redwood School regarding my enquiry and acknowledge the";
export const consentText = contactPermission + " Privacy Policy.";
export const marketingText = "I would like to receive program updates, educational resources and promotional communications from The Redwood School.";
