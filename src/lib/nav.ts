/** The page's sections, in order. `header` items get a stripe of the header; the phone menu and the footer read the whole list. */
export const NAV: readonly { href: string; label: string; header?: boolean }[] = [
  { href: '#build', label: 'Build a slice', header: true },
  { href: '#visits', label: 'Visits and prices', header: true },
  { href: '#cakes', label: 'Finished cakes' },
  { href: '#sizes', label: 'Sizes' },
  { href: '#dates', label: 'Dates' },
  { href: '#allergens', label: 'Allergens' },
  { href: '#questions', label: 'Questions' },
  { href: '#visit', label: 'Find us', header: true },
];
