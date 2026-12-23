import type { Business } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { Disclosure } from './parts/Disclosure';

const YEAR = new Date().getFullYear();

/** The five stripes again: the page ends on the plate it started from. */
export function Footer({ values, business, onBook }: { values: SiteValues; business: Business | null; onBook: StartBooking }) {
  const name = business?.name ?? values['brand.wordmark'];
  const half = Math.ceil(NAV.length / 2);
  return (
    <footer className="site-footer">
      <div className="site-footer__stripe tone-pistachio">
        <p className="site-footer__name">{name}</p>
        <p>{values['footer.tagline']}</p>
      </div>
      <nav className="site-footer__nav" aria-label="Footer">
        {[NAV.slice(0, half), NAV.slice(half)].map((items, i) => (
          <ul key={items[0]?.href ?? i} role="list" className={`site-footer__stripe ${i ? 'tone-vanilla' : 'tone-chocolate'}`}>
            {items.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        ))}
      </nav>
      <div className="site-footer__stripe tone-apricot site-footer__small">
        <p>
          © {YEAR} {name}
        </p>
        <Disclosure values={values} />
        <a href="/admin/">Owner login</a>
      </div>
      <a className="site-footer__stripe site-footer__book tone-raspberry" href="#book" onClick={bookLink(onBook)}>
        {values['hero.cta']}
      </a>
    </footer>
  );
}
