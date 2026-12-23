# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this custom cake studio website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. America/Toronto>
Spelling and currency: <e.g. en-CA, CAD>
What you make, in a few words: <e.g. birthday and wedding cakes>
Five flavours, with what is on top, the sponge and the filling: <e.g. coconut and lime: toasted coconut, coconut sponge, lime curd>
Everything your kitchen handles that people can be allergic to: <e.g. wheat, eggs, milk, soy, peanuts>
How early people should ask, for a birthday and for a wedding: <e.g. ten days, three months>
Your cake sizes in inches and how many each one feeds: <e.g. 6 inch feeds 12>
How people find the door: <e.g. next to the bike shop, ring the lower bell>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, main button, the five flavours
   - Slice builder: heading, text, button, finishes, fillings, sponges
   - Visits and prices: heading, text
   - Finished cakes: heading, tall picture: name, tall picture: text, second picture: name, second picture: text, third picture: name, third picture: text
   - Sizes: heading, text, cakes
   - How early to ask: heading, lead times
   - Allergens: heading, what is in the kitchen, text
   - Questions: heading, questions
   - Booking: heading, text
   - Visit: heading, finding us
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The page says plainly that a visit is booked and that the cake is agreed and priced later. It claims no awards, reviews, certificates, inspections or years of trading. If your kitchen must show a licence, an inspection result or allergen wording set by law, add it in your own words.
- The allergen sentence is an example. Replace it with everything your own kitchen handles, and have the wording checked for your area.
- The page never promises that a cake is free from anything.
- The lead times, the one wedding cake a day, the delivery area and the numbers each size feeds are examples. Put in your own before you publish.
- Every price is for the visit and is paid at the shop. The page never suggests paying or leaving a deposit online.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. Each visit is one layer, in the order of the dashboard, and its thickness and type size follow its length. The booking window groups visits by words in their names: “tasting” goes under With cake, “meeting”, “chat” or “design” under With a pencil, “collect” or “pickup” under With a box, anything else under More. The Book links of the stripes and of the builder open the first visit whose name contains “Cake Tasting”. If there is none, they open the list. A line starting with “Good for:” in the description is shown on its own in the booking window.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Have the allergen sentence and the paragraph under it checked for your area before you publish.
- Replace the five slices on the first screen as a set: same distance, same light, transparent background.
- The builder's pictures only fit each other. If you do not make one of its layers, rename it to something that looks the same or switch it off in the Website tab.
- Phones show their own tall version of the plate until you upload another picture in Website → Booking.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Requests wait for you to confirm them (Bookings → Confirm or Decline); switch on instant confirmation in Booking policies if you prefer.
