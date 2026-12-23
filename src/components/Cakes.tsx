import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** Three finished cakes on coloured paper, edge to edge: the words sit on the paper the photographs leave empty. */
export function Cakes({ values }: { values: SiteValues }) {
  const cakes = [
    { key: 'tiers', photo: values['cakes.photo1'], name: values['cakes.name1'], text: values['cakes.text1'], sizes: '(min-width: 900px) 60vw, 100vw' },
    { key: 'piped', photo: values['cakes.photo2'], name: values['cakes.name2'], text: values['cakes.text2'], sizes: '(min-width: 900px) 52vw, 120vw' },
    { key: 'malt', photo: values['cakes.photo3'], name: values['cakes.name3'], text: values['cakes.text3'], sizes: '(min-width: 900px) 52vw, 120vw' },
  ];
  return (
    <section id="cakes" className="cakes" aria-labelledby="cakes-title">
      <h2 id="cakes-title" className="display cakes__title">
        <Emphasis text={values['cakes.title']} />
      </h2>
      {cakes.map((c) => (
        <figure key={c.key} className={`cakes__one cakes__one--${c.key}`}>
          {c.photo && <Photo image={c.photo} sizes={c.sizes} />}
          <figcaption>
            <h3>{c.name}</h3>
            <p>{c.text}</p>
          </figcaption>
        </figure>
      ))}
    </section>
  );
}
