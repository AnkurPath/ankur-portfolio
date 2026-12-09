import { NextResponse } from "next/server";
import { PROFILE } from "@/data/profile";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const topic = String(body.topic ?? "General").trim();
    const message = String(body.message ?? "").trim();
    const honeypot = String(body.company ?? "").trim();

    if (honeypot) {
      return NextResponse.json({ ok: true, message: "Message received." });
    }

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || PROFILE.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      "Ankur Portfolio <onboarding@resend.dev>";

    if (!resendApiKey && !webhookUrl) {
      return NextResponse.json(
        {
          error: `Direct email delivery isn't configured yet — please email ${PROFILE.email} directly.`,
        },
        { status: 503 }
      );
    }

    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${topic} — from ${name}`,
          text: [
            `New portfolio contact message`,
            `Name: ${name}`,
            `Email: ${email}`,
            `Topic: ${topic}`,
            `Sent: ${new Date().toISOString()}`,
            ``,
            message,
          ].join("\n"),
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #111;">
              <h2 style="margin: 0 0 12px;">New Portfolio Contact</h2>
              <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
              <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
              <p style="margin: 4px 0;"><strong>Topic:</strong> ${escapeHtml(topic)}</p>
              <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 16px 0;" />
              <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
            </div>
          `,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error("[portfolio-contact] Resend error:", resendRes.status, errText);
        return NextResponse.json(
          {
            error: `Could not deliver email right now. Please email ${PROFILE.email} directly.`,
          },
          { status: 502 }
        );
      }
    }

    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          topic,
          message,
          sentAt: new Date().toISOString(),
        }),
      });
      if (!hookRes.ok) {
        console.error("[portfolio-contact] Webhook error:", hookRes.status);
      }
    }

    return NextResponse.json({
      ok: true,
      message: `Thanks ${name}! Your note about "${topic}" has been sent to ${PROFILE.shortName}.`,
    });
  } catch (err) {
    console.error("[portfolio-contact] Unexpected error:", err);
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
