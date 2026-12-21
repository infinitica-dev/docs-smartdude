import journeys from '@/content/flows/journeys.json';
import overviews from '@/content/flows/overviews.json';

export interface Decision {
  actor: string;
  action: string;
  question: string;
  alternative: string;
  alternativeLabel?: string;
}

export interface DecisionFlow {
  steps: Decision[];
  outcome: string;
}

export interface FlowLane {
  label: string;
  steps: string[];
}

export interface OverviewFlow {
  lanes: FlowLane[];
  decision: string;
  outcomes: FlowLane[];
}

const decisions: Record<string, DecisionFlow> = journeys;
const summaries: Record<string, OverviewFlow> = overviews;

const qaSections = {
  'candidate-entry-and-evidence': ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C10', 'business-overview'],
  'identity-and-application': ['C8', 'C9', 'C11', 'A2'],
  'employer-and-settlement': ['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'A6', 'placement-overview'],
  'super-admin-and-release': ['A1', 'A3', 'A4', 'A5', 'A7', 'A8'],
};

export function getFlowQaUrl(id: string) {
  const section = Object.entries(qaSections).find(([, ids]) => ids.includes(id));
  return '/docs/prd/knowledge-base/qa' + (section ? `#${section[0]}` : '');
}

export function getPrdFlow(id: string) {
  if (Object.hasOwn(decisions, id)) return decisions[id];
  if (Object.hasOwn(summaries, id)) return summaries[id];
  throw new Error(`Unknown PRD flow: ${id}`);
}

export function flowAsMarkdown(flow: DecisionFlow | OverviewFlow) {
  if ('steps' in flow) {
    const steps = flow.steps.map((step, index) =>
      `${index + 1}. **${step.actor}.** ${step.action}\n` +
      `   - **Decision** ${step.question}\n` +
      `   - **If no** ${step.alternative}\n` +
      `   - **Yes** Continue to ${index === flow.steps.length - 1 ? 'the outcome' : 'the next step'}.`,
    );
    return [...steps, `**Outcome** ${flow.outcome}`].join('\n\n');
  }

  const lanes = [...flow.lanes, { label: flow.decision, steps: [] }, ...flow.outcomes];
  return lanes.map(({ label, steps }) =>
    [`**${label}**`, ...steps.map(step => `- ${step}`)].join('\n'),
  ).join('\n\n');
}
