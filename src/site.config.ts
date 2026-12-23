/**
 * This website's identity — the ONE place for its name, time zone and the placeholder contact details shown in
 * preview mode (`npm run dev` without Supabase). Everything the owner manages (services, prices, hours, real
 * contact details, text and pictures) lives in the dashboard at /admin/.
 */
export const SITE = {
  /** The business name. The dashboard's Business page overrides it once connected. */
  name: 'Sundae School Cakes',
  /** IANA time zone of the business. */
  timezone: 'America/Toronto',
  /** Fictional contact details for preview mode only. */
  previewContact: {
    email: 'hello@sundaeschoolcakes.example',
    phone: '(416) 555-0185',
    address: '903 Dundas Street W, Toronto, ON',
  },
};
