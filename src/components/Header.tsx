import type { CSSProperties } from 'react';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { TONES, columns } from '../lib/stripes';
import { useHeader } from '../lib/useHeader';

interface HeaderProps {
  values: SiteValues;
  /** The stripe the visitor has open on the first screen: the header's tabs widen with it. */
  stripe: number | null;
  onBook: StartBooking;
}

/**
 * Wide screens: five tabs, the tops of the five stripes, so the header and the first screen are one cut of cake.
 * Phones: name, Book and a menu; the menu is the same cake lying on its side.
 */
export function Header({ values, stripe, onBook }: HeaderProps) {
  const { scrolled, open, setOpen } = useHeader(420);
  const logo = values['brand.logo'];
  const book = bookLink(onBook);
  const shares = columns(scrolled ? null : stripe);
  const cell = (i: number) => ({ '--x': shares[i].at, '--w': shares[i].size }) as CSSProperties;
  const links = NAV.filter((item) => item.header).slice(0, 3);
  return (
    <header className={`site-header${open ? ' is-open' : ''}`}>
      <div className="site-header__stripes" aria-hidden="true">
        {TONES.map((tone, i) => (
          <span key={tone} className={`tone-${tone}`} style={cell(i)} />
        ))}
      </div>
      <a className="wordmark cell" style={cell(0)} href="#top" aria-label={`${values['brand.wordmark']}, top of the page`}>
        {logo ? <img src={logo.src} alt="" width={logo.width ?? 160} height={logo.height ?? 40} decoding="async" /> : values['brand.wordmark']}
      </a>
      <nav className="site-nav" aria-label="Sections">
        <ul role="list">
          {links.map((item, i) => (
            <li key={item.href} className={`cell on-${TONES[i + 1]}`} style={cell(i + 1)}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <a
        className="header-book cell"
        style={cell(4)}
        href="#book"
        onClick={(e) => {
          setOpen(false);
          book(e);
        }}
      >
        <span className="header-book__full">{values['hero.cta']}</span>
        <span className="header-book__short" aria-hidden="true">
          Book
        </span>
      </a>
      <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen((v) => !v)}>
        <span className="menu-toggle__cake" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="sr-only">{open ? 'Close menu' : 'Menu'}</span>
      </button>
      <nav id="phone-menu" className="phone-menu" aria-label="All sections" hidden={!open}>
        <ul role="list">
          {NAV.map((item, i) => (
            <li key={item.href} className={`tone-${TONES[(i + 1) % TONES.length]}`}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
