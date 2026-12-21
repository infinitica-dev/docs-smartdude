'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import type { KbAnswer } from '@/lib/kb-search';

type Result = KbAnswer | { error: string };

export function KbQuestionBox({
  suggestions,
  limit,
  signInHref,
}: {
  suggestions: string[];
  limit: number;
  signInHref: string;
}) {
  const [question, setQuestion] = useState('');
  const [result, setResult] = useState<Result>();
  const [loading, setLoading] = useState(false);

  async function submit(value: string) {
    const query = value.trim();
    if (!query || loading) return;

    setQuestion(query);
    setResult(undefined);
    setLoading(true);

    try {
      const response = await fetch('/api/ask-kb', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: query }),
        cache: 'no-store',
      });
      const data: Result = await response.json();
      setResult(data);
    } catch {
      setResult({ error: 'unavailable' });
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submit(question);
  }

  return (
    <div className="not-prose space-y-5">
      <form onSubmit={onSubmit} className="space-y-2">
        <label htmlFor="kb-question" className="block text-sm font-medium">Your question</label>
        <div className="flex flex-wrap gap-2">
          <input
            id="kb-question"
            type="text"
            value={question}
            onChange={event => setQuestion(event.target.value)}
            maxLength={limit}
            required
            className="min-w-0 basis-56 grow rounded-lg border bg-fd-background px-3 py-2"
            placeholder="What happens after Persona clears identity?"
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="rounded-lg bg-fd-primary px-4 py-2 text-sm font-medium text-fd-primary-foreground disabled:opacity-50"
          >
            Find answers
          </button>
        </div>
      </form>

      <section aria-label="Suggested questions" className="space-y-2">
        <h2 className="text-sm font-medium">Suggested questions</h2>
        <ul className="flex flex-wrap gap-2">
          {suggestions.map(suggestion => (
            <li key={suggestion}>
              <button
                type="button"
                onClick={() => void submit(suggestion)}
                disabled={loading}
                className="rounded-lg border px-3 py-2 text-start text-sm hover:bg-fd-accent disabled:opacity-50"
              >
                {suggestion}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section aria-live="polite" aria-atomic="true" aria-busy={loading} className="space-y-3">
        {loading && <p>Searching the knowledge base…</p>}
        {result && 'error' in result && (
          result.error === 'sign-in-required' ? (
            <p><Link className="underline" href={signInHref}>Sign in with your team passkey</Link> to use Ask the KB.</p>
          ) : result.error === 'invalid-question' ? (
            <p>Enter a question up to {limit} characters long.</p>
          ) : result.error === 'access-denied' ? (
            <p>Your docs role does not have access to Ask the KB.</p>
          ) : (
            <p>Ask the KB is currently unavailable. You can still <Link className="underline" href="/docs/prd/knowledge-base">browse the knowledge base</Link> or use docs search.</p>
          )
        )}
        {result && 'kind' in result && (
          result.kind === 'no-match' ? (
            <p>No clear answer was found in the current KB. Try a flow or requirement ID, use docs search, or <Link className="underline" href="/docs/prd/knowledge-base">browse the knowledge base</Link>.</p>
          ) : (
            <>
              <h2 className="font-medium">{result.kind === 'faq' ? 'Answer from the KB' : 'Matching excerpts'}</h2>
              <ul className="space-y-3">
                {result.excerpts.map(excerpt => (
                  <li key={excerpt.url} className="space-y-2 rounded-lg border bg-fd-card p-4">
                    <p className="whitespace-pre-line text-sm leading-relaxed">{excerpt.text}</p>
                    <Link href={excerpt.url} className="inline-block text-sm underline">
                      {excerpt.title}{excerpt.section ? ` · ${excerpt.section}` : ''}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )
        )}
      </section>
    </div>
  );
}
