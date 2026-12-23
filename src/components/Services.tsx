import type { CSSProperties } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, ordered, priceLabel, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

const SPONGES = ['pistachio', 'chocolate', 'apricot', 'raspberry'] as const;

/** The price list is a cut cake: one layer per visit, as thick as the visit is long, cream between, frosting down the side to book from. */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-CA';
  return (
    <section id="visits" className="visits" aria-labelledby="visits-title">
      <div className="visits__head">
        <h2 id="visits-title" className="display">
          {/* One sentence, one line. */}
          {values['services.title'].split(/(?<=[.!?])\s+/).map((sentence) => (
            <span key={sentence}>
              <Emphasis text={sentence} />{' '}
            </span>
          ))}
        </h2>
        {values['services.intro'] && <p>{values['services.intro']}</p>}
      </div>
      {services.status === 'loading' && <span className="skeleton skeleton--block" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <div className="visits__problem">
          <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
            <p>We couldn't load the price list just now.</p>
          </Notice>
        </div>
      )}
      {services.status === 'ready' && (
        <ul role="list" className="visits__cake">
          {ordered(services.data).map((s, i) => (
            <li key={s.id} className="visit-layer" style={{ '--min': Math.min(120, s.durationMinutes) } as CSSProperties}>
              <div className={`visit-layer__sponge tone-${SPONGES[i % SPONGES.length]}`}>
                <h3>{s.name}</h3>
                <p className="visit-layer__text">{splitDescription(s.description).lead}</p>
                <p className="visit-layer__length">
                  <span aria-hidden="true">{durationLabel(s.durationMinutes)}</span>
                  <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                </p>
                <p className="visit-layer__price">{priceLabel(s, locale)}</p>
              </div>
              <a className="visit-layer__book" href="#book" onClick={bookLink(onBook, s.id)}>
                Book<span className="sr-only"> {s.name}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
