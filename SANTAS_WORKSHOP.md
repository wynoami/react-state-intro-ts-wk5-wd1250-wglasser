# 🎅 Santa's Workshop — Toy Builder

**Live site:** [atlas-react-state-wglasser.netlify.app](https://atlas-react-state-wglasser.netlify.app) <!-- replace with your real Netlify URL -->

A React + TypeScript app where Santa's elves browse a catalog of toys, search and sort it, page through it five toys at a time, and load toys onto Santa's sleigh. It's my original take on the Atlas School **React State Introduction** project. The assignment instructions are in [README.md](./README.md).

## The idea

Instead of a school course catalog, the same features drive a Christmas toy workshop. Each required column has a holiday version:

| Assignment column | Santa's Workshop  |
| ----------------- | ----------------- |
| Trimester         | Workshop Week     |
| Course Number     | Toy Code          |
| Course Name       | Toy Name          |
| Semester Credits  | Build Hours       |
| Prerequisites     | Needs Built First |
| Enroll / Drop     | Load / Unload     |
| Class Schedule    | Sleigh Manifest   |
| Classes Enrolled  | Toys on the Sleigh |

## Features

- **Loads from an API:** every row is fetched from `/api/toys.json` with `fetch` inside `useEffect`.
- **Live search:** filters by Toy Code or Toy Name as you type. It ignores upper/lower case and doesn't need Enter.
- **Sorting:** click any column heading to sort ascending, then click again for descending. Week and Build Hours sort as numbers.
- **Pagination:** 5 toys per page. Previous is disabled on the first page and Next on the last.
- **Load / Unload:** add toys to the Sleigh Manifest or remove them. State is shared through React Context.
- **Live header count:** "Toys on the Sleigh" always matches the manifest. The header also totals the Build Hours.
- **Extras:**
  - A loaded toy can't be loaded twice.
  - Snow falls gently over the page, and switches off for anyone whose computer is set to reduce motion.
  - Original sleigh logo and gift-box favicon.

## Built with

React 19 · TypeScript · Vite · CSS animations · Netlify

React concepts practiced: `useState`, `useEffect`, derived state (filter → sort → slice), controlled inputs, `createContext` / `useContext` with a custom `useSleigh()` hook, and immutable state updates.

## Project structure

```
public/
  api/toys.json        # the "API" data (22 toys)
  favicon.svg          # gift-box tab icon
src/
  App.tsx              # wraps the app in SleighProvider
  Header.tsx           # logo + live sleigh count and build hours
  ToyCatalog.tsx       # fetch, search, sort, pagination, Load buttons
  SleighManifest.tsx   # toys on the sleigh, Unload buttons
  SleighContext.ts     # context + useSleigh() hook
  SleighProvider.tsx   # owns the loaded-toys state
  HolidayEffects.tsx   # falling snow
  types.ts             # Toy type and sort types
  index.css            # candy-cane / pine-green theme
netlify.toml           # Netlify build settings
```

## Run it locally

```bash
npm install
npm run dev -- --host
```

Then open the forwarded port 5173. To check the production build, run `npm run build` and then `npm run preview -- --host` (port 4173).

## Author

Wynoami Glasser · Atlas School, Full-Stack Software Engineering