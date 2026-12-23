import type { CSSProperties } from 'react';
import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';

/** "10 + 8 + 6" → [10, 8, 6]: widest at the bottom, sensible inches only. */
const inches = (text: string) =>
  (text.match(/\d+(?:\.\d+)?/g) ?? [])
    .map(Number)
    .filter((n) => n >= 3 && n <= 18)
    .sort((a, b) => b - a)
    .slice(0, 5);

/** Cakes drawn to scale on one shelf, each with the number it feeds inside, and a fork to measure them by. */
export function Sizes({ values }: { values: SiteValues }) {
  const cakes = values['sizes.items'].map((c) => ({ feeds: String(c.feeds), tiers: inches(String(c.tiers)) })).filter((c) => c.tiers.length > 0);
  return (
    <section id="sizes" className="sizes tone-pistachio" aria-labelledby="sizes-title">
      <div className="sizes__head">
        <h2 id="sizes-title" className="display">
          <Emphasis text={values['sizes.title']} />
        </h2>
        {values['sizes.intro'] && <p>{values['sizes.intro']}</p>}
      </div>
      <ul role="list" className="sizes__shelf">
        {cakes.map((c, n) => (
          <li key={`${c.feeds}-${c.tiers.join('-')}`} className={`cake cake--${n % 5}`}>
            <div className="cake__tiers" aria-hidden="true">
              {[...c.tiers].reverse().map((d, i) => (
                <span key={`${d}-${i}`} style={{ '--d': d } as CSSProperties} />
              ))}
              <strong>{c.feeds}</strong>
            </div>
            <p className="cake__label">
              <span className="sr-only">Feeds about {c.feeds}: </span>
              {c.tiers.join(' + ')} inch
            </p>
          </li>
        ))}
        <li className="fork" aria-hidden="true">
          <svg viewBox="0 0 20 140" preserveAspectRatio="xMidYMax meet">
            <path d="M3 2v32c0 7 3 10 5 12 1 2 1.200 6 .8 14L7 128c-.3 7 1 10 3 10s3.300-3 3-10l-1.800-68c-.4-8-.2-12 .8-14 2-2 5-5 5-12V2h-2.200v28h-2V2h-2.300v28h-1.900V2H6.400v28h-1.500V2z" fill="currentColor" />
          </svg>
        </li>
      </ul>
    </section>
  );
}
