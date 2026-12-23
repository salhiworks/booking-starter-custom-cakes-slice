# Design: Slice

Sundae School Cakes, a fictional custom cake studio on Dundas West in Toronto. What is booked is a visit: a tasting, a design meeting, a short chat or a time to collect. Never a cake.

## The idea

A cake shop window with the cakes already cut. Five flavours stand side by side, each on its own stripe of colour, all on one shelf and all in the same light, and the only question on the first screen is the one people really ask: "Which one first?"

The stripe is the unit of everything after that. The header is five tabs that widen with the stripes below them. The price list is a cut cake lying down, where a longer visit is a thicker layer. The phone menu, the footer and the cards of the booking window are layers too.

## Colour

| Name | Value | Used for |
| --- | --- | --- |
| Pistachio | `#cde0b0` | First stripe, the header on phones, Sizes, the booking summary |
| Chocolate | `#3a1d12` | All text on pale grounds, second stripe, finished cakes, Visit |
| Vanilla | `#fff3d6` | Page ground, buttons on raspberry, the booking window |
| Apricot | `#f7b267` | Fourth stripe, Allergens, the big heading of Visit |
| Raspberry | `#b0184a` (`--accent`, the owner's colour) | Fifth stripe, the slice builder, Book, every filled button of the booking window |

Chocolate reads on pistachio at 10.9:1 and on apricot at 8.4:1, vanilla reads on raspberry at 6.2:1. Grounds are flat, they meet at a straight cut and are never blended.

## Type

- **Caprasimo**: headings, flavours, prices, buttons. A fat, soft-cornered face that looks piped. Tight lines (0.84 to 0.98).
- **Quicksand**, 500 to 700: everything that is read, 15 px and up.
- The headline is measured in the browser and set exactly as wide as the screen, so the owner's own words fit too. Up to about sixteen letters it stays on one line. On phones it takes two; when the second line is long, the first slice shrinks to make room.

## Composition

1. **First screen**: five stripes (stacked and leaning in from alternate sides on phones). The last one is Book.
2. **Now build your own**: the slice in the middle, the five finishes, fillings and sponges at its right, a thin line from each chosen word to the cake.
3. **Visits and prices**: five layers with cream between them. Thickness and type size follow the length of the visit.
4. **Three ways it can end**: three finished cakes, wall to wall, the words on plain background.
5. **How many are coming?**: cakes drawn to scale from the inches the owner types, with a fork to measure by.
6. **How early to ask**: honest lead times at the size of a headline.
7. **In our kitchen**: the allergens as one enormous sentence. Nobody can miss it.
8. **Questions**, then **Come hungry** beside an empty plate, then the shop and its hours.

## The signature, exactly

- `src/components/Build.tsx` stacks one slice from five photographs taken from the same spot. The sponge of one, the filling of another and the finish of a third are cut along their own buttercream lines (`src/content/layers.ts`) and fit.
- A new sponge slides in from the left, a filling is spread from left to right, a finish drops on top. Then the new picture simply is the slice.
- They are real radio buttons in three groups. Arrow keys work, and the sentence under the heading is read out when it changes.
- What was built goes on the booking as its note: "The slice I built: chocolate sponge, raspberry jam, burnt meringue."

## The stripes, exactly

- `src/lib/stripes.ts` gives each stripe its place and width. The painted panels are as wide as the screen and only move sideways, so nothing is re-measured while they slide.
- The headline is painted once in every stripe in that stripe's colour, always at the same place on the screen. When an edge slides, it cuts through letters that stand still. The real `h1` sits underneath.
- Opens on hover, tap, or Enter and Space. Only then are the layers named.

## Motion

Stripes that slide like a knife, and the three moves of the builder. Only `transform` and `opacity`. Nothing loops and nothing waits for scrolling. With reduced motion every change is immediate.

## Keep it this way

- Square cuts everywhere. The only curves are in the letters and the buttercream.
- No shadows on the page, except where a slice meets its shelf.
- No small label above a heading, no icons in rows, no cards in rows of three.
- The five slices are a set: same angle, same light, same height. So are the five pictures of the builder. Replace a set together or leave it.
- Cakes must look eaten soon: open crumb, jam that bleeds, a knife mark. No perfect plastic icing.
- Say "visit" or "tasting" wherever something is booked. Never "order", never a cake price.
- Never soften the allergen sentence and never promise that a cake is free from anything.

## Review rounds

**1. The first look at everything.** Slice tips covered flavour names on phones and the name of the shop was cut off. Jam from the pistachio picture brought a strip of green crumb with it. Captions sat on the cakes. The plate ran under the last line of Book on phones. Footer links touched the edge of their stripe. → Smaller, deeper-sunk slices on phones, a short "Book" there, new cut lines measured from the jam itself, captions moved to plain ground with new crops, a tall plate for phones, footer spacing.

**2. Rhythm and room for the demo bar.** "You book a visit. The cake" broke in the wrong place. The Book slab of the first screen was cut off at 1280 and 1024. "Come hungry" ran across the plate and lost its last letters. The scale drawing had flat, mean icing. → One sentence per line, a shorter introduction and a shelf that rises when there is height to spare, the heading set in two lines beside the plate, proper scallops, a bigger allergen heading.

**3. The booking window and the sizes between.** The window was correct and anonymous. "Continue to the code" broke over two lines on a phone. Four cakes were squeezed on the first phone shelf and one was alone on the second. At 1024 the builder was cramped. → Buttons, prices and step titles in Caprasimo, a stripe on every card, three cakes then two and the fork, tighter builder type on low screens, hands and lead times side by side on tablets, no sideways scroll at 320.

**After the rounds.** On a tablet the chocolate and carrot slices touched the name above them, so slices there are smaller. In the builder a thin filling let a sliver of the original one show under it: buttercream fills that gap now. A long headline on a phone ran behind the first slice. With booking switched off, the phone number was raspberry on raspberry; it is now the vanilla button.
