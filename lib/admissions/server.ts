import "server-only";
import { createHmac } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { consentText, marketingText } from "../data/admissions";
import { legalDetails } from "../data/legal";
import { attributionFor } from "./attribution";
import type { validate } from "./validation";

export function admissionsClient() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Admissions configuration missing");
  const endpoint = new URL(url);
  if (endpoint.protocol !== "https:" && (process.env.VERCEL || endpoint.hostname !== "127.0.0.1")) {
    throw new Error("Invalid database endpoint");
  }
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
    global: {
      fetch: (input, init) => fetch(input, {
        ...init, cache: "no-store", redirect: "error", signal: AbortSignal.timeout(9000),
      }),
    },
  });
}

type Client = ReturnType<typeof admissionsClient>;

export function allowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || request.headers.get("sec-fetch-site") === "cross-site") return false;
  const configured = process.env.SITE_URL || "https://theredwoodschool.com";
  if (!URL.canParse(configured)) return false;
  const site = new URL(configured);
  if (site.protocol !== "https:" && (process.env.VERCEL || !["127.0.0.1","localhost"].includes(site.hostname))) return false;
  if (origin === site.origin) return true;
  if (site.origin === "https://theredwoodschool.com" && origin === "https://www.theredwoodschool.com") return true;
  const target = new URL(request.url);
  return !process.env.VERCEL && ["localhost","127.0.0.1"].includes(target.hostname) &&
    (origin === target.origin || origin === "http://" + request.headers.get("host"));
}

export async function withinLimit(db: Client, request: Request) {
  // Vercel sets this header at the edge. Never trust a client-supplied X-Forwarded-For chain.
  const ip = process.env.VERCEL ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim()
    || request.headers.get("x-real-ip") : undefined;
  const bucket = createHmac("sha256", process.env.SUPABASE_SECRET_KEY!)
    .update("admissions:" + (ip || "local")).digest("hex");
  const result = await db.rpc("redwood_rate_limit", { bucket_key: bucket });
  if (result.error) throw new Error("Rate check unavailable");
  return result.data === true;
}

export async function challengePassed(token: unknown, origin: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  if (!secret && !siteKey) return true;
  if (!secret || !siteKey) throw new Error("Incomplete challenge configuration");
  if (typeof token !== "string" || !token || token.length > 2048) return false;
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST", body: new URLSearchParams({ secret, response: token }),
    cache: "no-store", signal: AbortSignal.timeout(7000), redirect: "error",
  });
  if (!response.ok) throw new Error("Challenge unavailable");
  const result = await response.json();
  return result.success === true && result.action === "book_a_call" && result.hostname === new URL(origin).hostname;
}

export async function saveEnquiry(db: Client, submissionId: string, data: ReturnType<typeof validate>["data"], attribution: unknown) {
  const result = await db.rpc("redwood_submit", {
    request_id: submissionId,
    details: {
      ...data, contact_consent_text: consentText, marketing_consent_text: marketingText,
      privacy_policy_version: legalDetails.updated?.iso ?? legalDetails.effective?.iso ?? "redwood-privacy-v1",
    },
    attribution: attributionFor(attribution),
  });
  if (result.error) throw new Error("Storage unavailable");
  return result.data;
}
