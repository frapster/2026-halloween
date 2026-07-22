# HALLO26 POC

Vanilla TypeScript PWA + Tailwind CSS for the Halloween 2026 party games in `vibe7000.txt`.

## Stack

- **Vanilla TypeScript** (no React) + Vite (Node local dev server)
- **Tailwind CSS v4**
- **PWA** via `vite-plugin-pwa` (service worker + manifest)
- **IndexedDB** (`idb`) for guest bag / hunt progress
- **Stub API** in `src/api/stubs.ts` — no real database
- **GPS averaging** — `GpsAverager` running window (default **5** readings), configured in `src/config.ts`

## Run

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

```bash
npm run build
npm run preview
```

## Demo path

1. `/register` — check in + selfie
2. `/trick` — simulate house NFC taps
3. `/bag` — candy bag / net value
4. `/reveal` — top & bottom 3 + badges
5. `/hunt` — clues + hot/cold GPS meter
6. `/admin` — catalog, chip URLs, activity, reset

## Key config

```ts
// src/config.ts
GPS_WINDOW_SIZE: 5  // change the averaging window here
```
