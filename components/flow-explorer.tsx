'use client';

import { Fragment, useState } from 'react';
import type { DecisionFlow, FlowLane, OverviewFlow } from '@/lib/prd-flows';
import type { Wireframe } from '@/lib/prd-wireframes';
import { WireframePreview } from './screen-wireframe';
import styles from './prd-visuals.module.css';

interface Selection {
  id: string;
  title: string;
  text: string;
  actor?: string;
  decision?: string;
}

function FlowDetails({ selection, identityReview }: { selection: Selection; identityReview?: boolean }) {
  return (
    <div className={styles.detail} aria-live="polite">
      {selection.actor && <div className={styles.actor}>{selection.actor}</div>}
      <strong>{selection.title}</strong>
      <p>{selection.text}</p>
      {identityReview && (
        <p><strong>QA A01</strong> A direct Apply link shows pending. No fitment session, employer notification, completed application or card exists.</p>
      )}
    </div>
  );
}

function FlowNode({
  selection, current, choose, alternate = false,
}: {
  selection: Selection;
  current: Selection;
  choose: (selection: Selection) => void;
  alternate?: boolean;
}) {
  return (
    <button
      type="button"
      className={alternate ? `${styles.node} ${styles.alternate}` : styles.node}
      aria-pressed={current.id === selection.id}
      aria-label={selection.decision ? `If no to “${selection.decision}” ${selection.title}` : undefined}
      onClick={() => choose(selection)}
    >
      {selection.actor && <span className={styles.actor}>{selection.actor}</span>}
      {selection.title}
    </button>
  );
}

function DecisionChart({
  flow, current, choose, identityReview,
}: {
  flow: DecisionFlow;
  current: Selection;
  choose: (selection: Selection) => void;
  identityReview: boolean;
}) {
  const outcome = { id: 'outcome', title: 'Outcome', text: flow.outcome };
  return (
    <ol className={styles.decisions} aria-label="Decision sequence">
      {flow.steps.map((step, index) => {
        const decision = { id: `step-${index}`, title: step.question, text: step.action, actor: step.actor };
        const alternate = {
          id: `no-${index}`,
          title: step.alternativeLabel ?? step.alternative.split(/(?<=[.!?])\s/, 1)[0],
          text: step.alternative,
          decision: step.question,
        };
        return (
          <li key={decision.id}>
            <div className={styles.branches}>
              <FlowNode selection={decision} current={current} choose={choose} />
              <span className={styles.sideArrow} aria-hidden="true">No →</span>
              <FlowNode selection={alternate} current={current} choose={choose} alternate />
            </div>
            {(current.id === decision.id || current.id === alternate.id) && (
              <div className={styles.inlineDetail}><FlowDetails selection={current} identityReview={identityReview} /></div>
            )}
            <span className={styles.downArrow}>Yes ↓</span>
          </li>
        );
      })}
      <li>
        <FlowNode selection={outcome} current={current} choose={choose} />
        <p className={styles.outcomeText}>{flow.outcome}</p>
      </li>
    </ol>
  );
}

function OverviewChart({
  flow, current, choose,
}: {
  flow: OverviewFlow;
  current: Selection;
  choose: (selection: Selection) => void;
}) {
  const middle = {
    id: 'decision',
    title: flow.decision,
    text: flow.outcomes.map(lane => lane.label).join(' · '),
  };

  function lanes(items: FlowLane[], group: string) {
    return (
      <div className={styles.lanes}>
        {items.map(lane => (
          <section key={lane.label} aria-label={lane.label}>
            <strong>{lane.label}</strong>
            {lane.steps.map((step, index) => {
              const selection = {
                id: `${group}-${lane.label}-${index}`,
                title: step,
                text: index < lane.steps.length - 1
                  ? `Next: ${lane.steps[index + 1]}`
                  : group === 'entry' ? flow.decision : `Outcome: ${step}`,
              };
              return (
                <Fragment key={selection.id}>
                  {index > 0 && <span className={styles.laneArrow} aria-hidden="true">↓</span>}
                  <FlowNode selection={selection} current={current} choose={choose} />
                </Fragment>
              );
            })}
          </section>
        ))}
      </div>
    );
  }

  return (
    <div>
      {lanes(flow.lanes, 'entry')}
      <span className={styles.overviewArrow} aria-hidden="true">↓</span>
      <FlowNode selection={middle} current={current} choose={choose} />
      <span className={styles.overviewArrow} aria-hidden="true">↓</span>
      {lanes(flow.outcomes, 'outcome')}
      <div className={styles.inlineDetail}><FlowDetails selection={current} /></div>
    </div>
  );
}

export function FlowExplorer({
  flow, wireframe,
}: {
  flow: DecisionFlow | OverviewFlow;
  wireframe?: Wireframe;
}) {
  const [current, setCurrent] = useState<Selection>(() => {
    if (!('steps' in flow)) {
      return { id: 'decision', title: flow.decision, text: flow.outcomes.map(lane => lane.label).join(' · ') };
    }

    if (wireframe) {
      return { id: 'no-2', title: 'Awaiting review', text: flow.steps[2].alternative };
    }

    const first = flow.steps[0];
    return { id: 'step-0', title: first.question, text: first.action, actor: first.actor };
  });
  const [screen, setScreen] = useState(wireframe?.initial ?? 0);

  function choose(selection: Selection) {
    if (wireframe) {
      if (selection.id === 'step-0') setScreen(0);
      if (selection.id === 'step-2' || selection.id === 'no-2') setScreen(1);
      if (selection.id === 'outcome') setScreen(2);
    }
    setCurrent(selection);
  }

  const identityReview = Boolean(wireframe) && (current.id === 'step-2' || current.id === 'no-2');

  return (
    <section className={`not-prose ${styles.visual} ${styles.explorer}`} aria-label="Interactive PRD flowchart">
      {'steps' in flow
        ? <DecisionChart flow={flow} current={current} choose={choose} identityReview={identityReview} />
        : <OverviewChart flow={flow} current={current} choose={choose} />}
      <aside className={styles.inspector} aria-label="Selected step and related screen">
        <div className={styles.desktopDetail}><FlowDetails selection={current} identityReview={identityReview} /></div>
        {wireframe && <WireframePreview model={wireframe} selected={screen} onSelect={setScreen} />}
      </aside>
    </section>
  );
}
