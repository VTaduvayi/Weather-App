# Weather Forecast App

Production-grade weather forecast application built with **React 18 + TypeScript 5 + Vite**.  
Feature-based architecture with co-located TypeScript styles (zero CSS files), animated canvas backgrounds, and a production-grade city autocomplete system.

---

## Quick Start

```bash
npm install
npm run dev          # → http://localhost:5173
```

On first run, paste your [OpenWeatherMap API key](https://openweathermap.org/api)
(free tier, sign up in 30 seconds). The key is validated, then stored in `localStorage`.

---

## Commands

| Command | Description |
|---|---|
| `npm run dev` | Development server (HMR) |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview production build locally |
| `npm test` | Run tests in watch mode |
| `npm run test:coverage` | Single-pass with V8 coverage report |
| `npm run type-check` | TypeScript strict check (no emit) |
| `npm run lint` | ESLint |

---

## Architecture

Feature-sliced design — each feature owns its components, hooks, utils, and styles:

```
src/
├── features/
│   ├── search/
│   │   ├── components/
│   │   │   ├── SearchBar.tsx / .styles.ts      # Debounced autocomplete, keyboard nav, coord-based selection
│   │   │   └── SearchHistory.tsx / .styles.ts  # Persistent history with undo
│   │   ├── hooks/
│   │   │   └── useDebounce.ts                  # Generic debounce hook
│   │   └── utils/
│   │       └── autocomplete.ts                 # Scoring, deduplication, ranking algorithm
│   │
│   ├── weather/
│   │   ├── api/
│   │   │   └── weatherApi.ts                   # Fetch layer: weather, forecast, geocoding
│   │   │                                       # Caches + rate limiter
│   │   ├── components/
│   │   │   ├── ApiKeySetup.tsx / .styles.ts    # First-run API key entry
│   │   │   ├── ErrorMessage.tsx / .styles.ts   # Grid-based animated error banner
│   │   │   ├── TemperatureGraph.tsx / .styles.ts # 24h chart (Chart.js)
│   │   │   ├── WeatherBackground.tsx / .styles.ts # Canvas animated scene (stars, rain, snow…)
│   │   │   ├── WeatherCard.tsx / .styles.ts    # Current conditions card
│   │   │   └── WeeklyForecast.tsx / .styles.ts # 7-day outlook
│   │   ├── hooks/
│   │   │   └── useWeather.ts                   # useReducer state machine
│   │   ├── types/
│   │   │   └── weather.ts                      # All domain interfaces
│   │   └── utils/
│   │       ├── cache.ts                        # MemoryCache (TTL) + RateLimiter
│   │       ├── formatters.ts                   # Pure display helpers
│   │       └── weatherBackground.ts            # Canvas scene rendering utils
│   │
│   └── settings/
│       ├── context/
│       │   └── ThemeContext.tsx                 # Dark/light provider + CSS injection
│       └── theme/
│           └── theme.ts                        # Design tokens, palettes, style factories
│
├── shared/
│   ├── hooks/
│   │   └── useMediaQuery.ts                    # Responsive breakpoint hook
│   └── utils/
│       ├── sanitise.ts                         # Input validation (API key, city names)
│       ├── storage.ts                          # Schema-versioned localStorage wrapper
│       └── appStorage.ts                       # Domain storage (API key, search history)
│
├── __tests__/                                  # Vitest + React Testing Library (33 tests)
├── App.tsx                                     # Root component
└── main.tsx                                    # Entry point
```

---

## Key Features

1. **Current weather** — temperature, feels-like, description, min/max, wind, humidity, sunrise/sunset
2. **24-hour temperature graph** — Chart.js line chart with weather icons
3. **7-day forecast** — daily high/low, precipitation probability, weather icons
4. **Smart autocomplete** — ranked suggestions with major-city/capital priority, deduplication, and normalization (München → Munchen)
5. **Coordinate-based selection** — selecting a suggestion fetches weather by lat/lon with the correct display name
6. **Search history** — persisted in localStorage, click to re-fetch, remove with undo (multi-level)
7. **Dark/light theme** — toggle with adaptive palette; animated canvas background
8. **Responsive** — mobile-first layout via `useMediaQuery`

---

## Design Decisions

### Feature-sliced architecture
Code is organized by domain (`search`, `weather`, `settings`) with shared utilities
in `shared/`. Each feature owns its components, styles, hooks, and utils.

### CSS-in-JS (zero runtime)
All styles are co-located `.styles.ts` files exporting `React.CSSProperties` objects.
No stylesheet files, no class names, no specificity conflicts.

### Autocomplete ranking
The autocomplete system uses a client-side scoring algorithm:
- **Exact match**: +100 | **Prefix match**: +70 | **Contains**: +30
- **Major city bonus**: +25 | **Capital bonus**: +15
- **Short name bonus**: +10 (Berlin vs Berlingen)
- Deduplication by normalized name + country code
- Unicode normalization (NFD → strip diacritics → lowercase)

### Security — input sanitisation
- **API key**: validated against `/^[a-f0-9]{32}$/` before storage
- **City names**: validated against Unicode letter allowlist (`[\p{L}\s\-'.,()]+`); rejects injection
- **Icon codes**: validated against `/^[0-9]{2}[dn]$/` before URL construction
- **Schema versioning**: localStorage data wiped cleanly on version bump

### Request caching + rate limiting
- Weather: 2 min TTL | Forecast: 15 min TTL | Daily: 30 min TTL | Geocoding: 2 min TTL
- Client-side rate limiter: max 20 requests / 60s — prevents quota burnout
- `AbortSignal.timeout(10s)` on all weather fetch calls

### Performance
- `React.memo` on all major components
- `useMemo` for stable style objects and derived data
- Weather + forecast fetched in parallel with `Promise.all`
- Canvas background via `requestAnimationFrame` with GPU layer isolation (`willChange: 'transform'`)
- 150ms debounce on autocomplete input
- Grid-based show/hide for error banner (no layout shift)

---

## Testing

```
33 tests across 4 files
├── sanitise.test.ts     — input validation (key, city)
├── weatherApi.test.ts   — success mapping, cache, error codes
├── WeatherCard.test.tsx — rendered fields, icon sanitisation
└── SearchBar.test.tsx   — submit, keyboard, empty guard, loading
```

Run: `npm test` (watch) or `npx vitest run` (single pass)

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI | React 18, TypeScript 5 |
| Build | Vite 5 |
| Charting | Chart.js + react-chartjs-2 |
| Testing | Vitest, React Testing Library, jsdom |
| API | OpenWeatherMap (weather, forecast, geocoding) |
| Styling | CSS-in-JS (TypeScript objects) |

---

## Extending

- **°F toggle**: add `unit: 'metric' | 'imperial'` to state; pass to API calls
- **Geolocation**: use `navigator.geolocation` → coord-based fetch already supported
- **PWA support**: add `vite-plugin-pwa` and a `manifest.json`
- **E2E tests**: add Playwright for full integration coverage
- **Backend proxy**: move API key server-side to avoid client exposure

