import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** How early to ask: the answer is the biggest thing on the page, beside the hands that need the time. */
export function Dates({ values }: { values: SiteValues }) {
  return (
    <section id="dates" className="dates" aria-labelledby="dates-title">
      {values['dates.photo'] && <Photo className="dates__photo" image={values['dates.photo']} sizes="(min-width: 900px) 44vw, 100vw" />}
      <div className="dates__words">
        <h2 id="dates-title">
          <Emphasis text={values['dates.title']} />
        </h2>
        <dl>
          {values['dates.items'].map((item) => (
            <div key={String(item.what)}>
              <dt>{String(item.what)}</dt>
              <dd>
                <strong className="display">{String(item.when)}</strong>
                {item.text && <span>{String(item.text)}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
