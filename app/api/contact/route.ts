import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs"; // Nodemailer için edge değil

// Basit ve hafif rate-limit (aynı process ömründe)
const WINDOW_MS = 10 * 60 * 1000; // 10 dakika
const MAX_REQ = 8; // 10 dakikada 8 form
const hits = new Map<string, number[]>();

function rateLimit(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length <= MAX_REQ;
}

function isEmail(v: string) {
  return /^\S+@\S+\.\S+$/.test(v);
}

export async function POST(req: Request) {
  try {
    // IP tespiti (Vercel/Proxy arkasında)
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (!rateLimit(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const {
      name,
      email,
      company = "",
      phone = "",
      topic = "Sales",
      message,
      consent,
      // optional honeypot alanı desteklemek istersek formdan 'website' gönderebiliriz
      website = "",
    } = body ?? {};

    // Honeypot: bot doldurursa reddet
    if (typeof website === "string" && website.trim().length > 0) {
      return NextResponse.json({ ok: true }); // sessizce kabul et
    }

    // Validation
    const errors: Record<string, string> = {};
    if (!name || !String(name).trim()) errors.name = "Name is required.";
    if (!email || !isEmail(String(email))) errors.email = "Valid email required.";
    if (!message || !String(message).trim())
      errors.message = "Message is required.";
    if (!consent) errors.consent = "Consent is required (GDPR/KVKK).";
    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, errors }, { status: 400 });
    }

    // SMTP transporter (Gmail App Password önerilir)
    const host = process.env.SMTP_HOST || "smtp.gmail.com";
    const port = Number(process.env.SMTP_PORT || 465);
    const user = process.env.SMTP_USER!;
    const pass = process.env.SMTP_PASS!;
    const to =
      process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER || "you@example.com";

    if (!user || !pass) {
      return NextResponse.json(
        { ok: false, error: "SMTP credentials missing on server." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465, // Gmail 465 SSL
      auth: { user, pass },
    });

    // E-posta içeriği
    const subject = `[ENOCSI Contact] ${topic} — ${name}`;
    const text = [
      `Topic: ${topic}`,
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : "",
      phone ? `Phone: ${phone}` : "",
      "",
      "Message:",
      String(message),
      "",
      `IP: ${ip}`,
    ]
      .filter(Boolean)
      .join("\n");

    const html = `
      <div style="font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;line-height:1.6;color:#111;">
        <h2 style="margin:0 0 8px;">New Contact Message</h2>
        <p style="margin:0 0 16px;color:#555;">Topic: <b>${escapeHtml(topic)}</b></p>
        <table style="border-collapse:collapse;width:100%;max-width:640px">
          ${row("Name", name)}
          ${row("Email", email)}
          ${company ? row("Company", company) : ""}
          ${phone ? row("Phone", phone) : ""}
          ${row("Consent", consent ? "Yes" : "No")}
          ${row("IP", ip)}
        </table>
        <h3 style="margin:24px 0 8px;">Message</h3>
        <div style="white-space:pre-wrap;border:1px solid #eee;padding:12px;border-radius:8px;background:#fafafa">
          ${escapeHtml(String(message))}
        </div>
      </div>
    `;

    const info = await transporter.sendMail({
      from: `"ENOCSI Contact" <${user}>`, // Gmail, "from" alanında user'ı ister
      to,
      replyTo: email, // Cevaplamak için
      subject,
      text,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    // console.error(err);
    return NextResponse.json(
      { ok: false, error: "Mailer failed." },
      { status: 500 }
    );
  }
}

function row(k: string, v: string) {
  return `
    <tr>
      <td style="padding:6px 8px;border:1px solid #eee;background:#fbfbfb;width:160px;"><b>${escapeHtml(
        k
      )}</b></td>
      <td style="padding:6px 8px;border:1px solid #eee;">${escapeHtml(v)}</td>
    </tr>
  `;
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
