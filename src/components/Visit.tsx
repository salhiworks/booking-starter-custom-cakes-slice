import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { Contact } from './parts/Contact';
import { Hours, OpenStatus } from './parts/Hours';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

export function Visit({ values, business, opening, onRetry }: VisitProps) {
  return (
    <section id="visit" className="visit tone-chocolate" aria-labelledby="visit-title">
      {values['visit.photo'] && <Photo className="visit__photo" image={values['visit.photo']} sizes="100vw" />}
      <h2 id="visit-title" className="display">
        <Emphasis text={values['visit.title']} />
      </h2>
      <div className="visit__find">
        <Contact business={business} />
        {values['visit.note'] && <p>{values['visit.note']}</p>}
      </div>
      <div className="visit__hours">
        <OpenStatus opening={opening} />
        <Hours business={business} opening={opening} onRetry={onRetry} />
      </div>
    </section>
  );
}
