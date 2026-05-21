import { z } from "zod";

const buckets = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string, limit = 8, windowMs = 60_000) {
  const now = Date.now();
  const current = buckets.get(key);
  if (!current || current.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1 };
  }

  current.count += 1;
  return { ok: current.count <= limit, remaining: Math.max(0, limit - current.count) };
}

export function sanitize(input: string) {
  return input.replace(/[<>"'`]/g, "").trim();
}

export const emailSchema = z
  .string()
  .email()
  .transform((value) => sanitize(value.toLowerCase()));

export function universityEmail(email: string) {
  return /@(msruas\.edu\.in|msramaiah\.edu\.in|ramaiah\.edu)$/i.test(email);
}
