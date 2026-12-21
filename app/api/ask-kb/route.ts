import { NextRequest, NextResponse } from 'next/server';
import { answerKbQuestion, KB_QUESTION_LIMIT } from '@/lib/kb-search';
import { DOCS_SESSION_COOKIE, hasDocsSession, isDocsSignInConfigured } from '@/lib/auth.server';

function reply(data: object, status = 200) {
  return NextResponse.json(data, { status, headers: { 'Cache-Control': 'private, no-store' } });
}

export async function POST(request: NextRequest) {
  if (!isDocsSignInConfigured()) {
    return reply({ error: 'unavailable' }, 503);
  }

  if (!hasDocsSession(request.cookies.get(DOCS_SESSION_COOKIE)?.value)) {
    return reply({ error: 'sign-in-required' }, 401);
  }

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
    return reply(await answerKbQuestion(question.trim()));
  } catch {
    return reply({ error: 'unavailable' }, 503);
  }
}
