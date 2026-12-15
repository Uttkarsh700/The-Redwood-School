import { after } from "next/server";
import { admissionsClient, allowedOrigin, challengePassed, saveEnquiry, withinLimit } from "@/lib/admissions/server";
import { inputNames, uuidPattern, validate } from "@/lib/admissions/validation";
import { processMail } from "@/lib/admissions/notifications";

export const runtime = "nodejs";
const limit = 12 * 1024;
const fail = (error: string, status = 400, field?: string) =>
  Response.json({ error, field }, { status, headers: { "Cache-Control": "no-store" } });

async function readFields(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let text = "";
  let bytes = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    bytes += value.length;
    if (bytes > limit) {
      await reader.cancel();
      throw new RangeError();
    }
    text += decoder.decode(value, { stream: true });
  }
  return JSON.parse(text + decoder.decode());
}

export async function POST(request: Request) {
  if (!allowedOrigin(request)) return fail("Submit the form on the Redwood website.", 403);
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return fail("Send a JSON form.", 415);
  }
  if (Number(request.headers.get("content-length")) > limit) return fail("The form is too large.", 413);
  let fields;
  try { fields = await readFields(request); }
  catch (error) {
    return error instanceof RangeError ? fail("The form is too large.", 413) : fail("Invalid form.");
  }
  if (!fields || typeof fields !== "object" || Array.isArray(fields) ||
      Object.keys(fields).some(key => !inputNames.has(key)) || fields.website ||
      typeof fields.submissionId !== "string" || !uuidPattern.test(fields.submissionId)) {
    return fail("Please review the form and try again.");
  }
  const { errors, data } = validate(fields);
  const invalid = Object.keys(errors)[0];
  if (invalid) return fail(errors[invalid], 422, invalid);
  try {
    const db = admissionsClient();
    if (!await withinLimit(db, request)) return fail("Too many requests. Try again in 10 minutes.", 429);
    if (!await challengePassed(fields.turnstileToken, request.headers.get("origin")!)) {
      return fail("Complete the security check and try again.", 403);
    }
    const result = await saveEnquiry(db, fields.submissionId, data, fields.attribution);
    if (result === "conflict") return fail("Your earlier details were received. Submit again to send a new enquiry.", 409);
    if (result === "timezone") return fail("Please select another time zone for your region.", 422, "timezone");
    if (result !== "received") throw new Error("Unconfirmed submission");
  } catch {
    return fail("We couldn’t confirm your request. Please try again shortly.", 503);
  }
  after(async () => {
    try { await processMail(); }
    catch { console.error("Admissions notifications pending. Check the outbox."); }
  });
  const booking = process.env.REDWOOD_BOOKING_URL;
  return Response.json({ received: true, bookingUrl: booking?.startsWith("https://") ? booking : null },
    { headers: { "Cache-Control": "no-store" } });
}
