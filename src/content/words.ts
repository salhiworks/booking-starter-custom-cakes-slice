/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no cake orders, no payments online, no reminders, no choice of baker, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article. */
  place: 'the shop',
  /** Who does it, with its article. */
  provider: 'the baker',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'the shop',
  /** Finishes "Times shown in Eastern Time, …". */
  zone: 'the shop’s local time',
  /** One booking, singular and plural, and with its article. A visit: never a cake. */
  booking: 'visit',
  bookings: 'visits',
  aBooking: 'a visit',

  /** The steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Visit', title: 'Choose your visit' },
    time: { label: 'Day and time', title: 'Choose a day and a time' },
    details: { label: 'Your details', title: 'Who are we expecting?' },
  },

  /** The booking summary. */
  lengthLabel: 'Length',
  priceLabel: 'Price of the visit',
  /** Said under a price that is not free. */
  payNote: 'Paid at the shop, not online. The cake is priced separately',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price, agreed with you before anything begins',
  freeNote: 'No charge for the visit. The cake is priced separately',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: '',
  phoneHint: 'Only used if we need to reach you about this visit.',
  notesLabel: 'Anything we should know',
  notesHint: 'The date of the party, how many people, a flavour. Please leave out card details and anything private.',

  /** Buttons. */
  confirmButton: 'Confirm my visit',
  requestButton: 'Ask for this visit',
  againButton: 'Book another visit',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while the baker looks at the diary',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the baker',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  const wait = pending ? 'Until we write back, this is a request, not a confirmed time.' : '';
  const bring = /collect|pick ?up/i.test(serviceName)
    ? 'Bring a flat boot or a flat back seat. A lap is not flat.'
    : /meeting|chat|design/i.test(serviceName)
      ? 'Bring pictures if you have them. A phone is fine.'
      : /tasting/i.test(serviceName)
        ? 'Go easy on lunch.'
        : '';
  return [wait, bring].filter(Boolean).join(' ');
}

/**
 * How services are grouped in the booking sheet: read from each service's NAME, first match wins, in this
 * order. An owner who renames services sees them move; anything unmatched is listed last.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [
  { id: 'taste', label: 'With cake', test: /tasting|taste/i },
  { id: 'talk', label: 'With a pencil', test: /meeting|chat|design|consult/i },
  { id: 'collect', label: 'With a box', test: /collect|pick ?up/i },
];
export const OTHER_GROUP = 'More';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'side',
  picker: 'cards',
};
