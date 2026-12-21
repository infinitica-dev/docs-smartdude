import { isPathAllowedForRole, type TeamRole } from './auth';
import { expandDocsMarkdown, source } from './source';

export const KB_ASK_PATH = '/docs/prd/knowledge-base/ask';
export const KB_QUESTION_LIMIT = 300;

export interface KbExcerpt {
  url: string;
  title: string;
  section?: string;
  text: string;
}

export interface KbAnswer {
  kind: 'faq' | 'matches' | 'no-match';
  excerpts: KbExcerpt[];
}

const accessRules = '/docs/prd/overview/release-scope-and-access-rules#independent-access-rules';

const faqs = [
  {
    question: 'Do candidates need GitHub to sign up?',
    aliases: ['github signup', 'github onboarding', 'github join', 'github register'],
    url: accessRules,
    marker: 'GitHub, identity review and projects do not block entry.',
  },
  {
    question: 'Can a candidate apply after Persona clears their identity?',
    aliases: ['persona apply', 'persona approval', 'persona cleared', 'identity apply', 'pending review apply', 'a01'],
    url: '/docs/prd/candidate/c8',
    marker: 'Try a direct Apply link after Persona clearance',
  },
  {
    question: 'What happens when a candidate withdraws an application?',
    aliases: ['withdraw application', 'withdraw candidate', 'withdraw fitment', 'a04'],
    url: '/docs/prd/candidate/application-states-and-job-specific-prompts#submission-history-and-withdrawal',
    marker: 'A04 Withdrawal',
  },
  {
    question: 'How long does the hiring campaign last?',
    aliases: ['campaign long', 'campaign duration', 'campaign seven day', 'campaign 168 hour', 'campaign last'],
    url: '/docs/prd/company/b3',
    marker: 'Monday 10 am to next Monday 10 am is 168 hours.',
  },
  {
    question: 'Who can see a masked shortlist?',
    aliases: ['masked shortlist see', 'masked shortlist access', 'view shortlist', 'shortlist authorized', 'masked card'],
    url: '/docs/prd/company/b5',
    marker: 'Only an authorized, authenticated recipient may open cards.',
  },
  {
    question: 'When can an employer see candidate contact details?',
    aliases: ['contact details employer', 'release contact', 'contact sharing', 'unmask contact'],
    url: '/docs/prd/company/b8',
    marker: 'Recheck both acceptances, active sharing permission',
  },
];

export const suggestedKbQuestions = faqs.map(({ question }) => question);

const ignored = new Set(
  'a an the about after am and are as at be before by can could did do does for from had has have how i if in is it me of on once or our should so that their them these they this to us was were what when where which who why will with would you your happen happens'.split(' '),
);

const wordForms: Record<string, string> = {
  applicants: 'candidate',
  application: 'apply',
  applications: 'apply',
  applied: 'apply',
  applies: 'apply',
  applying: 'apply',
  clear: 'cleared',
  clearance: 'cleared',
  clears: 'cleared',
  companies: 'employer',
  company: 'employer',
  coverage: 'score',
  days: 'day',
  hours: 'hour',
  joining: 'join',
  registration: 'register',
  scored: 'score',
  scoring: 'score',
  viewed: 'view',
  withdrawing: 'withdraw',
  withdrawal: 'withdraw',
  withdrawn: 'withdraw',
  released: 'release',
};

function words(text: string) {
  const normalized = text.toLowerCase().replace(/sign[\s-]+up/g, 'signup');
  return new Set((normalized.match(/[\p{L}\p{N}]+/gu) ?? [])
    .filter(word => word.length > 1 && !ignored.has(word))
    .map(word => wordForms[word] ?? (word.length > 4 && word.endsWith('s') && !word.endsWith('ss') ? word.slice(0, -1) : word)));
}

function plainText(markdown: string) {
  return markdown
    .replace(/!?\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/<[^>]*>/g, '')
    .replace(/\*\*|\x60|__/g, '')
    .replace(/^\s*(?:[-*]|\d+\.)\s+/gm, '')
    .trim();
}

interface Passage extends KbExcerpt {
  pageUrl: string;
  headingWords: Set<string>;
  bodyWords: Set<string>;
}

function extractPassages(pageUrl: string, title: string, markdown: string): Passage[] {
  const sections: Passage[] = [];
  let section: string | undefined;
  let url = pageUrl;

  function add(text: string) {
    if (text.length < 24 || text.length > 1200) return;
    sections.push({
      url, title, section, text, pageUrl,
      headingWords: words(`${pageUrl.replaceAll('/', ' ')} ${title} ${section ?? ''}`),
      bodyWords: words(text),
    });
  }

  for (const block of markdown.split(/\n\s*\n/)) {
    const lines = block.trim().split('\n');
    const heading = lines[0].match(/^#{1,6}\s+(.+?)(?:\s+\[#([^\]]+)\])?$/);
    if (heading) {
      section = plainText(heading[1]);
      url = heading[2] ? `${pageUrl}#${heading[2]}` : pageUrl;
      lines.shift();
    }

    const body = lines.join('\n').trim();
    if (!body || /^\s*<|\/archive\/|^\[Back to journey index\]|^\[Original PRD v1\.3 diagram\]/.test(body)) continue;
    if (lines.length > 2 && lines[0].startsWith('|') && /^\|[\s|:-]+$/.test(lines[1])) {
      const cells = (line: string) => line.trim().slice(1, -1).split('|').map(plainText);
      const labels = cells(lines[0]);
      for (const row of lines.slice(2)) {
        if (!row.trimStart().startsWith('|')) continue;
        add(cells(row).map((cell, index) => labels[index] ? `${labels[index]}: ${cell}` : cell).join('\n'));
      }
    } else {
      add(plainText(body));
    }
  }

  return sections;
}

let index: Promise<Passage[]> | undefined;

function getPassages() {
  if (!index) {
    const pages = source.getPages().filter(page =>
      (page.url === '/docs' || page.url.startsWith('/docs/prd/')) && page.url !== KB_ASK_PATH,
    );
    index = Promise.all(pages.map(async page => extractPassages(
      page.url,
      page.data.title,
      expandDocsMarkdown(await page.data.getText('processed'), { includeWireframes: false }),
    ))).then(entries => entries.flat()).catch(error => {
      index = undefined;
      throw error;
    });
  }
  return index;
}

function excerpt({ url, title, section, text }: Passage): KbExcerpt {
  return { url, title, section, text };
}

function faqScore(question: string, terms: Set<string>, faq: (typeof faqs)[number]) {
  const exact = faq.question.toLowerCase().replace(/\?$/, '');
  if (exact === question.toLowerCase().replace(/\?$/, '')) return 100;

  return Math.max(0, ...faq.aliases.map(alias => {
    const tokens = [...words(alias)];
    const hasAlias = tokens.every(term => terms.has(term));
    const enoughCoverage = terms.size <= tokens.length * 2 + 1;
    return hasAlias && enoughCoverage ? tokens.length : 0;
  }));
}

export async function answerKbQuestion(question: string, role: TeamRole): Promise<KbAnswer> {
  const terms = words(question);
  if (!terms.size) return { kind: 'no-match', excerpts: [] };

  const allowed = (await getPassages()).filter(entry => isPathAllowedForRole(entry.pageUrl, role));
  const faqMatches = faqs.map(faq => ({ faq, score: faqScore(question, terms, faq) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);
  for (const { faq } of faqMatches) {
    const passage = allowed.find(entry => entry.url === faq.url && entry.text.includes(faq.marker));
    if (passage) return { kind: 'faq', excerpts: [excerpt(passage)] };
  }

  const singleTerm = [...terms][0];
  const exactId = terms.size === 1 && /^[a-z]+\d+$/.test(singleTerm);
  const ranked = allowed.flatMap(entry => {
    let matched = 0;
    let score = 0;
    for (const term of terms) {
      const heading = entry.headingWords.has(term);
      const body = entry.bodyWords.has(term);
      if (heading || body) matched++;
      score += Number(heading) * 2 + Number(body) * 3;
    }

    // Prefer evidence in the excerpt. Require enough shared terms to avoid answering unrelated questions.
    if (exactId && matched) return [{ entry, score }];
    if (matched < Math.max(2, Math.ceil(terms.size * 0.6)) || ![...terms].some(term => entry.bodyWords.has(term))) return [];
    return [{ entry, score }];
  }).sort((a, b) => b.score - a.score || a.entry.text.length - b.entry.text.length);

  const distinct = new Map<string, KbExcerpt>();
  for (const { entry } of ranked) {
    if (!distinct.has(entry.url)) distinct.set(entry.url, excerpt(entry));
    if (distinct.size === 3) break;
  }

  const excerpts = [...distinct.values()];
  return { kind: excerpts.length ? 'matches' : 'no-match', excerpts };
}
