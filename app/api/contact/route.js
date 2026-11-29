import { NextResponse } from 'next/server';

const WINDOW_MS = 5 * 60 * 1000; // 5 minutes
const MAX_REQUESTS_PER_WINDOW = 3;
const MIN_COOLDOWN_MS = 30 * 1000; // 30 seconds between submissions
const MIN_FORM_FILL_MS = 2000; // 2 seconds minimum human fill time

// In-memory sliding window store per IP
const rateLimitStore = new Map();

function cleanupRateLimitStore(now) {
  if (rateLimitStore.size < 500) return;
  for (const [ip, timestamps] of rateLimitStore.entries()) {
    const recent = timestamps.filter((t) => now - t < WINDOW_MS);
    if (recent.length === 0) {
      rateLimitStore.delete(ip);
    } else {
      rateLimitStore.set(ip, recent);
    }
  }
}

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

function sanitizeText(value) {
  return String(value ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim();
}

function isSameOrigin(request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host) return true;
  try {
    const originHost = new URL(origin).host;
    return originHost === host;
  } catch {
    return false;
  }
}

export async function POST(request) {
  const now = Date.now();
  cleanupRateLimitStore(now);

  if (!isSameOrigin(request)) {
    return NextResponse.json(
      { ok: false, error: 'Forbidden origin.' },
      { status: 403 },
    );
  }

  const ip = getClientIp(request);
  const existing = (rateLimitStore.get(ip) || []).filter(
    (t) => now - t < WINDOW_MS,
  );

  if (existing.length > 0) {
    const lastAttempt = existing[existing.length - 1];
    const sinceLast = now - lastAttempt;
    if (sinceLast < MIN_COOLDOWN_MS) {
      const retryAfter = Math.ceil((MIN_COOLDOWN_MS - sinceLast) / 1000);
      return NextResponse.json(
        {
          ok: false,
          error: `Please wait ${retryAfter}s before sending another message.`,
        },
        {
          status: 429,
          headers: { 'Retry-After': String(retryAfter) },
        },
      );
    }
  }

  if (existing.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = existing[0];
    const retryAfter = Math.ceil((WINDOW_MS - (now - oldest)) / 1000);
    return NextResponse.json(
      {
        ok: false,
        error: 'Too many messages sent. Please try again in a few minutes.',
      },
      {
        status: 429,
        headers: { 'Retry-After': String(retryAfter) },
      },
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 },
    );
  }

  // Honeypot check: silently accept to avoid tipping off bots
  if (typeof body._honey === 'string' && body._honey.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  // Anti-bot timing check
  const loadedAt = Number(body.form_loaded_at);
  if (
    !Number.isFinite(loadedAt) ||
    now - loadedAt < MIN_FORM_FILL_MS ||
    loadedAt > now + 60_000
  ) {
    return NextResponse.json(
      { ok: false, error: 'Please take a moment before submitting the form.' },
      { status: 400 },
    );
  }

  const firstName = sanitizeText(body.first_name);
  const lastName = sanitizeText(body.last_name);
  const email = sanitizeText(body.email).replace(/[\r\n]/g, '');
  const message = sanitizeText(body.message);
  const sentAt = sanitizeText(body.sent_at).slice(0, 80);

  if (firstName.length < 3 || firstName.length > 50) {
    return NextResponse.json(
      { ok: false, error: 'First name must be between 3 and 50 characters.' },
      { status: 400 },
    );
  }

  if (lastName.length < 3 || lastName.length > 50) {
    return NextResponse.json(
      { ok: false, error: 'Last name must be between 3 and 50 characters.' },
      { status: 400 },
    );
  }

  if (
    email.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
  ) {
    return NextResponse.json(
      { ok: false, error: 'Please enter a valid email address.' },
      { status: 400 },
    );
  }

  if (message.length < 10 || message.length > 2000) {
    return NextResponse.json(
      { ok: false, error: 'Message must be between 10 and 2000 characters.' },
      { status: 400 },
    );
  }

  // Record attempt against rate limit before forwarding
  existing.push(now);
  rateLimitStore.set(ip, existing);

  try {
    const formData = new FormData();
    formData.append('_subject', 'New message — Styly Contact');
    formData.append('_captcha', 'false');
    formData.append('first_name', firstName);
    formData.append('last_name', lastName);
    formData.append('email', email);
    formData.append('message', message);
    if (sentAt) formData.append('sent_at', sentAt);

    const upstream = await fetch(
      'https://formsubmit.co/ajax/contact@styly.tn',
      {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      },
    );

    if (!upstream.ok) {
      throw new Error('Upstream mail service error');
    }

    const result = await upstream.json();
    if (result.success !== 'true' && result.success !== true) {
      throw new Error('Upstream mail service rejected submission');
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: 'Unable to send right now. Please email support@styly.tn.',
      },
      { status: 502 },
    );
  }
}
