import { NextRequest, NextResponse } from 'next/server';
import { DOCS_SESSION_COOKIE, DOCS_SESSION_MAX_AGE, docsCookieOptions, expirePreviousDocsCookies, isDocsSignInConfigured, signInToDocs } from '@/lib/auth.server';

export async function POST(request: NextRequest) {
  let password: unknown;
  try {
    password = (await request.json())?.password;
  } catch {
    return NextResponse.json({ error: 'Enter the shared passkey.' }, { status: 400 });
  }

  if (typeof password !== 'string' || !password.trim() || password.length > 512) {
    return NextResponse.json({ error: 'Enter the shared passkey.' }, { status: 400 });
  }

  if (!isDocsSignInConfigured()) {
    return NextResponse.json({ error: 'Documentation sign-in is unavailable.' }, { status: 503 });
  }

  const session = signInToDocs(password);
  if (!session) {
    return NextResponse.json({ error: 'Invalid passkey.' }, { status: 401 });
  }

  const response = NextResponse.json({ success: true }, { headers: { 'Cache-Control': 'private, no-store' } });
  response.cookies.set(DOCS_SESSION_COOKIE, session, { ...docsCookieOptions, maxAge: DOCS_SESSION_MAX_AGE });
  expirePreviousDocsCookies(response);
  return response;
}
