import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';

/** What the kitchen handles, in the largest reading type of the page. Nobody should have to look for this. */
export function Allergens({ values }: { values: SiteValues }) {
  return (
    <section id="allergens" className="allergens tone-apricot" aria-labelledby="allergens-title">
      <h2 id="allergens-title" className="display">
        <Emphasis text={values['allergens.title']} />
      </h2>
      <p className="allergens__list display">{values['allergens.list']}</p>
      <p className="allergens__text">{values['allergens.text']}</p>
    </section>
  );
}
