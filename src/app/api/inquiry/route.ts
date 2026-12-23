import { NextResponse } from "next/server";
import { site } from "@/lib/site";

const INTERESTS = ["Advisory", "Development", "Sales", "Leasing"];
const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  // Honeypot: accept quietly so bots learn nothing.
  if (clean(body.company, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const message = clean(body.message, 4000);
  const propertyType = clean(body.propertyType, 40) || "Not specified";
  const timeline = clean(body.timeline, 40) || "Not specified";
  const interest = INTERESTS.includes(clean(body.interest, 40)) ? clean(body.interest, 40) : "General";

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 422 });
  }

  const { RESEND_API_KEY, INQUIRY_TO_EMAIL, INQUIRY_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !INQUIRY_TO_EMAIL || !INQUIRY_FROM_EMAIL) {
    // Fail loudly rather than drop a lead.
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: `${site.name} Website <${INQUIRY_FROM_EMAIL}>`,
      to: [INQUIRY_TO_EMAIL],
      reply_to: email,
      subject: `New ${interest} inquiry from ${name}`,
      text: [`Name: ${name}`, `Email: ${email}`, `Phone: ${phone || "Not provided"}`, `Interest: ${interest}`, `Property type: ${propertyType}`, `Timeline: ${timeline}`, "", message].join("\n"),
    }),
  });

  if (!res.ok) return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
