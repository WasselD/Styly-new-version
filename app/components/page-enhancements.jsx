'use client';

import { useEffect } from 'react';

const RATE_LIMIT_KEY = 'styly_contact_submissions';
const RATE_WINDOW_MS = 5 * 60 * 1000;
const RATE_MAX_SENDS = 3;
const RATE_COOLDOWN_MS = 30 * 1000;

const fields = [
  ['cf-name', 'err-name', 'First name'],
  ['cf-surname', 'err-surname', 'Last name'],
  ['cf-email', 'err-email', 'Email address'],
  ['cf-message', 'err-message', 'Message'],
];

function stampFormLoadTime() {
  const el = document.getElementById('formLoadedAt');
  if (el && !el.value) {
    el.value = String(Date.now());
  }
}

function checkClientRateLimit() {
  try {
    const now = Date.now();
    const raw = localStorage.getItem(RATE_LIMIT_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    const recent = Array.isArray(parsed)
      ? parsed.filter((t) => typeof t === 'number' && now - t < RATE_WINDOW_MS)
      : [];

    if (recent.length > 0) {
      const sinceLast = now - recent[recent.length - 1];
      if (sinceLast < RATE_COOLDOWN_MS) {
        const waitSec = Math.ceil((RATE_COOLDOWN_MS - sinceLast) / 1000);
        return {
          allowed: false,
          reason: `Please wait ${waitSec}s before sending another message.`,
        };
      }
    }

    if (recent.length >= RATE_MAX_SENDS) {
      return {
        allowed: false,
        reason: 'Too many messages sent. Please try again in a few minutes.',
      };
    }

    return { allowed: true, recent };
  } catch {
    return { allowed: true, recent: [] };
  }
}

function recordClientSubmission(recent) {
  try {
    const updated = [...recent, Date.now()];
    localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
}

function updateMessageLength(event) {
  if (event.target.id !== 'cf-message') return;
  const count = document.getElementById('charCount');
  if (count) count.textContent = String(event.target.value.length);
}

function validateContactForm() {
  let valid = true;

  for (const [inputId, errorId, label] of fields) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    if (!input || !error) continue;

    const value = input.value.trim();
    let message = '';
    if (!value) message = `${label} is required.`;
    else if (
      inputId === 'cf-email' &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
    ) {
      message = 'Please enter a valid email address.';
    } else if (inputId === 'cf-message' && value.length < 10) {
      message = 'Message must be at least 10 characters.';
    } else if (
      inputId !== 'cf-email' &&
      inputId !== 'cf-message' &&
      value.length < 3
    ) {
      message = `${label} must be at least 3 characters.`;
    }

    error.textContent = message;
    input.classList.toggle('border-rose-500', Boolean(message));
    if (message) valid = false;
  }

  return valid;
}

function showToast(message) {
  let toast = document.getElementById('contactToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'contactToast';
    toast.className = 'c-toast';
    toast.setAttribute('role', 'status');
    document.body.append(toast);
  }

  toast.textContent = message;
  toast.classList.remove('hide');
  toast.classList.add('show');
  setTimeout(() => toast.classList.replace('show', 'hide'), 4500);
}

async function submitContactForm(event) {
  const form = event.target;
  if (form.id !== 'contactForm') return;

  event.preventDefault();
  if (!validateContactForm()) return;

  const rateCheck = checkClientRateLimit();
  if (!rateCheck.allowed) {
    showToast(rateCheck.reason);
    return;
  }

  const button = document.getElementById('submitBtn');
  const buttonText = document.getElementById('submitText');
  const sentAt = document.getElementById('sentAt');
  const loadedAtEl = document.getElementById('formLoadedAt');
  const count = document.getElementById('charCount');

  button.disabled = true;
  if (buttonText) buttonText.textContent = 'Sending…';
  if (sentAt) {
    sentAt.value = new Date().toLocaleString('en-TN', {
      timeZone: 'Africa/Tunis',
    });
  }

  const formData = new FormData(form);
  const payload = {
    first_name: String(formData.get('first_name') || ''),
    last_name: String(formData.get('last_name') || ''),
    email: String(formData.get('email') || ''),
    message: String(formData.get('message') || ''),
    _honey: String(formData.get('_honey') || ''),
    sent_at: String(formData.get('sent_at') || ''),
    form_loaded_at: Number(loadedAtEl?.value || 0),
  };

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.ok) {
      throw new Error(
        result.error || 'Something went wrong. Please email support@styly.tn.',
      );
    }

    recordClientSubmission(rateCheck.recent);
    form.reset();
    if (loadedAtEl) loadedAtEl.value = String(Date.now());
    if (count) count.textContent = '0';
    showToast('Message sent! We’ll reply within 24 hours.');
  } catch (err) {
    showToast(
      err instanceof Error && err.message
        ? err.message
        : 'Something went wrong. Please email support@styly.tn.',
    );
  } finally {
    button.disabled = false;
    if (buttonText) buttonText.textContent = 'Send message';
  }
}

export default function PageEnhancements() {
  useEffect(() => {
    stampFormLoadTime();
    const observer = new MutationObserver(() => stampFormLoadTime());
    observer.observe(document.body, { childList: true, subtree: true });

    document.addEventListener('input', updateMessageLength);
    document.addEventListener('submit', submitContactForm);

    return () => {
      observer.disconnect();
      document.removeEventListener('input', updateMessageLength);
      document.removeEventListener('submit', submitContactForm);
    };
  }, []);

  return null;
}
