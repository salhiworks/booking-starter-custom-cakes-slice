# Custom Cake Studio Booking Website: "Slice" Starter

A finished booking website for a small custom cake studio that meets people for tastings and design talks, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Sundae School Cakes**, a fictional custom cake studio on Dundas West, Toronto (America/Toronto, CAD, en-CA).

A cake shop window with the cakes already cut. Five tall slices stand on one shelf, each on its own stripe of colour, and one headline runs across all of them and changes colour at every edge. Open a stripe and its layers are named. Below, the visitor stacks a slice of their own from photographs, and what they build goes on the booking as a note. What is booked is always a visit: a tasting, a design meeting, a chat or a time to collect, never a cake.

- **First screen**: five full-height stripes, five slices. They widen on hover, tap or Enter to name the layers. On a phone they lie on top of each other and the slices lean in from alternate sides.
- **Slice builder**: five sponges, five fillings and five finishes, cut from photographs along their own buttercream lines, so all 125 combinations fit.
- **Visits and prices**: a cut cake lying down. The longer the visit, the thicker its layer.
- **Sizes**: cakes drawn to scale from the inches the owner types, each with the number it feeds, and a fork to measure by.
- **Allergens**: one sentence as large as a headline, and under it, in plain words, what the kitchen cannot promise.
- **Online booking**: One booking is one visit by one party to one baker: a tasting, a talk or a collection time. It is never a cake order. A day and time, contact details, an optional note and an emailed 6-digit code; requests wait for the owner to confirm them.
- **The owner dashboard** at `/admin/`: visits, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Pistachio, chocolate, vanilla, apricot and raspberry as flat fields with square cuts. Caprasimo, a fat soft face that looks piped, with Quicksand for reading. Photographs of cake with open crumb, bleeding jam and honest knife marks.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** The page says plainly that a visit is booked and that the cake is agreed and priced later. It claims no awards, reviews, certificates, inspections or years of trading. If your kitchen must show a licence, an inspection result or allergen wording set by law, add it in your own words.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (CAD, en-CA here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| Cake Tasting for Two | 45 min | 15 min | $45 |
| Wedding Cake Tasting | 75 min | 15 min | $85 |
| Design Meeting | 45 min | 15 min | free |
| Birthday Cake Chat | 20 min | 10 min | free |
| Collection Slot | 15 min | 0 min | free |

Hours: Tuesday 10:00–18:00 · Wednesday 10:00–18:00 · Thursday 10:00–18:00 · Friday 10:00–19:00 · Saturday 09:00–16:00. Times every 15 minutes, 24 hours' notice, up to 60 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5434
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
