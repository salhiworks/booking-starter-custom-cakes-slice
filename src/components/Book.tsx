import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

const PLATE = '/photos/plate-1200.webp';
const TALL = '/photos/plate-tall-900.webp';

/**
 * The closing invitation: what is left of the slice. Every Book button lands here while online booking is off,
 * so #book, #book-title and <BookingFallback> stay.
 */
export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const last = business.status === 'ready' ? lastStep(business.data.policies.autoConfirm) : null;
  const photo = values['book.photo'];
  return (
    <section id="book" className="book tone-raspberry" aria-labelledby="book-title">
      {photo && (
        <Photo className="book__photo" image={photo} sizes="100vw" small={photo.src === PLATE ? { key: TALL, media: '(max-width: 899px)', sizes: '100vw' } : undefined} />
      )}
      <div className="book__words">
        <h2 id="book-title" className="display">
          <Emphasis text={values['book.title']} />
        </h2>
        {ready ? (
          <>
            {values['book.intro'] && <p>{values['book.intro']}</p>}
            <a className="slab" href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
            </a>
            {last && <p className="book__last">{last.text}</p>}
          </>
        ) : (
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        )}
      </div>
    </section>
  );
}
