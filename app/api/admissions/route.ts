import { createHash } from "node:crypto";
import { mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { parsePhoneNumberFromString } from "libphonenumber-js/min";
import { consentText, countries, paymentPreferences, programChoices } from "@/lib/data/admissions";

export const runtime = "nodejs";
const fail = (error: string, status = 400, field?: string) => Response.json({ error, field }, { status });

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return fail("Submit the form on the Redwood website.", 403);
  if (!request.headers.get("content-type")?.includes("application/json")) return fail("Send a JSON form.", 415);
  if (!request.body) return fail("Complete the form before sending.");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  let data: Record<string, unknown>;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.length;
      if (bytes > 8192) { await reader.cancel(); return fail("The form is too long.", 413); }
      chunks.push(value);
    }
    data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!data || typeof data !== "object" || Array.isArray(data)) return fail("Invalid form.");
  } catch { return fail("The form could not be read."); }
  const field = (key: string) => typeof data[key] === "string" ? data[key].trim() : "";
  const first = field("firstName"), last = field("lastName"), email = field("email").toLowerCase();
  const country = field("country"), program = field("program");
  const preference = field("paymentPreference");
  if (preference && !Object.hasOwn(paymentPreferences, preference)) return fail("Choose a payment topic from the list.", 400, "paymentPreference");
  if (!first || first.length > 100) return fail("Enter your first name.", 400, "firstName");
  if (!last || last.length > 100) return fail("Enter your last name.", 400, "lastName");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return fail("Enter a valid email address.", 400, "email");
  if (!countries.some(item => item.code === country)) return fail("Select your country of residence.", 400, "country");
  if (!programChoices.includes(program)) return fail("Select a program.", 400, "program");
  if (data.consent !== true) return fail("Please confirm that admissions may contact you.", 400, "consent");
  let phone = "";
  if (field("phone")) {
    const region = countries.find(item => item.code === field("phoneRegion"));
    const parsed = region && parsePhoneNumberFromString(field("phone"), { defaultCountry: region.code, extract: false });
    if (!parsed?.isPossible() || field("phone").length > 40) return fail("Check your phone number and country code.", 400, "phone");
    phone = parsed.number;
  }

  const now = new Date().toISOString();
  const identity = [now.slice(0, 10), first, last, email, phone, country, program];
  if (preference) identity.push(preference);
  const requestGuide = data.requestGuide === true;
  if (requestGuide) identity.push("program-guide");
  const key = createHash("sha256").update(JSON.stringify(identity)).digest("hex");
  const file = resolve(/* turbopackIgnore: true */ process.env.REDWOOD_ADMISSIONS_DB || ".redwood-data/admissions.sqlite");
  try {
    await mkdir(dirname(file), { recursive: true, mode: 0o700 });
    const db = new DatabaseSync(file);
    try {
      db.exec(`PRAGMA busy_timeout=5000;
        BEGIN IMMEDIATE;
        CREATE TABLE IF NOT EXISTS inquiries (
          submission_key TEXT PRIMARY KEY, received_at TEXT NOT NULL, first_name TEXT NOT NULL,
          last_name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT, country TEXT NOT NULL,
          program TEXT NOT NULL, consent_text TEXT NOT NULL, payment_preference TEXT, requested_guide INTEGER NOT NULL DEFAULT 0
        )`);
      if (!db.prepare("SELECT 1 FROM pragma_table_info('inquiries') WHERE name = 'payment_preference'").get()) {
        db.exec("ALTER TABLE inquiries ADD COLUMN payment_preference TEXT");
      }
      if (!db.prepare("SELECT 1 FROM pragma_table_info('inquiries') WHERE name = 'requested_guide'").get()) {
        db.exec("ALTER TABLE inquiries ADD COLUMN requested_guide INTEGER NOT NULL DEFAULT 0");
      }
      db.prepare(`INSERT INTO inquiries
        (submission_key, received_at, first_name, last_name, email, phone, country, program, consent_text, payment_preference, requested_guide)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(submission_key) DO NOTHING`)
        .run(key, now, first, last, email, phone || null, country, program, consentText, preference || null, Number(requestGuide));
      db.exec("COMMIT");
    } finally { db.close(); }
  } catch { return fail("We couldn’t save your inquiry. Please try again shortly.", 503); }
  const booking = process.env.REDWOOD_BOOKING_URL;
  return Response.json({ received: true, bookingUrl: booking?.startsWith("https://") ? booking : null });
}
