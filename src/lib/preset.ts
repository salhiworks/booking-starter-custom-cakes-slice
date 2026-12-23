import type { Preset } from '@profitstudio/booking-engine';

/**
 * This business's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one tasting or meeting for one party with one baker
 */
export const sitePreset = {
  id: 'custom-cakes',
  label: 'Custom Cake Studio',
  terminology: { customer: 'client', customers: 'clients', booking: 'visit', bookings: 'visits' },
  previewBusiness: {
    name: 'Sundae School Cakes',
    currency: 'CAD',
    locale: 'en-CA',
    contact: { email: 'hello@sundaeschoolcakes.example', phone: '(416) 555-0185', address: '903 Dundas Street W\nToronto, ON' },
  },
  policies: {
    slotIntervalMinutes: 15,
    minNoticeMinutes: 1440,
    maxAdvanceDays: 60,
    autoConfirm: false,
    requirePhone: false,
    pendingHoldMinutes: 1440,
    verificationWindowMinutes: 15,
  },
  workingHours: [
    { weekday: 2, start: '10:00', end: '18:00' },
    { weekday: 3, start: '10:00', end: '18:00' },
    { weekday: 4, start: '10:00', end: '18:00' },
    { weekday: 5, start: '10:00', end: '19:00' },
    { weekday: 6, start: '09:00', end: '16:00' },
  ],
  services: [
    {
      name: 'Cake Tasting for Two',
      description: 'Five slices, two forks, and a page to write on. Take home whatever you can’t finish. Good for: birthdays, anniversaries and undecided people',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 4500,
      priceFrom: false,
    },
    {
      name: 'Wedding Cake Tasting',
      description: 'Five slices, then an hour with a pencil: tiers, flowers, delivery, and who cuts it. Good for: couples with a date and a venue',
      durationMinutes: 75,
      bufferAfterMinutes: 15,
      priceCents: 8500,
      priceFrom: false,
    },
    {
      name: 'Design Meeting',
      description: 'You bring the pictures. We draw your cake at the table and say what is possible. Good for: people who already know the flavour',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Birthday Cake Chat',
      description: 'How many people, which flavour, what goes on top. In the shop, standing up. Good for: a cake in the next month',
      durationMinutes: 20,
      bufferAfterMinutes: 10,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Collection Slot',
      description: 'For a cake we have already agreed. We carry it to your car and tell you how to cut it. Good for: the day itself',
      durationMinutes: 15,
      bufferAfterMinutes: 0,
      priceCents: 0,
      priceFrom: false,
    },
  ],
} satisfies Preset;
