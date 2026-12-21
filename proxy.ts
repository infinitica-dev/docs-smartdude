import { NextRequest, NextResponse } from 'next/server';
import { isMarkdownPreferred, rewritePath } from 'fumadocs-core/negotiation';
import { docsContentRoute, docsRoute } from '@/lib/shared';
import { DOCS_SESSION_COOKIE, hasDocsSession } from '@/lib/auth.server';

const { rewrite: rewriteDocs } = rewritePath(
  `${docsRoute}{/*path}`,
  `${docsContentRoute}{/*path}/content.md`,
);
const { rewrite: rewriteSuffix } = rewritePath(
  `${docsRoute}{/*path}.md`,
  `${docsContentRoute}{/*path}/content.md`,
);
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // The KB route verifies its own server-issued session and returns JSON auth errors.
  if (pathname === '/api/ask-kb') return NextResponse.next();
  const markdownPath = rewriteSuffix(pathname);

  // 1. Always-public routes — no auth required
  const isPublic =
    pathname === '/' ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api/auth') ||
    pathname === '/unlock' ||
    pathname === '/favicon.ico' ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml' ||
    pathname.startsWith('/og/');   // OG image generation

  if (!isPublic && !hasDocsSession(request.cookies.get(DOCS_SESSION_COOKIE)?.value)) {
    const unlockUrl = new URL('/unlock', request.url);
    if (!pathname.startsWith('/api/')) unlockUrl.searchParams.set('returnTo', pathname);
    return NextResponse.redirect(unlockUrl);
  }

  // 2. Fumadocs Content Negotiation (Markdown preferred)
  if (markdownPath) {
    return NextResponse.rewrite(new URL(markdownPath, request.nextUrl));
  }

  if (isMarkdownPreferred(request)) {
    const resultDocs = rewriteDocs(pathname);
    if (resultDocs) {
      return NextResponse.rewrite(new URL(resultDocs, request.nextUrl), {
        headers: { Vary: 'Accept' },
      });
    }
  }

  return NextResponse.next();
}

