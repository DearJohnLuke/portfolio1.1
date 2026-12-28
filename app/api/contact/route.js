import { NextResponse } from "next/server";
import { validateContact, CONTACT_TO } from "@/lib/contact";

// POST /api/contact — sends the portfolio contact form to Jean-Luc by e-mail (Resend).
// Env:
//   RESEND_API_KEY  required; without it the API answers 503 and the page offers the visitor's mail app instead
//   CONTACT_FROM    sender on a domain verified in Resend (default: Portfolio <portfolio@robust-code.com>)
//   CONTACT_TO      recipient (default: jeanlucluzemba@robust-code.com)

export const dynamic = "force-dynamic";

const SERVICE_NAMES = {
  ai: "AI agents & GenAI",
  web: "Web & mobile apps",
  data: "Data analytics & BI",
  it: "IT project management",
  security: "Cybersecurity",
};

// At most 5 messages per address per 10 minutes (per server instance; the honeypot does the rest).
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Bots: hidden "website" field filled, or form sent less than 3 s after the page opened.
  // They get a normal answer so they do not retry, but nothing is sent.
  const startedAt = Number(body?.startedAt);
  const human = Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt >= 3000;
  if (body?.website || !human) return NextResponse.json({ ok: true });

  const { data, errors } = validateContact(body);
  if (errors.length) return NextResponse.json({ ok: false, error: "invalid", fields: errors }, { status: 400 });

  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });

  const name = `${data.firstname} ${data.lastname}`.trim();
  const service = SERVICE_NAMES[data.service] || "—";
  const lang = ["en", "fr", "nl"].includes(body.locale) ? body.locale.toUpperCase() : "?";
  const rows = [
    ["Name", name],
    ["Email", data.email],
    ["Phone", data.phone || "—"],
    ["Service", service],
    ["Site language", lang],
  ];

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${data.message}\n\n— jeanlucluzemba.tech contact form. Reply to this e-mail to answer ${name}.`;
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;color:#111">
<table style="border-collapse:collapse;margin-bottom:16px">${rows
    .map(([k, v]) => `<tr><td style="padding:2px 16px 2px 0;color:#666">${k}</td><td>${esc(v)}</td></tr>`)
    .join("")}</table>
<div style="white-space:pre-wrap;border-left:3px solid #00ff99;padding-left:12px">${esc(data.message)}</div>
<p style="color:#888;font-size:13px;margin-top:24px">jeanlucluzemba.tech contact form. Reply to this e-mail to answer ${esc(name)}.</p></div>`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio Jean-Luc Luzemba <portfolio@robust-code.com>",
        to: [process.env.CONTACT_TO || CONTACT_TO],
        reply_to: data.email,
        subject: `Portfolio — ${name} — ${service}`,
        text,
        html,
      }),
    });
    if (!r.ok) {
      console.error("contact: resend error", r.status, await r.text().catch(() => ""));
      return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("contact: resend error", err.message);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
