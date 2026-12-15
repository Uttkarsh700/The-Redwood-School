import { timingSafeEqual } from "node:crypto";
import { processMail } from "@/lib/admissions/notifications";

// Optional server-to-server retry. This endpoint never accepts recipients or email content.
export async function POST(request: Request) {
  const key = process.env.ADMISSIONS_RETRY_SECRET;
  const provided = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from("Bearer " + key);
  if (!key || key.length < 32 || provided.length !== expected.length || !timingSafeEqual(provided, expected)) {
    return new Response(null, { status: 403 });
  }
  try {
    const configured = await processMail();
    return new Response(null, { status: configured ? 204 : 503 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
