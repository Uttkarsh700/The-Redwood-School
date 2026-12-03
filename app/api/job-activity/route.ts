import { trackOf, type Listing, type PayBand } from "@/lib/data/live-market";

type GreenhouseJob = { title: string; location?: { name: string }; updated_at: string; absolute_url: string };
type Salary = { compensationType: string; interval: string; currencyCode: string; minValue: number; maxValue: number };
type AshbyJob = {
  title: string; location: string; publishedAt: string; jobUrl: string; isListed: boolean;
  compensation?: { compensationTiers?: { components: Salary[] }[] };
};

async function getBoard<T>(url: string): Promise<T[]> {
  const res = await fetch(url, { next: { revalidate: 60 }, signal: AbortSignal.timeout(9000) });
  if (!res.ok) throw new Error("Board unavailable");
  const data = await res.json();
  if (!Array.isArray(data.jobs)) throw new Error("Invalid board");
  return data.jobs;
}

async function loadBoard(employer: string): Promise<Listing[]> {
  if (employer === "Anthropic") {
    const jobs = await getBoard<GreenhouseJob>("https://boards-api.greenhouse.io/v1/boards/anthropic/jobs");
    return jobs.flatMap(job => {
      const track = trackOf(job.title);
      if (!track || !Number.isFinite(Date.parse(job.updated_at)) || !/^https:\/\/(job-boards\.greenhouse\.io|boards\.greenhouse\.io|www\.anthropic\.com)\//.test(job.absolute_url)) return [];
      return [{ employer, track, title: job.title, url: job.absolute_url, date: job.updated_at,
        location: job.location?.name || "", event: "Updated", pay: [] }];
    });
  }
  const jobs = await getBoard<AshbyJob>("https://api.ashbyhq.com/posting-api/job-board/" + employer.toLowerCase() + "?includeCompensation=true");
  return jobs.flatMap(job => {
    const track = trackOf(job.title);
    if (!track || !job.isListed || !Number.isFinite(Date.parse(job.publishedAt)) || !/^https:\/\/jobs\.ashbyhq\.com\//.test(job.jobUrl)) return [];
    const pay: PayBand[] = [];
    for (const tier of job.compensation?.compensationTiers ?? []) {
      for (const part of tier.components) {
        if (part.compensationType === "Salary" && part.interval === "1 YEAR" && /^[A-Z]{3}$/.test(part.currencyCode)
          && Number.isFinite(part.minValue) && Number.isFinite(part.maxValue) && part.minValue > 0 && part.maxValue >= part.minValue) {
          pay.push({ currency: part.currencyCode, min: part.minValue, max: part.maxValue });
        }
      }
    }
    return [{ employer, track, title: job.title, url: job.jobUrl, location: job.location, date: job.publishedAt, event: "Published", pay }];
  });
}

export async function GET() {
  const employers = ["Anthropic", "Cohere", "OpenAI", "Perplexity", "n8n"];
  const results = await Promise.allSettled(employers.map(loadBoard));
  const boards = employers.filter((_, i) => results[i].status === "fulfilled");
  if (!boards.length) return Response.json({ error: "Boards unavailable" }, { status: 503 });
  const listings = results.flatMap(result => result.status === "fulfilled" ? result.value : [])
    .sort((a,b) => Date.parse(b.date) - Date.parse(a.date) || a.url.localeCompare(b.url));
  return Response.json({ boards, listings, unavailable: employers.filter(name => !boards.includes(name)) });
}
