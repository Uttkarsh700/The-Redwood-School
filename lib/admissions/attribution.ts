type RecordData = Record<string, unknown>;
function record(input: unknown): RecordData {
  return input && typeof input === "object" && !Array.isArray(input) ? input as RecordData : {};
}

// Keep only a page category for articles. Never persist query strings or unknown paths.
export function pagePath(path: unknown) {
  if (typeof path !== "string") return;
  if (path.startsWith("/blog/")) return "/blog";
  if (["/", "/blog", "/policies", "/resources/faq", "/programs/data-analytics-ai",
    "/programs/data-science-ai", "/programs/applied-ai-engineering"].includes(path)) return path;
}

function tag(value: unknown) {
  if (typeof value !== "string" || !/^[\p{L}\d _.-]{1,80}$/u.test(value) || /\d{7}/.test(value)) return;
  return value.trim() || undefined;
}
function clickId(value: unknown) {
  if (typeof value === "string" && /^[\w-]{8,256}$/.test(value)) return value;
}

export function cleanTouch(raw: unknown, ads: boolean) {
  const input = record(raw);
  const host = typeof input.referrer === "string" && /^(?:[a-z0-9-]+\.)+[a-z]{2,24}$/.test(input.referrer)
    && input.referrer.length <= 120 && !/\d{7}/.test(input.referrer) ? input.referrer : undefined;
  return {
    utm_source: tag(input.utm_source), utm_medium: tag(input.utm_medium), utm_campaign: tag(input.utm_campaign),
    utm_term: tag(input.utm_term), utm_content: tag(input.utm_content), referrer: host,
    gclid: ads ? clickId(input.gclid) : undefined, fbclid: ads ? clickId(input.fbclid) : undefined,
    direct: input.direct === true,
  };
}

function sourceOf(touch: ReturnType<typeof cleanTouch>) {
  const source = touch.utm_source?.toLowerCase() || touch.referrer || "";
  const medium = touch.utm_medium?.toLowerCase();
  if (touch.gclid || source === "google_ads" || source === "googleads") return "Google Ads";
  if (medium === "email" || source === "email") return "Email";
  if (/(^|\.)google(\.[a-z]{2,3}){0,2}$/.test(source)) {
    if (medium && ["cpc","ppc","paid","paid_search"].includes(medium)) return "Google Ads";
    if (medium === "organic" || (!medium && !touch.utm_source)) return "Google Organic";
    return "Unknown";
  }
  const providers = [
    ["LinkedIn", "linkedin.com", "lnkd.in", "linkedin"],
    ["Instagram", "instagram.com", "instagram", "ig"],
    ["Facebook", "facebook.com", "fb.com", "facebook", "fb"],
    ["YouTube", "youtube.com", "youtu.be", "youtube"],
    ["Bing", "bing.com", "bing"], ["ChatGPT", "chatgpt.com", "chat.openai.com", "chatgpt"],
    ["Perplexity", "perplexity.ai", "perplexity"],
  ];
  for (const [label, ...aliases] of providers) {
    if (aliases.some(item => source === item || (item.includes(".") && source.endsWith("." + item)))) return label;
  }
  if (touch.utm_source || medium || touch.utm_campaign || touch.fbclid) return "Unknown";
  if (touch.referrer) return "Referral";
  return touch.direct ? "Direct" : "Unknown";
}

export function attributionFor(input: unknown) {
  const data = record(input);
  if (data.analytics !== true) return { lead_source: "Unknown" };
  const ads = data.ads === true;
  const first = cleanTouch(data.first, ads);
  const { direct, ...last } = cleanTouch(data.last, ads);
  const source = sourceOf({ ...last, direct });
  return {
    ...last, analytics_consent: true, ad_consent: ads, lead_source: source,
    first_touch_source: sourceOf(first), last_touch_source: source,
    traffic_medium: last.utm_medium ?? (last.gclid ? "cpc" : last.referrer ? "referral" : undefined),
    landing_page: pagePath(data.landing), submission_page: pagePath(data.page),
    cta_location: ["header","footer","hero","tuition","syllabus","sticky","page","form"].find(x => x === data.cta),
    device_type: ["mobile","tablet","desktop"].find(x => x === data.device),
  };
}
