function confirmed(value?: string) {
  const text = value?.trim();
  return text && !/[\[\]<>]/.test(text) ? text : undefined;
}

function policyDate(value?: string) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return;
  const date = new Date(value + "T00:00:00Z");
  if (Number.isNaN(date.getTime()) || !date.toISOString().startsWith(value)) return;
  return { iso: value, label: date.toLocaleDateString("en-US", {
    month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
  }) };
}

function email(value?: string) {
  const address = confirmed(value);
  return address && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address) ? address : undefined;
}

export const legalDetails = {
  effective: policyDate(process.env.REDWOOD_LEGAL_EFFECTIVE_DATE ?? process.env.REDWOOD_PRIVACY_EFFECTIVE_DATE),
  updated: policyDate(process.env.REDWOOD_LEGAL_REVISION_DATE ?? process.env.REDWOOD_PRIVACY_REVISION_DATE),
  entity: confirmed(process.env.REDWOOD_LEGAL_ENTITY),
  privacyEmail: email(process.env.REDWOOD_PRIVACY_EMAIL),
  supportEmail: email(process.env.REDWOOD_SUPPORT_EMAIL),
  address: confirmed(process.env.REDWOOD_REGISTERED_ADDRESS),
  contact: confirmed(process.env.REDWOOD_PRIVACY_CONTACT),
  jurisdiction: confirmed(process.env.REDWOOD_GOVERNING_LAW),
  domain: confirmed(process.env.REDWOOD_SITE_URL),
  legalEmail: email(process.env.REDWOOD_LEGAL_EMAIL),
  billingEmail: email(process.env.REDWOOD_BILLING_EMAIL),
  careerEmail: email(process.env.REDWOOD_CAREER_SUPPORT_EMAIL),
  refundSchedule: confirmed(process.env.REDWOOD_APPROVED_REFUND_SCHEDULE),
};

export const approvedForPublication = process.env.REDWOOD_LEGAL_APPROVED === "true"
  && Object.values(legalDetails).every(Boolean);

export const legalGroups = [
  { title: "Legal documents", entries: [
    { label: "Privacy Policy", id: "privacy-policy" },
    { label: "Terms of Service", id: "terms-of-service" },
    { label: "Cookie Policy", id: "cookie-policy" },
    { label: "Cookie Settings", id: "cookie-settings" },
  ] },
  { title: "Enrollment policies", entries: [
    { label: "Tuition & Payment Policy", id: "payment-policy" },
    { label: "Cancellation & Refund Policy", id: "refund-policy" },
    { label: "Student Code of Conduct", id: "code-of-conduct" },
    { label: "Career Services Disclaimer", id: "career-services-disclaimer" },
  ] },
] as const;

export type DocumentId = typeof legalGroups[number]["entries"][number]["id"];

export type LegalHeading = { id: string; title: string; nested?: boolean };

export function legalId(title: string) {
  return title.toLowerCase().replace(/^\d+[.\d]*\s+/, "").replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
