import { useLayoutEffect, useMemo, useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import type { Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { serviceFor } from '../lib/services';
import { TONES, columns, headlineLines, rows } from '../lib/stripes';
import { plainText } from '../lib/text';
import { useMedia } from '../lib/useMedia';
import { Photo } from './Photo';

interface HeroProps {
  values: SiteValues;
  services: Resource<Service[]>;
  /** Which stripe is open (shared with the header, whose tabs widen with it). */
  stripe: number | null;
  onStripe: (stripe: number | null) => void;
  onBook: StartBooking;
}

const LAST = TONES.length - 1;
const TRACKING = -0.012; // em, as in site.css

/** How wide the longest line is, in em of the display face, so the headline can be set exactly as wide as the screen; and how much of that the last line fills. */
function useFit(lines: readonly string[]): { fit: number; tail: number } {
  const [size, setSize] = useState(() => {
    const longest = Math.max(...lines.map((l) => l.length));
    return { fit: longest * 0.52, tail: (lines.at(-1)?.length ?? 0) / longest };
  });
  const key = lines.join('\n');
  useLayoutEffect(() => {
    let alive = true;
    const measure = () => {
      const pen = document.createElement('canvas').getContext('2d');
      if (!pen || !alive) return;
      pen.font = "200px 'Caprasimo', 'Cooper Black', Georgia, serif";
      const widths = key.split('\n').map((l) => pen.measureText(l).width / 200 + (l.length - 1) * TRACKING);
      const longest = Math.max(...widths);
      setSize({ fit: longest + 0.02, tail: widths[widths.length - 1] / longest });
    };
    void document.fonts.load("200px 'Caprasimo'", key).then(measure, measure);
    return () => {
      alive = false;
    };
  }, [key]);
  return size;
}

/**
 * Five stripes, five slices on one shelf. The headline is painted once in every stripe, each time in that stripe's own
 * colour and always in the same place, so when a stripe opens its edge slides through letters that stand still.
 */
export function Hero({ values, services, stripe, onStripe, onBook }: HeroProps) {
  const wide = useMedia('(min-width: 900px)');
  const title = plainText(values['hero.title']);
  const lines = useMemo(() => headlineLines(title, wide ? 26 : 11), [title, wide]);
  const { fit, tail } = useFit(lines);
  const x = columns(stripe);
  const y = rows(stripe);
  const list = values['hero.slices'];
  const pictures = [values['hero.slice1'], values['hero.slice2'], values['hero.slice3'], values['hero.slice4'], values['hero.slice5']];
  const tasting = services.status === 'ready' ? serviceFor(services.data, 'Cake Tasting') : null;
  const mouse = (e: PointerEvent, i: number | null) => {
    if (e.pointerType === 'mouse' && wide) onStripe(i);
  };

  return (
    <section
      id="top"
      className="stripes"
      aria-labelledby="hero-title"
      data-open={stripe ?? undefined}
      data-tail={tail > 0.62 ? 'long' : undefined}
      style={{ '--fit': fit.toFixed(3), '--lines': lines.length } as CSSProperties}
      onPointerLeave={(e) => mouse(e, null)}
    >
      <h1 id="hero-title" className="stripes__title">
        {lines.map((line, i) => (
          <span key={line}>
            {line}
            {i < lines.length - 1 && ' '}
          </span>
        ))}
      </h1>
      <ul role="list" className="stripes__list">
        {TONES.map((tone, i) => {
          const flavour = list[i];
          const picture = pictures[i];
          if (!flavour) return null;
          const name = String(flavour.name);
          const open = stripe === i;
          const state = stripe === null ? 'rest' : open ? 'open' : 'aside';
          return (
            <li
              key={tone}
              className={`stripe tone-${tone}`}
              data-state={state}
              data-side={i % 2 ? 'left' : 'right'}
              style={{ '--x': x[i].at, '--w': x[i].size, '--y': y[i].at, '--h': y[i].size, '--i': i } as CSSProperties}
              onPointerEnter={(e) => mouse(e, i)}
            >
              <span className="stripe__paint" aria-hidden="true">
                <span className="stripe__letters">
                  {lines.map((line) => (
                    <span key={line} data-line={line} />
                  ))}
                </span>
              </span>
              {picture && <Photo className="stripe__slice" image={picture} priority sizes="(min-width: 900px) 20vw, 42vw" />}
              <button
                type="button"
                className="stripe__toggle"
                aria-expanded={open}
                aria-controls={`slice-${i}`}
                onClick={(e) => {
                  // A mouse has already opened it by arriving; keys and fingers toggle.
                  const byMouse = (e.nativeEvent as globalThis.PointerEvent).pointerType === 'mouse' && wide;
                  onStripe(open && !byMouse ? null : i);
                }}
              >
                <span className={i === LAST ? 'stripe__name stripe__name--last' : 'stripe__name'}>{name}</span>
                <span className="stripe__hint">{open ? 'Close it' : 'Look inside'}</span>
              </button>
              <div id={`slice-${i}`} className="stripe__inside">
                <dl>
                  {(['top', 'sponge', 'filling'] as const).map(
                    (part) =>
                      flavour[part] && (
                        <div key={part} data-part={part}>
                          <dt className="sr-only">{part === 'top' ? 'On top' : part === 'sponge' ? 'Sponge' : 'Filling'}</dt>
                          <dd>{String(flavour[part])}</dd>
                        </div>
                      ),
                  )}
                </dl>
                {i !== LAST && (
                  <a className="stripe__book" href="#book" onClick={bookLink(onBook, tasting?.id, `First slice: ${name}.`)}>
                    Book a tasting, this one first
                  </a>
                )}
              </div>
              {i === LAST && (
                <div className="stripe__last">
                  {values['hero.intro'] && <p>{values['hero.intro']}</p>}
                  <a className="slab" href="#book" onClick={bookLink(onBook)}>
                    {values['hero.cta']}
                  </a>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
