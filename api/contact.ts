/**
 * POST /api/contact  (Vercel Function)
 * Emails contact-form messages to Chisomo through Resend (https://resend.com).
 *
 * Environment variables (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY      required. Never prefix with VITE_ (that would expose it in the browser).
 *   CONTACT_TO_EMAIL    optional. Defaults to kachizo95@gmail.com. Without a verified domain,
 *                       Resend only delivers to the email address of your Resend account.
 *   CONTACT_FROM_EMAIL  optional. Defaults to "Portfolio <onboarding@resend.dev>".
 *                       Change it once you verify your own domain in Resend.
 */

declare const process: { env: Record<string, string | undefined> };

const TO = process.env.CONTACT_TO_EMAIL || 'kachizo95@gmail.com';
const FROM = process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort rate limit: 5 messages per IP per hour, per warm function instance.
const hits = new Map<string, number[]>();
const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }

  const str = (k: string, max: number) => (typeof data[k] === 'string' ? (data[k] as string).trim().slice(0, max) : '');
  const name = str('name', 120);
  const email = str('email', 200);
  const message = str('message', 5000);
  const need = str('need', 80) || 'General enquiry';
  const company = str('company', 200); // honeypot

  // Bots fill the hidden field: pretend it worked, send nothing.
  if (company) return json({ ok: true });

  if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 10) {
    return json({ error: 'Please check your name, email and message.' }, 400);
  }

  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) return json({ error: 'Too many messages in a short time. Please try again later.' }, 429);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return json({ error: 'The contact form is not configured yet.' }, 500);

  const html = `
    <div style="font-family:system-ui,sans-serif;max-width:560px;color:#0B1A4F">
      <h2 style="margin:0 0 4px">New message from your portfolio</h2>
      <p style="margin:0 0 20px;color:#56628C">${escape(need)}</p>
      <p style="margin:0"><strong>${escape(name)}</strong> &lt;${escape(email)}&gt;</p>
      <div style="margin-top:16px;padding:16px;border-radius:12px;background:#F2F5FF;white-space:pre-wrap">${escape(message)}</div>
      <p style="margin-top:20px;font-size:13px;color:#56628C">Reply to this email to answer ${escape(name)} directly.</p>
    </div>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: email,
      subject: `Portfolio: ${need} (from ${name})`,
      html,
      text: `${need}\n\nFrom: ${name} <${email}>\n\n${message}`,
    }),
  });

  if (!res.ok) {
    console.error('Resend error', res.status, await res.text().catch(() => ''));
    return json({ error: 'Your message could not be sent right now.' }, 502);
  }
  return json({ ok: true });
}
