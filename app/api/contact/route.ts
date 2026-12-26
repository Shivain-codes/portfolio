// Receives the "Get in touch" form and emails it to the site owner via Resend.
// Secrets come from environment variables only: RESEND_API_KEY, CONTACT_TO_EMAIL.

const MAX = { name: 100, email: 200, short: 200, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Light in-memory rate limit (per server instance): 5 messages / 10 min / IP.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors leave this hidden field empty. Pretend success for bots.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return Response.json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return Response.json({ error: "Too many messages. Please try again later." }, { status: 429 });
  }

  const name = clean(body.name, MAX.name);
  const email = clean(body.email, MAX.email);
  const reason = clean(body.reason, MAX.short) || "Say hello";
  const message = typeof body.message === "string" ? body.message.trim().slice(0, MAX.message) : "";
  if (!name || !EMAIL_RE.test(email) || !message) {
    return Response.json({ error: "Please fill in your name, a valid email, and a message." }, { status: 400 });
  }

  const extras = ["School or organization", "Role", "Area of interest", "Project or topic"]
    .map((label) => [label, clean(body[label], MAX.short)] as const)
    .filter(([, value]) => value);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
    return Response.json({ error: "Messaging is temporarily unavailable." }, { status: 503 });
  }

  const text = [message, "", `From: ${name} <${email}>`, ...extras.map(([l, v]) => `${l}: ${v}`)].join("\n");
  const html = `<p style="white-space:pre-wrap">${esc(message)}</p><hr><p><b>${esc(name)}</b> &lt;${esc(email)}&gt;</p>${extras
    .map(([l, v]) => `<p>${esc(l)}: ${esc(v)}</p>`)
    .join("")}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `[Portfolio] ${reason} — ${name}`,
      text,
      html,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text().catch(() => ""));
    return Response.json({ error: "Could not send your message. Please try again." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
