# EcoWatch Global 🌍

> Environmental Crisis Monitoring & Action Platform — React 18 + Vite hands-on project.

---

## Quick Start

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`.

---

## Topics Covered

| Topic | Where |
|---|---|
| **Reusable Components** | `Button`, `Badge`, `Card`, `Modal`, `Loader`, `Navbar`, `SearchBar` |
| **State Management** | `AppContext.jsx` — `useReducer` + Context API |
| **Custom Hooks** | `useForm`, `useDebounce`, `useLocalStorage`, `useIncidents` |
| **Forms & Validation** | `ReportIncident.jsx`, `VolunteerRegister.jsx` |
| **Routing** | `App.jsx` — React Router v6, dynamic segments, lazy loading |
| **Error Handling** | `ErrorBoundary.jsx`, not-found guards, empty states |
| **Security** | `sanitize.js`, `validators.js`, CSP meta, noopener links |
| **Performance** | `React.memo`, `useMemo`, `useCallback`, code-splitting |

---

## Project Structure

```
src/
├── data/seed.js              # 🌱 15 global incidents + region/volunteer data
├── context/AppContext.jsx    # Global state (useReducer)
├── hooks/
│   ├── useForm.js            # Form state + composable validation
│   ├── useDebounce.js        # Delay search dispatches
│   ├── useLocalStorage.js    # Persist across sessions
│   └── useIncidents.js       # Filtered list + stats (useMemo)
├── utils/
│   ├── validators.js         # required, isEmail, noScript, …
│   └── sanitize.js           # stripHtml, sanitizeObject, formatNumber
├── components/
│   ├── common/               # Button, Badge, Card, Loader, Modal, Navbar, …
│   ├── incidents/            # IncidentCard, IncidentList, IncidentFilter
│   └── stats/StatsBar.jsx
├── pages/
│   ├── Dashboard.jsx         # Overview with filter sidebar
│   ├── IncidentDetail.jsx    # Deep-dive with share modal
│   ├── ReportIncident.jsx    # Validated form → adds to context
│   ├── VolunteerRegister.jsx # Multi-field form with checkbox group
│   ├── RegionView.jsx        # Filtered by world region
│   └── NotFound.jsx          # 404 catch-all
├── ErrorBoundary.jsx         # Class component error boundary
├── App.jsx                   # Routes + Suspense + lazy()
└── main.jsx                  # ReactDOM.createRoot entry point
```

---

## Key Patterns Explained

### 1 · Reusable Components
- **Button** is polymorphic — renders `<Link>`, `<a>`, or `<button>` based on props.
- **Card** uses the *Compound Component* pattern (`Card.Header`, `Card.Body`, `Card.Footer`).
- **Badge** maps a `variant` prop to a CSS class (`badge-critical`, `badge-resolved`, …).
- All wrapped in `React.memo` to prevent unnecessary re-renders.

### 2 · State Management
`AppContext` uses `useReducer` with typed action constants.  
`useCallback` on every dispatcher keeps function references stable so `React.memo`
components don't re-render when unrelated state changes.

### 3 · Custom Hooks
| Hook | Purpose |
|---|---|
| `useForm` | Values, errors, touched map, per-field + whole-form validation, async submit |
| `useDebounce` | Returns a value that only changes 300 ms after the last update |
| `useLocalStorage` | Like `useState` but reads/writes JSON in `localStorage` |
| `useIncidents` | `useMemo`-driven filter + search + stats, optional `regionFilter` param |

### 4 · Forms & Validation
Rules are *composable functions* — each returns `(value) => errorString | ''`.
```js
const RULES = {
  email: [required(), isEmail()],
  title: [required(), minLength(10), noScript()],
}
```
Errors only show after a field is touched (blurred), or all at once on first submit.

### 5 · Routing
```
/                   → Dashboard
/incident/:id       → IncidentDetail
/report             → ReportIncident
/volunteer          → VolunteerRegister
/region/:regionName → RegionView
*                   → NotFound
```
All pages are `React.lazy` → separate JS chunk downloaded only when visited.

### 6 · Error Handling
- `ErrorBoundary` (class component) catches render errors in any child subtree.
- Dev mode shows the full component stack trace.
- `IncidentDetail` guards unknown `:id` params.
- `RegionView` guards unknown `:regionName` params.
- `IncidentList` shows an empty-state card when filters return nothing.

### 7 · Security
- `noScript()` validator rejects `<script>`, `javascript:`, and `onXxx=` patterns.
- `sanitizeObject()` strips HTML tags + JS injection from all string fields before storing.
- `rel="noopener noreferrer"` on all external links.
- Content-Security-Policy `<meta>` tag in `index.html`.
- Never `dangerouslySetInnerHTML` — all user content rendered as text nodes via JSX.

### 8 · Performance
| Technique | Location |
|---|---|
| `React.lazy` + `Suspense` | `App.jsx` — pages split into separate chunks |
| `React.memo` | Every reusable component + IncidentCard |
| `useMemo` | Filtered incident list, stats in `useIncidents` |
| `useCallback` | All dispatchers in AppContext, event handlers in lists |
| `useDebounce` | SearchBar — batches context updates to 300 ms |

---

## Seed Data

`src/data/seed.js` exports:
- `incidents` — 15 realistic global environmental incidents.
- `regionStats` — pre-computed per-region aggregate stats.
- `volunteerProfiles` — 5 sample volunteer records.
- Constants: `INCIDENT_TYPES`, `REGIONS`, `SEVERITIES`, `STATUSES`, `INCIDENT_TYPE_ICONS`.

Replace this file's exports with a real API call to switch to live data.
