import "server-only";
import { options, paymentPreferences, type PaymentPreference } from "../data/admissions";
import { admissionsClient } from "./server";

type Job = {
  id: string; lease: string; type: "internal_sales" | "student_confirmation";
  reference: string; contact: Record<string,string>; program: string;
  objective: keyof typeof options.objective; timeline: keyof typeof options.timeline;
  contactTime: keyof typeof options.contactTime; zone: string; payment?: PaymentPreference;
  guide: boolean; review: boolean;
};

function message(job: Job) {
  const person = job.contact;
  const program = options.program[job.program];
  if (job.type === "student_confirmation") {
    return {
      to: [person.email],
      subject: "We've Received Your Consultation Request",
      text: [
        "Hi " + person.first_name + ",",
        "Thank you for reaching out to The Redwood School.",
        "We've received your consultation request for " + program + ".",
        "Our admissions team will review your information and contact you to discuss your learning goals and available consultation times.",
        "We look forward to speaking with you.",
        "The Redwood School\nhttps://theredwoodschool.com",
      ].join("\n\n"),
    };
  }
  const project = new URL(process.env.SUPABASE_URL!).hostname.split(".")[0];
  return {
    to: [process.env.ADMISSIONS_EMAIL],
    subject: "New Consultation Request | The Redwood School",
    text: [
      job.reference + " · " + program,
      job.review && "Check possible duplicate details before contacting.",
      person.first_name + " " + person.last_name + " · " + person.country,
      person.email + " · " + person.phone_e164,
      options.objective[job.objective] + " · " + options.timeline[job.timeline],
      options.contactTime[job.contactTime] + " · " + job.zone,
      job.guide && "Program guide requested",
      job.payment && paymentPreferences[job.payment],
      "Sign in and search leads by reference " + job.reference,
      "https://supabase.com/dashboard/project/" + project + "/editor",
    ].filter(Boolean).join("\n"),
  };
}

async function deliver(db: ReturnType<typeof admissionsClient>, job: Job) {
  let messageId: string | null = null;
  let retryable = true;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(8000),
      headers: {
        Authorization: "Bearer " + process.env.RESEND_API_KEY, "Content-Type": "application/json",
        "Idempotency-Key": "redwood/" + job.id,
      },
      body: JSON.stringify({ from: process.env.EMAIL_FROM, ...message(job) }),
    });
    if (response.ok) {
      const result = await response.json();
      if (typeof result.id === "string" && result.id) messageId = result.id;
    } else {
      retryable = response.status === 429 || response.status >= 500;
    }
  } catch {
    // Reuse the same provider key even when the response was lost.
  }
  const { error } = await db.rpc("redwood_finish_mail", {
    job: job.id, lease: job.lease, message_id: messageId, retryable,
  });
  if (error) throw new Error("Could not acknowledge delivery");
}

export async function processMail() {
  if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM || !process.env.ADMISSIONS_EMAIL) return false;
  const db = admissionsClient();
  const { data, error } = await db.rpc("redwood_claim_mail");
  if (error || !Array.isArray(data)) throw new Error("Notification queue unavailable");
  // Keep bursts within a small provider allowance. Further jobs stay in the outbox.
  for (let i = 0; i < data.length; i += 2) {
    if (i) await new Promise(resolve => setTimeout(resolve, 1100));
    await Promise.all(data.slice(i, i + 2).map(job => deliver(db, job)));
  }
  return true;
}
