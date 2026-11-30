/**
 * Shared input validation & sanitization for server actions.
 *
 * Rate limiting: Uses Upstash Redis when UPSTASH_REDIS_REST_URL is set,
 * otherwise falls back to in-memory (single-instance only).
 */

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_SUBJECT_LENGTH = 200;
const MAX_MESSAGE_LENGTH = 5000;

/** Strip characters that could be used for email header injection. */
export function sanitize(input: string): string {
  return input.replace(/[\r\n\x00]/g, "").trim();
}

/** Truncate a string to a max length. */
export function truncate(input: string, max: number): string {
  return input.length > max ? input.slice(0, max) : input;
}

/** Validate and sanitize a name field. */
export function validateName(raw: string): { valid: boolean; value: string; error?: string } {
  const value = truncate(sanitize(raw), MAX_NAME_LENGTH);
  if (!value) return { valid: false, value, error: "Name is required." };
  return { valid: true, value };
}

/** Validate and sanitize an email field. */
export function validateEmail(raw: string): { valid: boolean; value: string; error?: string } {
  const value = truncate(sanitize(raw), MAX_EMAIL_LENGTH).toLowerCase();
  if (!value) return { valid: false, value, error: "Email is required." };
  if (!EMAIL_REGEX.test(value)) return { valid: false, value, error: "Invalid email format." };
  return { valid: true, value };
}

/** Validate a subject/meeting-type string. */
export function validateSubject(raw: string): { valid: boolean; value: string; error?: string } {
  const value = truncate(sanitize(raw), MAX_SUBJECT_LENGTH);
  if (!value) return { valid: false, value, error: "Subject is required." };
  return { valid: true, value };
}

/** Validate a message/note field. */
export function validateMessage(raw: string, required = true): { valid: boolean; value: string; error?: string } {
  const value = truncate(sanitize(raw), MAX_MESSAGE_LENGTH);
  if (required && !value) return { valid: false, value, error: "Message is required." };
  return { valid: true, value };
}

// ---------------------------------------------------------------------------
// Rate limiting — Upstash Redis (production) or in-memory (dev/fallback)
// ---------------------------------------------------------------------------

let ratelimitContact: Ratelimit | null = null;
let ratelimitAssistant: Ratelimit | null = null;

if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
  const redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
  });

  ratelimitContact = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, "60 s"),
    prefix: "rl:contact",
  });

  ratelimitAssistant = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(10, "60 s"),
    prefix: "rl:assistant",
  });
}

// In-memory fallback for dev / single-instance
const memoryMap = new Map<string, { count: number; resetAt: number }>();

function memoryRateLimit(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = memoryMap.get(key);

  if (!entry || now > entry.resetAt) {
    memoryMap.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= max) return false;
  entry.count++;
  return true;
}

const RATE_LIMITS = {
  contact: { limiter: () => ratelimitContact, max: 5 },
  assistant: { limiter: () => ratelimitAssistant, max: 10 },
} as const;

export async function checkRateLimit(
  type: keyof typeof RATE_LIMITS,
  identifier: string
): Promise<{ allowed: boolean }> {
  // Use Upstash if configured
  const config = RATE_LIMITS[type];
  const limiter = config.limiter();
  if (limiter) {
    const result = await limiter.limit(identifier);
    return { allowed: result.success };
  }

  // In-memory fallback
  return { allowed: memoryRateLimit(`${type}:${identifier}`, config.max, 60_000) };
}
