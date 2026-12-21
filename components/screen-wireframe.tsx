'use client';

import { useId, useState } from 'react';
import type { Wireframe } from '@/lib/prd-wireframes';
import styles from './prd-visuals.module.css';

export function WireframePreview({
  model, selected, onSelect,
}: {
  model: Wireframe;
  selected: number;
  onSelect: (state: number) => void;
}) {
  const id = useId();
  const screen = model.states[selected];

  return (
    <section className={`not-prose ${styles.visual} ${styles.wireframe}`} aria-label={`${model.area} wireframe`}>
      <label htmlFor={id}>Screen state</label>
      <select id={id} value={selected} onChange={event => onSelect(Number(event.target.value))}>
        {model.states.map((state, index) => <option key={state.label} value={index}>{state.label}</option>)}
      </select>
      <div className={styles.screen} aria-live="polite">
        <div className={styles.screenBar}>{model.area}</div>
        <div className={styles.screenBody}>
          <div className={styles.actor}>{screen.status}</div>
          <strong>{screen.title}</strong>
          <p>{screen.message}</p>
          {screen.fields && (
            <dl>
              {screen.fields.map(field => (
                <div key={field.label}>
                  <dt>{field.label}</dt>
                  <dd>{field.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className={styles.screenActions}>
            <span className={styles.primaryAction}>{screen.primary}{screen.locked ? ' · locked' : ''}</span>
            {screen.secondary && <span>{screen.secondary}</span>}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ScreenWireframe({ model }: { model: Wireframe }) {
  const [state, setState] = useState(model.initial ?? 0);
  return <WireframePreview model={model} selected={state} onSelect={setState} />;
}
