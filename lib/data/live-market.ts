export const tracks = [
  { name: "Software engineering", area: "software", short: "Software", color: "#8B3DFF", ink: "#fff" },
  { name: "ML engineering", area: "ml", short: "ML engineering", color: "#8B3DFF", ink: "#fff" },
  { name: "AI engineering", area: "ai", short: "AI engineering", color: "#7CFF5B", ink: "#10100e" },
  { name: "Data engineering", area: "data", short: "Data engineering", color: "#FFB800", ink: "#10100e" },
  { name: "ML infrastructure", area: "infra", short: "ML infra", color: "#B6B6B8", ink: "#10100e" },
  { name: "AI research", area: "research", short: "AI research", color: "#FF5A1F", ink: "#10100e" },
  { name: "Data science", area: "science", short: "Data science", color: "#7CFF5B", ink: "#10100e" },
  { name: "Frontend engineering", area: "frontend", short: "Frontend", color: "#8B3DFF", ink: "#fff" },
  { name: "Backend engineering", area: "backend", short: "Backend", color: "#8B3DFF", ink: "#fff" },
  { name: "Analytics engineering", area: "analytics", short: "Analytics", color: "#FFB800", ink: "#10100e" },
  { name: "Platform & DevOps", area: "platform", short: "DevOps", color: "#B6B6B8", ink: "#10100e" },
] as const;

export type Track = typeof tracks[number]["name"];
export type PayBand = { currency: string; min: number; max: number };
export type Listing = {
  url: string; title: string; employer: string; location: string; date: string;
  event: "Updated" | "Published"; track: Track; pay: PayBand[];
};
export type Snapshot = { listings: Listing[]; boards: string[]; unavailable: string[] };

export function trackOf(title: string): Track | undefined {
  if (/data scien/i.test(title)) return "Data science";
  if (/analytics engineer/i.test(title)) return "Analytics engineering";
  if (/data engineer|data platform|data infrastructure|data pipeline/i.test(title)) return "Data engineering";
  if (/ml[ -]?ops|ml systems|ml infra|ml platform|training infra|inference (engineer|infra)|machine learning infra/i.test(title)) return "ML infrastructure";
  if (/machine learning|\bML\b/i.test(title) && /engineer/i.test(title)) return "ML engineering";
  if (/applied ai|ai engineer|ai software engineer|agent engineer|generative ai|forward deployed.*ai/i.test(title) && /engineer/i.test(title)) return "AI engineering";
  if (/research engineer|research scientist/i.test(title)) return "AI research";
  if (/front[ -]?end/i.test(title) && /engineer|developer/i.test(title)) return "Frontend engineering";
  if (/back[ -]?end/i.test(title) && /engineer|developer/i.test(title)) return "Backend engineering";
  if (/devops|site reliability|platform engineer|infrastructure engineer/i.test(title)) return "Platform & DevOps";
  if (/software engineer|software developer|product engineer|full[ -]?stack (engineer|developer)/i.test(title)) return "Software engineering";
}

export function payRange(listings: Listing[], currency: string) {
  const paid = listings.filter(job => job.pay.some(b => b.currency === currency));
  const bands = paid.flatMap(job => job.pay.filter(b => b.currency === currency));
  if (!bands.length) return null;
  return { min: Math.min(...bands.map(b => b.min)), max: Math.max(...bands.map(b => b.max)), count: paid.length };
}

export function compactRange(range: PayBand | { min: number; max: number }) {
  const amount = (v: number) => new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(v);
  return amount(range.min) + "–" + amount(range.max);
}
