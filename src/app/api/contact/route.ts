import { NextResponse } from "next/server";
import { Resend } from "resend";
import { PROFILE } from "@/data/profile";
import { contactSchema, escapeHtml, stripHeaderNewlines } from "@/lib/contact-schema";
import { checkRateLimit, extractClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = extractClientIp(request.headers);
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many messages sent recently. Please try again in a few minutes.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfterSeconds),
        },
      }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (
    rawBody &&
    typeof rawBody === "object" &&
    "company" in rawBody &&
    typeof (rawBody as { company?: unknown }).company === "string" &&
    (rawBody as { company: string }).company.trim().length > 0
  ) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check your form details and try again.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, topic, message } = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || PROFILE.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Contact email delivery is not configured yet. Please email directly at jedgabrielmalonzo@gmail.com.",
        },
        { status: 503 }
      );
    }

    console.info("[portfolio:contact:dev]", { name, email, topic, message });
    return NextResponse.json({ ok: true, simulated: true }, { status: 200 });
  }

  try {
    const resend = new Resend(apiKey);
    const safeName = stripHeaderNewlines(name);
    const safeTopic = stripHeaderNewlines(topic || "Portfolio Inquiry");
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `[Portfolio · ${safeTopic}] Message from ${safeName}`,
      text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
      html: `
        <div style="font-family:Inter,Arial,sans-serif;padding:24px;background:#151312;color:#ffffff;border-radius:12px;">
          <p style="color:#4A90E2;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;margin:0 0 8px;">New Portfolio Inquiry</p>
          <h2 style="margin:0 0 16px;font-size:20px;">${escapeHtml(topic)}</h2>
          <p style="margin:0 0 6px;color:#d6d3d1;"><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p>
          <hr style="border:none;border-top:1px solid #2b2725;margin:16px 0;" />
          <p style="white-space:pre-wrap;line-height:1.6;color:#f5f5f4;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          message: "Unable to send your message right now. Please try emailing directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to send your message right now. Please try emailing directly.",
      },
      { status: 502 }
    );
  }
}
