import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const ALLOWED_TOPICS = new Set([
  "AI Engineering Role",
  "Collaboration / Consulting",
  "Resume Request",
  "General Hello",
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const rateLimitStore = new Map<string, number[]>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  if (rateLimitStore.size > 500) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const active = timestamps.filter((ts) => ts > windowStart);
      if (active.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, active);
      }
    }
  }

  const recent = (rateLimitStore.get(clientKey) ?? []).filter(
    (ts) => ts > windowStart,
  );

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(clientKey, recent);
    return true;
  }

  recent.push(now);
  rateLimitStore.set(clientKey, recent);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sanitizeHeaderText(value: string): string {
  return value.replaceAll(/[\r\n]+/g, " ").trim();
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const payload = body as Record<string, unknown>;
  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const topic = typeof payload.topic === "string" ? payload.topic.trim() : "";
  const message =
    typeof payload.message === "string" ? payload.message.trim() : "";
  const website =
    typeof payload.website === "string" ? payload.website.trim() : "";

  // Honeypot check: quietly succeed for bots without dispatching email
  if (website.length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Thank you for reaching out!",
    });
  }

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (2–100 characters)." },
      { status: 400 },
    );
  }

  if (
    email.length > 200 ||
    /[\r\n]/.test(email) ||
    !EMAIL_REGEX.test(email)
  ) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 },
    );
  }

  if (!ALLOWED_TOPICS.has(topic)) {
    return NextResponse.json(
      { ok: false, error: "Please select a valid topic." },
      { status: 400 },
    );
  }

  if (message.length < 10 || message.length > 3000) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please enter a message between 10 and 3000 characters.",
      },
      { status: 400 },
    );
  }

  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many messages sent recently. Please try again in a few minutes.",
      },
      { status: 429 },
    );
  }

  const gmailUser =
    process.env.GMAIL_USER?.trim() || "uditsoni490@gmail.com";
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD
    ?.replaceAll(/\s+/g, "")
    .trim();
  const contactToEmail = process.env.CONTACT_TO_EMAIL?.trim() || gmailUser;

  if (!gmailAppPassword) {
    console.info("[Portfolio Contact · Dev Preview Mode]", {
      to: contactToEmail,
      fromName: name,
      replyTo: email,
      topic,
      message,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      previewMode: true,
      message:
        "Preview mode active: message logged in the server console. Add GMAIL_APP_PASSWORD in .env.local to enable live Gmail delivery.",
    });
  }

  const safeNameHtml = escapeHtml(name);
  const safeEmailHtml = escapeHtml(email);
  const safeTopicHtml = escapeHtml(topic);
  const safeMessageHtml = escapeHtml(message).replaceAll("\n", "<br />");
  const safeHeaderName = sanitizeHeaderText(name).replaceAll('"', "");
  const safeHeaderTopic = sanitizeHeaderText(topic);

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio · ${safeHeaderName}" <${gmailUser}>`,
      to: contactToEmail,
      replyTo: email,
      subject: `[Portfolio · ${safeHeaderTopic}] Message from ${safeHeaderName}`,
      text: [
        `New portfolio inquiry`,
        `Topic: ${topic}`,
        `Name: ${name}`,
        `Email: ${email}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #F6F3EC; padding: 32px 20px; color: #18181B;">
          <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E4DFD5; border-radius: 16px; overflow: hidden;">
            <div style="background: #7E4327; padding: 24px 28px; color: #FBF9F5;">
              <p style="margin: 0 0 6px; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #F2B495;">Portfolio Inquiry</p>
              <h1 style="margin: 0; font-size: 24px; font-weight: 500;">${safeTopicHtml}</h1>
            </div>
            <div style="padding: 28px;">
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
                <tr>
                  <td style="padding: 6px 0; color: #52525B; width: 90px;">From</td>
                  <td style="padding: 6px 0; font-weight: 600; color: #18181B;">${safeNameHtml}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #52525B;">Reply-To</td>
                  <td style="padding: 6px 0;"><a href="mailto:${safeEmailHtml}" style="color: #E26336; text-decoration: none;">${safeEmailHtml}</a></td>
                </tr>
              </table>
              <div style="border-top: 1px solid #EFECE4; padding-top: 18px;">
                <p style="margin: 0 0 8px; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #71717A;">Message</p>
                <p style="margin: 0; font-size: 15px; line-height: 1.65; color: #27272A;">${safeMessageHtml}</p>
              </div>
            </div>
          </div>
        </div>
      `,
    });

    // Polite auto-acknowledgment back to the sender (soft failure handling so main delivery remains acknowledged)
    try {
      await transporter.sendMail({
        from: `"Udit Soni" <${gmailUser}>`,
        to: email,
        subject: `Thanks for reaching out, ${safeHeaderName} — Udit Soni`,
        text: [
          `Hi ${name},`,
          ``,
          `Thank you for connecting via my portfolio regarding "${topic}". I've received your note and will get back to you shortly.`,
          ``,
          `Best regards,`,
          `Udit Soni`,
          `AI Engineer · Mumbai, India`,
        ].join("\n"),
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #F6F3EC; padding: 32px 20px; color: #18181B;">
            <div style="max-width: 560px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E4DFD5; border-radius: 16px; overflow: hidden;">
              <div style="background: #0E0E10; padding: 22px 28px; color: #FBF9F5;">
                <p style="margin: 0; font-size: 13px; letter-spacing: 0.04em;">Udit Soni <span style="color: #E26336;">●</span></p>
              </div>
              <div style="padding: 28px;">
                <p style="margin: 0 0 14px; font-size: 15px; line-height: 1.65;">Hi ${safeNameHtml},</p>
                <p style="margin: 0 0 14px; font-size: 15px; line-height: 1.65; color: #3F3F46;">
                  Thanks for reaching out regarding <strong>${safeTopicHtml}</strong>. Your message has arrived in my inbox, and I will follow up with you personally soon.
                </p>
                <p style="margin: 22px 0 0; font-size: 14px; color: #52525B;">
                  Warm regards,<br />
                  <strong style="color: #18181B;">Udit Soni</strong><br />
                  AI Engineer · Mumbai, India
                </p>
              </div>
            </div>
          </div>
        `,
      });
    } catch (ackError) {
      console.warn("Contact auto-acknowledgment email failed:", ackError);
    }

    return NextResponse.json({
      ok: true,
      previewMode: false,
      message: "Message sent! A confirmation note is on its way to your inbox.",
    });
  } catch (error) {
    console.error("Failed to send contact email via Gmail:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to send message right now. Please try emailing directly via Gmail.",
      },
      { status: 500 },
    );
  }
}
