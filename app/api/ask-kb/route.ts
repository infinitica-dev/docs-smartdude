import { NextRequest, NextResponse } from 'next/server';
import { answerKbQuestion, KB_ASK_PATH, KB_QUESTION_LIMIT } from '@/lib/kb-search';
import { isKbSessionConfigured, KB_SESSION_COOKIE, readKbSession } from '@/lib/kb-session';
import { isPathAllowedForRole } from '@/lib/auth';

function reply(data: object, status = 200) {
  return NextResponse.json(data, { status, headers: { 'Cache-Control': 'private, no-store' } });
}

export async function POST(request: NextRequest) {
  if (!isKbSessionConfigured()) {
    return reply({ error: 'unavailable' }, 503);
  }

  const role = readKbSession(request.cookies.get(KB_SESSION_COOKIE)?.value);
  if (!role) return reply({ error: 'sign-in-required' }, 401);
  if (!isPathAllowedForRole(KB_ASK_PATH, role)) return reply({ error: 'access-denied' }, 403);

  let question: unknown;
  try {
    const body = await request.text();
    if (body.length > 4096) return reply({ error: 'invalid-question' }, 400);
    question = JSON.parse(body)?.question;
  } catch {
    return reply({ error: 'invalid-question' }, 400);
  }

  if (typeof question !== 'string' || !question.trim() || question.trim().length > KB_QUESTION_LIMIT) {
    return reply({ error: 'invalid-question' }, 400);
  }

  try {
    return reply(await answerKbQuestion(question.trim(), role));
  } catch {
    return reply({ error: 'unavailable' }, 503);
  }
}
