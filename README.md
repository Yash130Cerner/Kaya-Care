# Nishit Shah, RMT — Website

A premium one-page website for **Nishit Shah, Registered Massage Therapist**.
Built with React + TypeScript + Vite + Tailwind CSS. Calm, editorial, accessible,
and content-driven from a single JSON file.

---

## Requirements

- **Node.js 18+** (Node 20 LTS recommended)
- npm 9+ (bundled with Node)

## Run locally

```bash
npm install      # install dependencies
npm run dev      # start the dev server
```

Then open the URL Vite prints — by default **http://localhost:5173**.

## Build & preview production

```bash
npm run build    # type-checks and builds to /dist
npm run preview  # serves the built site locally to verify it
```

`npm run lint` runs a type-check only (`tsc --noEmit`).

---

## Editing content (the important part)

**Almost all text lives in one file:** [`src/data/siteContent.json`](src/data/siteContent.json).
Edit it and the site updates — you should rarely need to touch the components.

It is organized by section: `brand`, `nav`, `booking`, `hero`, `positioning`,
`credibility`, `approach`, `treatments`, `about`, `experience`, `method`,
`testimonials`, `bookingCta`, `footer`.

If you add a **new field**, also add it to the matching interface in
[`src/types/content.ts`](src/types/content.ts) so TypeScript stays happy.

### Replacing the placeholder text you must change before launch
- `footer.email`, `footer.phone`, `footer.location`
- `footer.registration` → real CMTO registration number
- `footer.social` → real Instagram / LinkedIn URLs
- `testimonials.items` → real, consented testimonials (and set `isPlaceholder` to `false`)
- All `[placeholder]` markers

## Replacing images

Drop real photos into `public/images/` using the exact filenames listed in
[`public/images/README.md`](public/images/README.md). They appear automatically.
Until then, the site shows tasteful warm placeholders — nothing looks broken.

## Changing the booking method later

Open `siteContent.json` → the `booking` object.

**Option A — in-site request form (default).** `booking.mode` is `"modal"`.
Clicking any "Book" button opens an accessible appointment-request modal.

**Option B — external booking platform (Jane App, Noterro, ClinicSense, Calendly).**
This is the production standard for most RMTs because the platform handles
calendars, reminders, intake, and direct billing. To switch:

```json
"booking": {
  "mode": "external",
  "externalUrl": "https://your-clinic.janeapp.com",
  ...
}
```

Every "Book" button now opens that URL in a new tab; the modal is bypassed.

## Connecting real form submission

The modal currently **simulates** submission. To wire a real backend, open
[`src/components/BookingModal.tsx`](src/components/BookingModal.tsx) and find the
`BACKEND INTEGRATION POINT` comment in `handleSubmit`. Replace the `setTimeout`
with a `fetch` to your API/serverless function, or an email service (Formspree,
Resend, EmailJS). The collected `values` object is ready to send.

---

## Project structure

```
nishit-shah-rmt/
├── index.html                 # meta, fonts, structured-data placeholders
├── package.json
├── vite.config.ts             # Vite + React + "@/..." path alias
├── tailwind.config.js         # design tokens (palette, fonts, radii, shadows)
├── postcss.config.js
├── tsconfig*.json
├── public/
│   ├── favicon.svg            # NS monogram
│   └── images/                # drop real photos here (see README inside)
└── src/
    ├── main.tsx               # entry point
    ├── App.tsx                # composes sections in order
    ├── index.css             # Tailwind layers, base type, grain, reduced-motion
    ├── data/
    │   ├── siteContent.json   # ← ALL site copy
    │   └── content.ts         # typed accessor
    ├── types/content.ts       # content interfaces
    ├── context/BookingContext.tsx  # opens modal or external URL
    ├── hooks/
    │   ├── useScrollReveal.ts # IntersectionObserver reveals (reduced-motion safe)
    │   └── useFocusTrap.ts    # accessible modal focus management
    └── components/
        ├── ui/                # Button, Section, Reveal/Eyebrow, ImageFrame
        ├── Header.tsx  Hero.tsx  CredibilityBar.tsx  Positioning.tsx
        ├── Approach.tsx  Treatments.tsx  About.tsx  Experience.tsx
        ├── Championship.tsx  Method.tsx  Testimonials.tsx
        ├── BookingCTA.tsx  Footer.tsx  BookingModal.tsx
```

---

## Notes on the regulatory framing

Copy intentionally frames physiotherapy as Nishit's **background and education**
(in India) that *informs* his work as an RMT in Canada — never as a physiotherapy
service offered in Canada, since "Physiotherapist" is a protected title here.
Please keep that distinction when editing copy, and confirm final wording against
current CMTO advertising standards before launch.
