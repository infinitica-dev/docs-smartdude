import { FlowExplorer } from './flow-explorer';
import { getFlowQaUrl, getPrdFlow } from '@/lib/prd-flows';
import { getWireframe } from '@/lib/prd-wireframes';

export function PrdFlow({ id }: { id: string }) {
  const flow = getPrdFlow(id);
  return (
    <>
      <FlowExplorer flow={flow} wireframe={id === 'C8' ? getWireframe('identity-at-apply') : undefined} />
      <details>
        <summary>Read the complete flow</summary>
        {'steps' in flow ? (
          <>
            <ol>
              {flow.steps.map(step => (
                <li key={step.question}>
                  <strong>{step.actor}</strong> — {step.action}
                  <br /><strong>{step.question}</strong> Yes: continue. No: {step.alternative}
                </li>
              ))}
            </ol>
            <p><strong>Outcome</strong> — {flow.outcome}</p>
          </>
        ) : (
          <>
            {flow.lanes.map(lane => <p key={lane.label}><strong>{lane.label}</strong> — {lane.steps.join(' → ')}</p>)}
            <p><strong>{flow.decision}</strong></p>
            {flow.outcomes.map(lane => <p key={lane.label}><strong>{lane.label}</strong> — {lane.steps.join(' → ')}</p>)}
          </>
        )}
      </details>
      <p className="text-sm">
        <a href={`/docs/prd/diagrams/${id}.png`}>Original PRD v1.3 diagram</a>
        {' · '}
        <a href={getFlowQaUrl(id)}>Requirements and QA checks</a>
      </p>
    </>
  );
}
