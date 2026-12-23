import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { Service, SiteImage } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { LAYER_SHAPES } from '../content/layers';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { serviceFor } from '../lib/services';
import { useMedia } from '../lib/useMedia';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

const PARTS = [
  { id: 'finish', label: 'Finish', field: 'build.finishes' },
  { id: 'filling', label: 'Filling', field: 'build.fillings' },
  { id: 'sponge', label: 'Sponge', field: 'build.sponges' },
] as const;
type Part = (typeof PARTS)[number]['id'];
type Slice = Record<Part, number>;

/** Not one of the five at the top of the page: chocolate, raspberry, burnt meringue. */
const START: Slice = { finish: 3, filling: 1, sponge: 2 };
/** The whole cut face, behind everything: where two pictures' buttercream lines differ by a hair, sponge shows and not the wall. */
const FACE = 'polygon(3.6% 28.7%, 84.7% 28.7%, 84.7% 100%, 3.6% 100%)';
const SIZES = '(min-width: 900px) 34vw, 70vw';
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

interface BuildProps {
  values: SiteValues;
  services: Resource<Service[]>;
  onBook: StartBooking;
}

/**
 * The signature: a slice the visitor stacks. Five slices, pictured from one spot; the sponge of one, the filling
 * of another and the finish of a third are cut along their own buttercream lines (src/content/layers.ts) and fit.
 * What is chosen goes on the booking as its note.
 */
export function Build({ values, services, onBook }: BuildProps) {
  const [want, setWant] = useState<Slice>(START);
  // What already stands on the plate. A new layer slides in over it, then replaces it.
  const [stands, setStands] = useState<Slice>(START);
  const [part, setPart] = useState<Part>('finish');
  const small = useMedia('(max-width: 899px)');
  const pictures = [values['build.layer1'], values['build.layer2'], values['build.layer3'], values['build.layer4'], values['build.layer5']];
  const names = (field: (typeof PARTS)[number]['field']) => values[field].map((o) => ({ title: String(o.title), off: o.off === true }));
  const title = (p: Part) => names(PARTS.find((x) => x.id === p)!.field)[want[p]]?.title ?? '';
  const sentence = `${title('sponge')} sponge, ${lower(title('filling'))}, ${lower(title('finish'))}.`;
  const tasting = services.status === 'ready' ? serviceFor(services.data, 'Cake Tasting') : null;
  const land = (p: Part) => () => setStands((s) => ({ ...s, [p]: want[p] }));

  const piece = (n: number, shape: string, extra?: { className?: string; style?: CSSProperties; onEnd?: () => void; key?: string }) => {
    const picture = pictures[n] as SiteImage | null | undefined;
    if (!picture) return null;
    return (
      <span key={extra?.key ?? shape} className={`piece ${extra?.className ?? ''}`} style={extra?.style} onAnimationEnd={extra?.onEnd}>
        <span className="piece__cut" style={{ clipPath: shape }}>
          <Photo image={{ ...picture, alt: '' }} sizes={SIZES} />
        </span>
      </span>
    );
  };

  return (
    <section id="build" className="build tone-raspberry" aria-labelledby="build-title">
      <div className="build__words">
        <h2 id="build-title" className="display">
          <Emphasis text={values['build.title']} />
        </h2>
        {values['build.intro'] && <p className="build__intro">{values['build.intro']}</p>}
      </div>

      <div className="build__plate" role="img" aria-label={`A slice of cake: ${lower(sentence)}`}>
        <span className="build__stock" aria-hidden="true">
          {pictures.map((p) => p && <Photo key={p.src} image={{ ...p, alt: '' }} sizes={SIZES} />)}
        </span>
        {piece(stands.sponge, FACE, { key: `face-${stands.sponge}` })}
        {stands.filling !== stands.sponge &&
          LAYER_SHAPES[stands.sponge].filling.map((shape) => (
            // A thinner filling leaves a gap: buttercream shows there, never the filling this sponge was photographed with.
            <span key={`cream-${shape}`} className="piece piece--cream" style={{ clipPath: shape }} />
          ))}
        {want.sponge !== stands.sponge &&
          LAYER_SHAPES[want.sponge].sponge.map((shape, i, all) =>
            piece(want.sponge, shape, {
              key: `s${want.sponge}-${i}`,
              className: 'piece--slide',
              style: { '--n': all.length - 1 - i } as CSSProperties,
              onEnd: i === 0 ? land('sponge') : undefined,
            }),
          )}
        {LAYER_SHAPES[stands.filling].filling.map((shape) => piece(stands.filling, shape))}
        {want.filling !== stands.filling &&
          LAYER_SHAPES[want.filling].filling.map((shape, i, all) =>
            piece(want.filling, shape, {
              key: `f${want.filling}-${i}`,
              className: 'piece--spread',
              style: { '--n': i } as CSSProperties,
              onEnd: i === all.length - 1 ? land('filling') : undefined,
            }),
          )}
        {piece(stands.finish, LAYER_SHAPES[stands.finish].finish, { key: `top-${stands.finish}` })}
        {want.finish !== stands.finish && piece(want.finish, LAYER_SHAPES[want.finish].finish, { key: `t${want.finish}`, className: 'piece--drop', onEnd: land('finish') })}
      </div>

      <div className="build__choices">
        <div className="build__tabs" role="group" aria-label="Which layer to change">
          {PARTS.map((p) => (
            <button key={p.id} type="button" aria-pressed={part === p.id} onClick={() => setPart(p.id)}>
              {p.label}
            </button>
          ))}
        </div>
        {PARTS.map((p) => (
          <fieldset key={p.id} className="layer" data-part={p.id} hidden={small && part !== p.id}>
            <legend>{p.label}</legend>
            {names(p.field).map((o, i) =>
              o.off || !LAYER_SHAPES[i] ? null : (
                <label key={o.title} className="layer__option">
                  <input type="radio" name={`build-${p.id}`} checked={want[p.id] === i} onChange={() => setWant((s) => ({ ...s, [p.id]: i }))} />
                  <span>{o.title}</span>
                </label>
              ),
            )}
          </fieldset>
        ))}
      </div>

      <div className="build__book">
        <p className="build__sentence" aria-live="polite">
          {sentence}
        </p>
        <a className="slab" href="#book" onClick={bookLink(onBook, tasting?.id, `The slice I built: ${lower(sentence)}`)}>
          {values['build.cta']}
        </a>
      </div>
    </section>
  );
}
