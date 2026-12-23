import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'custom-cakes-slice',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@sundaeschoolcakes.example',
  referencePrefix: 'SC',
  sampleNotes: [
    'First slice: chocolate and malt. We will share everything else.',
    'About thirty people, end of March. We have a sketch and will bring it.',
    'We would like to taste a slice of lemon sponge with raspberry and toasted meringue.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Imani Clarke', email: 'imani.clarke@example.com', phone: '(416) 555-0104' },
    { name: 'Owen Tremblay', email: 'owen.t@example.com', phone: '(416) 555-0111' },
    { name: 'Mei-Ling Chau', email: 'meiling.chau@example.com', phone: '(647) 555-0117' },
    { name: 'Farah Siddiqui', email: 'farah.s@example.com', phone: '(416) 555-0123' },
    { name: 'Declan Moore', email: 'declan.moore@example.com', phone: '(647) 555-0129' },
    { name: 'Sofia Petrakis', email: 'sofia.p@example.com', phone: '(416) 555-0136' },
    { name: 'Jordan Baptiste', email: 'jordan.b@example.com', phone: '(647) 555-0142' },
    { name: 'Anika Rao', email: 'anika.rao@example.com', phone: '(416) 555-0157' },
    { name: 'Lucas Ferreira', email: 'lucas.f@example.com', phone: '(647) 555-0164' },
    { name: 'Hannah Whitlock', email: 'hannah.w@example.com', phone: '(416) 555-0171' },
  ],
};
