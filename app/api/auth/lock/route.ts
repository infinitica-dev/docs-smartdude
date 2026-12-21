import { NextResponse } from 'next/server';
import { DOCS_SESSION_COOKIE, docsCookieOptions, expirePreviousDocsCookies } from '@/lib/auth.server';

export async function POST() {
  const response = NextResponse.json({ success: true });
  response.cookies.set(DOCS_SESSION_COOKIE, '', { ...docsCookieOptions, maxAge: 0 });
  expirePreviousDocsCookies(response);
  return response;
}
