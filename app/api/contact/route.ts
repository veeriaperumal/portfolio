import { NextRequest, NextResponse } from "next/server";

/* ==============================================================
 * Contact Form API Route (POST /api/contact)
 *
 * Uses Resend to send emails from the contact form.
 * Resend is lazy-initialized so build doesn't fail without API key.
 *
 * Setup:
 * 1. Sign up at resend.com
 * 2. Add your domain and verify it
 * 3. Create an API key
 * 4. Add to .env.local: RESEND_API_KEY=re_...
 * 5. Set CONTACT_TO_EMAIL to where you want to receive messages
 * 6. Set CONTACT_FROM_EMAIL to your verified sender domain
 *
 * Security:
 * - Server-side validation (hidden field honeypot for bots)
 * - Rate limiting headers
 * - No secrets exposed to client
 * ============================================================== */

/* Rate limiting: track by IP, max 3 per 10 minutes */
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count++;
  return true;
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (c) => map[c] || c);
}

export async function POST(request: NextRequest) {
  try {
    /* ── Rate limiting ── */
    const ip =
      request.headers.get("x-forwarded-for") ||
      request.headers.get("x-real-ip") ||
      "unknown";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    /* ── Parse body ── */
    const body = await request.json();
    const { name, email, message, honeypot } = body;

    /* ── Honeypot anti-spam ── */
    if (honeypot) {
      return NextResponse.json({ success: true });
    }

    /* ── Validation ── */
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { error: "Name is required (min 2 characters)." },
        { status: 400 }
      );
    }
    if (
      !email ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        { error: "A valid email address is required." },
        { status: 400 }
      );
    }
    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json(
        { error: "Message is required (min 10 characters)." },
        { status: 400 }
      );
    }
    if (name.trim().length > 100 || message.trim().length > 5000) {
      return NextResponse.json(
        { error: "Name or message too long." },
        { status: 400 }
      );
    }

    /* ── Check Resend is configured (lazy init) ── */
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.warn("RESEND_API_KEY not configured. Contact form disabled.");
      return NextResponse.json(
        {
          error:
            "Contact form is not configured yet. Please email me directly.",
        },
        { status: 501 }
      );
    }

    /* ── Lazy import Resend to avoid build failure without API key ── */
    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from:
        process.env.CONTACT_FROM_EMAIL ||
        "Portfolio Contact <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL || "delivered@resend.dev",
      replyTo: email,
      subject: `Portfolio Contact: ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send message. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
