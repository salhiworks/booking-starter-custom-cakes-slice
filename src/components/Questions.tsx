import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';

export function Questions({ values }: { values: SiteValues }) {
  const items = values['questions.items'];
  if (items.length === 0) return null;
  return (
    <section id="questions" className="questions" aria-labelledby="questions-title">
      <h2 id="questions-title" className="display">
        <Emphasis text={values['questions.title']} />
      </h2>
      <div className="questions__list">
        {items.map((q, i) => (
          <details key={String(q.question)} open={i === 0}>
            <summary>{String(q.question)}</summary>
            <p>{String(q.answer)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
