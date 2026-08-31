# Frontend Documentation – Tanishq Stores

## 1. Purpose for Developers

This project is the React frontend for the Tanishq Stores Locator experience. For a React developer, the important thing to understand is that this app is not a typical CRUD dashboard; it is a marketing and discovery-driven storefront with:

- route-based store discovery flows
- SEO-sensitive page rendering
- API-driven content and store detail pages
- appointment and visitor form submissions
- multiple collection-themed views

If you are implementing a new feature, the best place to start is usually one of these layers:

- page layer: [src/pages](src/pages)
- reusable UI layer: [src/component](src/component)
- data layer: [src/hooks](src/hooks) and [src/api](src/api)
- shared utilities: [src/utils](src/utils)

---

## 2. Tech Stack

### Core framework
- React 18
- React DOM
- React Router DOM

### Data and state
- TanStack React Query
- Axios

### UI and animation
- Tailwind CSS
- Swiper
- GSAP
- Lucide React

### SEO and analytics
- React Helmet
- React GA4
- Google Maps React

### Build tools
- Create React App via react-scripts

---

## 3. Project Structure for React Development

```text
src/
  App.js
  Routing.jsx
  index.js
  api/
  assets/
  component/
  hooks/
  layouts/
  pages/
  services/
  shared/
  utils/
```

### How to think about each folder

- [src/App.js](src/App.js): global app shell, React Query provider, router wrapper, shared layout
- [src/Routing.jsx](src/Routing.jsx): all route definitions; add new routes here
- [src/pages](src/pages): top-level route pages; keep page logic here, not in shared components
- [src/component](src/component): reusable UI components; prefer this for anything reused across pages
- [src/hooks](src/hooks): custom hooks for API access and shared logic; ideal for feature-specific data fetching
- [src/api](src/api): endpoint wrappers and request functions
- [src/services](src/services): lower-level request helpers and transport logic
- [src/assets](src/assets): images, CSS, icons, and static data
- [src/utils](src/utils): cross-cutting utilities such as analytics helpers

---

## 4. Application Flow

The frontend bootstraps in the following sequence:

1. [src/index.js](src/index.js) mounts the React app.
2. [src/App.js](src/App.js) initializes the shell.
3. The app provides:
   - React Query context
   - React Router context
   - shared layout components such as navbar and footer
4. [src/Routing.jsx](src/Routing.jsx) decides which page component to render.
5. A page component uses hooks or service functions to fetch backend data.

For implementation work, follow this mental model:

- route changes -> update [src/Routing.jsx](src/Routing.jsx)
- new page UI -> create/update a file in [src/pages](src/pages)
- new reusable element -> add it to [src/component](src/component)
- new API action -> add it in [src/api](src/api) and expose a hook in [src/hooks](src/hooks)

---

## 5. Main Entry Files

### src/App.js
This file contains the top-level app layout. It:
- sets up React Query
- renders the navbar and footer globally
- defines a banner/event messaging mechanism
- wraps the app in the router

### src/Routing.jsx
This file defines the available application routes. Some key routes are:

| Route | Purpose |
|---|---|
| / | Home page |
| /app-moduleeb61394 | Home page with noindex flag |
| /dxc-stores | DXC stores page |
| /store-locator/jewellery-stores/collections/celeste | Celeste collection |
| /store-locator/jewellery-stores/collections/soulmate | Soulmate collection |
| /store-locator/jewellery-stores/collections/elysian | Elysian collection |
| /store-locator/jewellery-stores/collections/diamonds | Diamonds collection |
| /store-locator/jewellery-stores/:state/:city/:storename | Store detail page |
| /store-locator/jewellery-stores/city/:id | City page |
| /wedding-store | Wedding store page |
| /rivaah-catalog | Rivaah catalog page |

---

## 6. Page Structure and Implementation Patterns

### Home page
File: [src/pages/home.jsx](src/pages/home.jsx)

This is a good example of a page that:
- composes multiple presentational components
- uses a hook to fetch store count information
- updates local state based on API results
- triggers analytics on mount

Implementation pattern:
- keep page-level data fetching in the page or a custom hook
- derive display data from API results
- keep layout composition simple and readable

### Store detail page
File: [src/pages/detail.jsx](src/pages/detail.jsx)

This page is a more complex example of page-level implementation. It shows how to:
- read route params with useParams
- fetch data asynchronously
- manage multiple state variables
- render conditional UI based on API content
- integrate maps and FAQ content

For a new feature similar to this page:
- keep the fetch logic isolated
- split large page logic into smaller components when the file becomes too long
- move repeated API logic into hooks if used by more than one page

### City page
File: src/pages/city.jsx

Responsibilities:
- shows stores related to a selected city
- displays city-specific store listings

### Collection pages
Files:
- src/pages/celesteCollection.jsx
- src/pages/soulMateCollection.jsx
- src/pages/elysian.jsx
- src/pages/diamondCollection.jsx

Responsibilities:
- show collection-based store listings
- allow users to browse curated themes and stores

### Other pages
- src/pages/404.jsx: not found page
- src/pages/dev.jsx: development/testing page
- src/pages/DCX.jsx: DXC-specific view
- src/pages/rivaahCatalog.jsx: Rivaah catalog page

---

## 7. Component Architecture

The [src/component](src/component) folder contains reusable UI blocks such as:

- [src/component/navbar.jsx](src/component/navbar.jsx): top navigation
- [src/component/footer.jsx](src/component/footer.jsx): global footer
- [src/component/search.jsx](src/component/search.jsx): store search UI
- [src/component/heading.jsx](src/component/heading.jsx): shared page headings
- [src/component/button.jsx](src/component/button.jsx) and [src/component/buttonCur.jsx](src/component/buttonCur.jsx): reusable buttons
- [src/component/maps.jsx](src/component/maps.jsx): map rendering component
- [src/component/bookAnAppointment.jsx](src/component/bookAnAppointment.jsx): appointment modal/flow
- [src/component/storePlate.jsx](src/component/storePlate.jsx) and [src/component/diamondStorePlate.jsx](src/component/diamondStorePlate.jsx): store cards
- [src/component/Home](src/component/Home): homepage section components

### Developer guidance
- Keep components focused on presentation unless they need shared business logic.
- Prefer props over hardcoding values.
- If a component starts handling too much data or side effects, move that responsibility to a hook or page.
- Reuse existing shared components before creating new ones.

---

## 8. Data Flow and API Layer

### API client
Files:
- [src/api/client.js](src/api/client.js)
- [src/services/apiHandler.jsx](src/services/apiHandler.jsx)
- [src/api/stores.js](src/api/stores.js)

The frontend communicates with the backend using Axios. The recommended implementation pattern is:

1. Create or update an API function in [src/api/stores.js](src/api/stores.js) or [src/services/apiHandler.jsx](src/services/apiHandler.jsx)
2. Expose that action through a custom hook in [src/hooks/useStores.js](src/hooks/useStores.js)
3. Use the hook inside a page or component
4. Render the returned data and handle loading/error states

### Common implementation patterns
- read-only data: use React Query hooks such as useQuery
- write operations: use useMutation for forms and submissions
- page-specific data: fetch in the page if it is only used there
- cross-page data: centralize in hooks and reuse across components

### Environment configuration
The app reads environment variables such as:
- REACT_APP_API_BASE_URL
- REACT_APP_TRACKING_ID
- REACT_APP_EMBED_MAP

When implementing a new feature, add the relevant env variable in the environment setup before wiring the API call.

---

## 9. State Management Approach

This app uses a pragmatic mix of React state patterns:

- local component state with useState
- side effects with useEffect
- React Query for server state

### Practical guidance for developers
- Use local state for UI-only concerns such as modal visibility, toggles, and temporary form values.
- Use React Query for anything fetched from the backend.
- Avoid overusing prop drilling; if state becomes shared across siblings or multiple sections, consider moving it to a parent or a custom hook.

### Existing hook examples
- [src/hooks/useStores.js](src/hooks/useStores.js): custom hooks for store listing, details, search, collection data, and form submissions

When adding a new feature, prefer creating a dedicated hook instead of writing fetch logic directly inside the page component.

---

## 10. Styling Approach

The app uses a combination of:

- Tailwind CSS utility classes directly in JSX
- component-level CSS files
- global CSS in [src/global.css](src/global.css) and [src/index.css](src/index.css)
- static CSS files under [src/assets/css](src/assets/css)

### Developer guidance
- Follow the existing Tailwind-first style approach for new UI.
- Keep custom CSS scoped to the component when it is truly needed.
- If a feature needs visual polish or branding treatment, use the existing asset patterns rather than introducing a new styling system.

---

## 11. SEO and Analytics

### SEO
The app uses React Helmet to set page metadata such as descriptions and robots rules.

### Analytics
The app integrates:
- Google Analytics 4 via react-ga4
- GTM event pushing through src/utils/gtmDataLayer.js

This is used for pageviews and header interactions.

---

## 12. Setup and Development

### Install dependencies
```bash
npm install
```

### Start local development server
```bash
npm start
```

### Build for production
```bash
npm run build
```

### Run tests
```bash
npm test
```

### Useful development notes
- The app uses Create React App, so most standard CRA workflows apply.
- If you are wiring a new backend endpoint, confirm the base URL and env variables first.
- For route-based work, verify the URL pattern in [src/Routing.jsx](src/Routing.jsx) and any related page component.
- For UI changes, check whether the feature belongs in a shared component or a page-specific component.

---

## 13. Implementation Checklist for New Features

When adding a feature, use this checklist:

1. Identify the page or view that should own the feature.
2. Decide whether the UI should be page-specific or reusable.
3. Add or update the relevant route in [src/Routing.jsx](src/Routing.jsx) if needed.
4. Create or update the component in [src/component](src/component) if it is shared.
5. Add the API call in [src/api](src/api) and expose it via a hook in [src/hooks](src/hooks).
6. Connect the hook to the page or component.
7. Handle loading, success, and error states.
8. Ensure analytics and SEO remain intact if the feature affects visible routes.

---

## 14. Suggested Improvements for the Codebase

Good next-step upgrades for a React developer working on this project:
- introduce TypeScript progressively
- split large pages into smaller presentational and container components
- standardize form handling with reusable form components
- improve test coverage for critical flows such as search and booking
- centralize constants and API endpoint configuration
- reduce legacy inline logic in pages by extracting custom hooks

---

## 15. Summary

This frontend is a React-based store locator experience built around route-driven pages, API-backed content, and reusable UI components. For a React developer, the main implementation pattern is:

- page logic in [src/pages](src/pages)
- reusable UI in [src/component](src/component)
- data access in [src/hooks](src/hooks) and [src/api](src/api)
- shared utilities in [src/utils](src/utils)

That structure is the best starting point for building new features cleanly and consistently.
