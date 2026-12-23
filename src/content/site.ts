import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const slice = (n: number, name: string, alt: string) =>
  ({
    type: 'image',
    id: `hero.slice${n}`,
    label: `Picture ${n}`,
    help: 'One slice, seen square to its cut face, on a transparent background.',
    default: { src: `/photos/slice-${name}-420.webp`, alt, width: 420, height: 630 },
    aspectRatio: 0.67,
  }) as const;
const layer = (n: number, name: string, alt: string) =>
  ({
    type: 'image',
    id: `build.layer${n}`,
    label: `Layer picture ${n}`,
    help: 'These five were photographed from one spot so their layers line up. Replace all five together, or none.',
    default: { src: `/photos/lab-${name}-760.webp`, alt, width: 760, height: 1144 },
    aspectRatio: 0.66,
  }) as const;
const OPTION_FIELDS = [
  { type: 'text', id: 'title', label: 'Name', default: '', maxLength: 26, required: true },
  { type: 'toggle', id: 'off', label: 'Leave it out for now', default: false },
] as const;
const options = (names: readonly string[]) => names.map((title) => ({ title, off: false }));
const ORDER = 'Keep these five in this order: each name belongs to one picture. Switch one off when you are not making it.';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Sundae School', maxLength: 22, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header. It sits on pale green.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'The raspberry: the fifth stripe, the slice builder and every Book button. Text on it is chosen for you.', default: '#b0184a' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'Five stripes, five slices. The headline runs across all of them and changes colour with each.',
      fields: [
        { type: 'text', id: 'hero.title', label: 'Headline', help: 'It is set as wide as the screen, so short is big. About sixteen letters is ideal.', default: 'Which one first?', maxLength: 48, required: true },
        { type: 'longText', id: 'hero.intro', label: 'Introduction', help: 'Say what a visitor books: a visit.', default: 'Custom cakes on Dundas West. Come and taste first.', maxLength: 120 },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book a tasting', maxLength: 22, required: true },
        {
          type: 'list',
          id: 'hero.slices',
          label: 'The five flavours',
          help: 'In the same order as the five pictures below.',
          itemLabel: 'Flavour',
          minItems: 5,
          maxItems: 5,
          fields: [
            { type: 'text', id: 'name', label: 'Name', default: '', maxLength: 30, required: true },
            { type: 'text', id: 'top', label: 'On top', default: '', maxLength: 40 },
            { type: 'text', id: 'sponge', label: 'Sponge', default: '', maxLength: 40 },
            { type: 'text', id: 'filling', label: 'Filling', default: '', maxLength: 40 },
          ],
          default: [
            { name: 'Pistachio & raspberry', top: 'Vanilla buttercream, two raspberries', sponge: 'Pistachio sponge', filling: 'Raspberry jam, seeds left in' },
            { name: 'Chocolate & malt', top: 'Dark ganache, malt balls', sponge: 'Chocolate sponge, nearly black', filling: 'Malted milk buttercream' },
            { name: 'Lemon & meringue', top: 'Meringue, blowtorched', sponge: 'Lemon sponge', filling: 'Lemon curd, on the sharp side' },
            { name: 'Carrot & walnut', top: 'Brown butter frosting, walnuts', sponge: 'Carrot sponge, cinnamon', filling: 'More brown butter frosting' },
            { name: 'Vanilla & apricot', top: 'Roasted apricot, thyme', sponge: 'Vanilla sponge', filling: 'Apricot jam, lumpy on purpose' },
          ],
        },
        slice(1, 'pistachio', 'A tall slice of pistachio cake with raspberry jam between its layers and two raspberries on top'),
        slice(2, 'chocolate', 'A tall slice of dark chocolate cake with malt buttercream and a ganache drip'),
        slice(3, 'lemon', 'A tall slice of lemon cake with lemon curd and toasted meringue'),
        slice(4, 'carrot', 'A tall slice of carrot cake with brown butter frosting and walnuts'),
        slice(5, 'apricot', 'A tall slice of vanilla cake with apricot jam and a roasted apricot on top'),
      ],
    },
    {
      id: 'build',
      label: 'Slice builder',
      description: 'Visitors stack a slice. What they choose starts the note of their booking.',
      fields: [
        { type: 'text', id: 'build.title', label: 'Heading', default: 'Now build your own', maxLength: 40, required: true },
        { type: 'longText', id: 'build.intro', label: 'Text', default: 'Change any layer. Your slice goes on the booking as a note, so we know what to talk about.', maxLength: 160 },
        { type: 'text', id: 'build.cta', label: 'Button', help: 'Keep the word “Book”.', default: 'Book a tasting for this one', maxLength: 34, required: true },
        { type: 'list', id: 'build.finishes', label: 'Finishes', help: ORDER, itemLabel: 'Finish', minItems: 5, maxItems: 5, fields: OPTION_FIELDS, default: options(['Pistachio buttercream', 'Vanilla buttercream', 'Chocolate ganache', 'Burnt meringue', 'Brown butter']) },
        { type: 'list', id: 'build.fillings', label: 'Fillings', help: ORDER, itemLabel: 'Filling', minItems: 5, maxItems: 5, fields: OPTION_FIELDS, default: options(['Apricot jam', 'Raspberry jam', 'Salted caramel', 'Lemon curd', 'Malted milk']) },
        { type: 'list', id: 'build.sponges', label: 'Sponges', help: ORDER, itemLabel: 'Sponge', minItems: 5, maxItems: 5, fields: OPTION_FIELDS, default: options(['Vanilla', 'Pistachio', 'Chocolate', 'Lemon', 'Carrot']) },
        layer(1, 'vanilla', 'Slice with vanilla sponge, apricot jam and pistachio buttercream'),
        layer(2, 'pistachio', 'Slice with pistachio sponge, raspberry jam and vanilla buttercream'),
        layer(3, 'chocolate', 'Slice with chocolate sponge, salted caramel and chocolate ganache'),
        layer(4, 'lemon', 'Slice with lemon sponge, lemon curd and burnt meringue'),
        layer(5, 'carrot', 'Slice with carrot sponge, malted milk cream and brown butter frosting'),
      ],
    },
    {
      id: 'services',
      label: 'Visits and prices',
      description: 'The heading above your visits. The visits themselves are on the Services page of the dashboard; the longer one takes, the thicker its layer.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', help: 'Say plainly that a visit is booked here, never a cake.', default: 'You book a visit. The cake comes later.', maxLength: 70, required: true },
        { type: 'longText', id: 'services.intro', label: 'Text', default: 'We bake nothing until you have seen a drawing and a price, and said yes to both.', maxLength: 180 },
      ],
    },
    {
      id: 'cakes',
      label: 'Finished cakes',
      description: 'Three big photographs. Leave plain background at the left of each one: the words are printed there.',
      fields: [
        { type: 'text', id: 'cakes.title', label: 'Heading', default: 'Three ways it can end', maxLength: 50, required: true },
        { type: 'image', id: 'cakes.photo1', label: 'Tall picture', default: { src: '/photos/cake-tiers-700.webp', alt: 'A three-tier ivory cake with apricots, raspberries and figs spilling down its ledges', width: 700, height: 875 }, aspectRatio: 0.8 },
        { type: 'text', id: 'cakes.name1', label: 'Tall picture: name', default: 'Three tiers, for a wedding', maxLength: 50 },
        { type: 'longText', id: 'cakes.text1', label: 'Tall picture: text', default: 'Vanilla sponge and apricot jam. The fruit goes on last, at the venue.', maxLength: 140 },
        { type: 'image', id: 'cakes.photo2', label: 'Second picture', default: { src: '/photos/cake-piped-760.webp', alt: 'A small pistachio-green cake with piped swags, five cherries and one candle just blown out', width: 760, height: 507 }, aspectRatio: 1.5 },
        { type: 'text', id: 'cakes.name2', label: 'Second picture: name', default: 'Piped, for a birthday', maxLength: 50 },
        { type: 'longText', id: 'cakes.text2', label: 'Second picture: text', default: 'Pistachio all the way through. The piping takes an afternoon.', maxLength: 140 },
        { type: 'image', id: 'cakes.photo3', label: 'Third picture', default: { src: '/photos/cake-malt-760.webp', alt: 'A wide chocolate cake from above, deep swirls of frosting, one slice already gone', width: 760, height: 507 }, aspectRatio: 1.5 },
        { type: 'text', id: 'cakes.name3', label: 'Third picture: name', default: 'Wide, for a crowd', maxLength: 50 },
        { type: 'longText', id: 'cakes.text3', label: 'Third picture: text', default: 'Chocolate and malt. Somebody always starts early.', maxLength: 140 },
      ],
    },
    {
      id: 'sizes',
      label: 'Sizes',
      description: 'Cakes drawn to scale from the numbers you type.',
      fields: [
        { type: 'text', id: 'sizes.title', label: 'Heading', default: 'How many are coming?', maxLength: 50, required: true },
        { type: 'longText', id: 'sizes.intro', label: 'Text', default: 'Drawn to scale, fork included. The number is how many wedding slices you get, one inch by two. Birthday slices are bigger, so go up a size.', maxLength: 220 },
        {
          type: 'list',
          id: 'sizes.items',
          label: 'Cakes',
          help: 'The drawing follows the inches: “8” is one tier, “10 + 8 + 6” is three.',
          itemLabel: 'Cake',
          minItems: 1,
          maxItems: 5,
          fields: [
            { type: 'text', id: 'feeds', label: 'Feeds about', default: '', maxLength: 4, required: true },
            { type: 'text', id: 'tiers', label: 'Tiers, in inches', default: '', maxLength: 16, required: true },
          ],
          default: [
            { feeds: '12', tiers: '6' },
            { feeds: '24', tiers: '8' },
            { feeds: '38', tiers: '10' },
            { feeds: '36', tiers: '8 + 6' },
            { feeds: '74', tiers: '10 + 8 + 6' },
          ],
        },
      ],
    },
    {
      id: 'dates',
      label: 'How early to ask',
      description: 'Honest lead times.',
      fields: [
        { type: 'text', id: 'dates.title', label: 'Heading', default: 'How early to ask', maxLength: 40, required: true },
        {
          type: 'list',
          id: 'dates.items',
          label: 'Lead times',
          itemLabel: 'Lead time',
          minItems: 1,
          maxItems: 5,
          fields: [
            { type: 'text', id: 'what', label: 'For', default: '', maxLength: 40, required: true },
            { type: 'text', id: 'when', label: 'How early', default: '', maxLength: 26, required: true },
            { type: 'longText', id: 'text', label: 'Detail', default: '', maxLength: 140, rows: 2 },
          ],
          default: [
            { what: 'A birthday cake', when: 'Two weeks', text: 'Three if it is piped. Hands get tired.' },
            { what: 'A wedding cake', when: 'Four months', text: 'Six for a Saturday in summer. We make one wedding cake a day.' },
            { what: 'This Saturday', when: 'Call us', text: 'Sometimes there is a gap. Usually there is not, and we will say so.' },
          ],
        },
        { type: 'image', id: 'dates.photo', label: 'Picture', default: { src: '/photos/piping-700.webp', alt: 'A baker’s hands piping raspberry-pink shells along the top edge of a cake', width: 700, height: 875 }, aspectRatio: 0.8 },
      ],
    },
    {
      id: 'allergens',
      label: 'Allergens',
      description: 'Say it plainly. List everything your kitchen handles, not only what is in one cake.',
      fields: [
        { type: 'text', id: 'allergens.title', label: 'Heading', default: 'In our kitchen', maxLength: 40, required: true },
        { type: 'text', id: 'allergens.list', label: 'What is in the kitchen', default: 'Wheat, eggs, milk, soy, almonds, pistachios, walnuts, hazelnuts, sesame.', maxLength: 160, required: true },
        { type: 'longText', id: 'allergens.text', label: 'Text', default: 'It is one small room with one mixer. We can leave the nuts out of a recipe. We can’t promise that no trace of one gets in. If that matters to anybody at your table, call us before you book. If the answer is no, we will say no.', maxLength: 400, required: true },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', default: 'You were about to ask', maxLength: 50, required: true },
        {
          type: 'list',
          id: 'questions.items',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 8,
          fields: [
            { type: 'text', id: 'question', label: 'Question', default: '', maxLength: 80, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 360, rows: 4 },
          ],
          default: [
            { question: 'Can I order a cake here?', answer: 'You can’t, sorry. You book a visit. We draw the cake with you, write down a price, and put it in the diary once you agree.' },
            { question: 'What will the cake cost?', answer: 'It depends on how many it feeds and how long it takes to decorate. You hear the number at your visit, before you agree to anything.' },
            { question: 'What do we taste?', answer: 'Five slices, much like the five at the top of this page. If your note asks for something else and there is time to bake it, we will.' },
            { question: 'Can we bring somebody?', answer: 'Yes. Two forks are included and a third person is welcome. A fourth will have to stand.' },
            { question: 'Do you deliver?', answer: 'Wedding cakes, yes, inside the city. The tiers travel in separate boxes and we stack them there. Everything else is collected.' },
            { question: 'What if we can’t make it?', answer: 'Call or write and we will find another time. Slices keep, but not for long.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The empty plate near the end of the page. The heading is also the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', default: 'Come hungry', maxLength: 32, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'Choose a visit and a time. We read every request ourselves and write back to say yes.', maxLength: 180 },
        { type: 'image', id: 'book.photo', label: 'Picture', help: 'Keep the left half plain: the words are printed there. Phones use their own tall version of the first picture.', default: { src: '/photos/plate-1200.webp', alt: 'An empty plate from above: crumbs, a smear of jam and a used fork', width: 1200, height: 675 }, aspectRatio: 1.78 },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', default: 'Follow the butter', maxLength: 40, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'Look for three cakes in the window. If the door is locked, knock: somebody is usually icing something.', maxLength: 220 },
        { type: 'image', id: 'visit.photo', label: 'Picture of the shop', default: { src: '/photos/counter-1500.webp', alt: 'The shop counter: three cakes on stands in front of green tiles, white boxes tied with red string', width: 1500, height: 844 }, aspectRatio: 1.78 },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', default: 'Yes, you may lick the fork.', maxLength: 60 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Sundae School Cakes · Custom cakes and tastings, Toronto', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'A custom cake studio on Dundas West, Toronto. Look inside five slices, build your own, see every visit with its length and price, and book a tasting.', maxLength: 170, required: true },
      ],
    },
  ],
});
