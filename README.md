# Interactive Wall Calendar (Next.js)

A frontend-only wall calendar component inspired by a physical hanging calendar with:

- Hero image-first wall calendar aesthetic
- Date range selection (start, end, in-between states)
- Notes section persisted to localStorage by month/range
- Responsive desktop/mobile layout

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

## Key implementation details

- Main component: `components/WallCalendar.js`
- Styling: `app/globals.css`
- Notes persistence key includes month + selected range
- Month switching resets current range to prevent cross-month ambiguity
