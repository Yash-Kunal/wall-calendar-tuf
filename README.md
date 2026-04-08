# Interactive Wall Calendar (Next.js)

A frontend-only wall calendar component inspired by a physical hanging calendar with:

- Hero image-first wall calendar aesthetic
- Date range selection (start, end, in-between states)
- Notes section persisted to localStorage by month/range
- Responsive desktop/mobile layout

--

- Used Next.js App Router for clean structure and easy Vercel deploy.
- Built the calendar as a client component for fast, interactive UX.
- Stored notes in localStorage so data persists without a backend.
- Implemented simple start/end date-range logic for usability.
- Kept styling in one global CSS file to create a clear wall-calendar look.
- Kept config minimal for reliability and low maintenance.

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start dev server:

```bash
npm run dev
```

3. Open http://localhost:3000

## Build

```bash
npm run build
```

## Deployed Link
https://wall-calendar-tuf-nine.vercel.app/

## Key implementation details

- Main component: `components/WallCalendar.js`
- Styling: `app/globals.css`
- Notes persistence key includes month + selected range
- Month switching resets current range to prevent cross-month ambiguity
