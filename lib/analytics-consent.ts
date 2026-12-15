const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
export const measurementId = id && /^G-[A-Z0-9]+$/.test(id) ? id : undefined;
export const preferenceKey = "redwood.analytics.consent";
export const campaignKey = "redwood.admissions.campaigns";
export const consentEvent = "redwood:analytics-consent";

export function analyticsAllowed() {
  try { return localStorage.getItem(preferenceKey) === "granted"; } catch { return false; }
}

export function campaignIdsAllowed() {
  try { return analyticsAllowed() && localStorage.getItem(campaignKey) === "granted"; } catch { return false; }
}
