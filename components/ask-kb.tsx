import { KB_ASK_PATH, KB_QUESTION_LIMIT, suggestedKbQuestions } from '@/lib/kb-search';
import { KbQuestionBox } from './kb-question-box';

export function AskKb() {
  return (
    <KbQuestionBox
      suggestions={suggestedKbQuestions}
      limit={KB_QUESTION_LIMIT}
      signInHref={`/unlock?returnTo=${encodeURIComponent(KB_ASK_PATH)}`}
    />
  );
}
