import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type { NextResponse } from 'next/server';

export const DOCS_SESSION_COOKIE = 'sd_docs_session';
export const DOCS_SESSION_MAX_AGE = 7 * 24 * 60 * 60;

export const docsCookieOptions = {
  path: '/',
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
} as const;

const previousCookies = ['sd_docs_role', 'sd_docs_kb_session'];

function credentials() {
  const password = process.env.DOCS_SHARED_PASSWORD?.trim();
  const secret = process.env.DOCS_KB_SESSION_SECRET;
  if (!password || !secret || Buffer.byteLength(secret) < 32) return null;
  return { password, secret };
}

export function isDocsSignInConfigured() {
  return credentials() !== null;
}

function digest(text: string) {
  return createHash('sha256').update(text).digest();
}

function sign(expiry: string, config: NonNullable<ReturnType<typeof credentials>>) {
  return createHmac('sha256', config.secret)
    .update('smartdude.docs.session.v1')
    .update(digest(config.password))
    .update(expiry)
    .digest('base64url');
}

export function signInToDocs(password: string) {
  const config = credentials();
  if (!config || !timingSafeEqual(digest(password.trim()), digest(config.password))) return null;

  const expires = String(Math.floor(Date.now() / 1000) + DOCS_SESSION_MAX_AGE);
  return `${expires}.${sign(expires, config)}`;
}

export function hasDocsSession(value?: string) {
  const config = credentials();
  if (!value || !config) return false;

  const match = /^(\d+)\.([\w-]{43})$/.exec(value);
  if (!match) return false;

  const [, expiry, signature] = match;
  const expires = Number(expiry);
  const now = Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(expires) || expires <= now || expires > now + DOCS_SESSION_MAX_AGE) return false;

  return timingSafeEqual(Buffer.from(signature), Buffer.from(sign(expiry, config)));
}

export function expirePreviousDocsCookies(response: NextResponse) {
  for (const cookie of previousCookies) response.cookies.set(cookie, '', { ...docsCookieOptions, maxAge: 0 });
}
