import { NextResponse } from "next/server";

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

    // Optional: forward via Resend / Webhook if configured in Vercel env vars
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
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
    } else {
      console.info("[portfolio-contact]", { name, email, topic, length: message.length });
    }

    return NextResponse.json({
      ok: true,
      message: `Thanks ${name}! Your note about "${topic}" has been received.`,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
