# React: Beginner to Expert Roadmap

You learn React here by building **one app that grows with you**: **LearnTrack**, a personal tracker for what you are learning (topics, notes, progress, resources). Each phase adds a few new React ideas and a few new features. By the end you will have a real, deployed, tested, full-stack app that you wrote yourself.

> **How to use this file**
> - Work through the phases in order. Don't skip the checklists; they are how you know you actually learned it.
> - Tick boxes (`[ ]` → `[x]`) as you go and commit the change, so your progress lives in Git.
> - When a phase is done, tag it: `git tag phase-03 && git push --tags`. You can always look back at how your code looked.
> - Stuck for more than 30 minutes? Re-read the linked docs, then ask for help. Being stuck is part of learning.

**Main reference:** the official docs at [react.dev/learn](https://react.dev/learn). Every phase links the pages to read.

---

## The app: LearnTrack

| Area | What it does (by the end) |
|---|---|
| Topics | Add, edit, delete and filter learning topics (e.g. "useEffect"), each with a status: *To learn / Learning / Done* |
| Notes | Write notes per topic |
| Resources | Save links (docs, videos) per topic |
| Dashboard | Progress stats and a streak counter |
| Explore | Search public data (GitHub repos) to find learning material |
| Accounts | Log in, data saved on a server |

---

## Repo layout

Your repo already has `01viteReact/` (a fresh Vite + React 19 starter). Keep it as your scratchpad for quick experiments. Build the real app in a new folder:

```
React/
├── 01viteReact/     ← playground for small experiments
├── learntrack/      ← the app you grow phase by phase (Phases 0–15)
├── learntrack-next/ ← the Next.js version (Phase 16)
└── ROADMAP.md       ← this file
```

---

## Level 1: Beginner

### Phase 0: Setup and the JavaScript you need (≈ 3–5 days)

React is "just JavaScript", so weak JS makes React feel hard.

**Learn**
- Node.js + npm, VS Code, the browser DevTools, Git basics (commit, branch, push)
- Modern JS: `let`/`const`, arrow functions, template strings, destructuring, spread `...`, `map`/`filter`/`find`/`reduce`, modules (`import`/`export`), `async`/`await`, `fetch`, optional chaining `?.`

**Build**
- Create the app: `npm create vite@latest learntrack -- --template react`, then `npm install` and `npm run dev`
- Delete the starter content so `App.jsx` just shows "LearnTrack"
- Install the **React Developer Tools** browser extension

**Done when**
- [ ] The app runs at `localhost:5173` and shows "LearnTrack"
- [ ] I can explain what `map`, `filter` and destructuring do without looking it up
- [ ] I committed and pushed the empty app

📖 [Quick Start](https://react.dev/learn), [JS refresher (MDN)](https://developer.mozilla.org/en-US/docs/Learn/JavaScript)

---

### Phase 1: JSX and components (≈ 3–4 days)

**Learn**
- What a component is (a function that returns JSX)
- JSX rules: one parent element, `className`, `{}` for JS expressions, self-closing tags
- Splitting UI into small components and files; `export default` vs named exports
- Basic CSS for components

**Build** (static, hard-coded content is fine)
- `Header` with the app name and a nav bar (links do nothing yet)
- `TopicCard` that shows a topic title, description and status
- `TopicList` that shows three `TopicCard`s
- `Footer`

**Done when**
- [ ] Each component lives in its own file under `src/components/`
- [ ] I can explain why JSX uses `className` and not `class`
- [ ] The page looks like a simple, tidy dashboard

📖 [Your First Component](https://react.dev/learn/your-first-component), [Writing Markup with JSX](https://react.dev/learn/writing-markup-with-jsx), [JavaScript in JSX](https://react.dev/learn/javascript-in-jsx-with-curly-braces)

---

### Phase 2: Props, lists and conditional rendering (≈ 3–4 days)

**Learn**
- Passing data with props; destructuring props; default values
- `children` prop
- Rendering arrays with `.map()` and why every item needs a `key`
- Conditional rendering: `&&`, ternary `? :`, early `return`

**Build**
- Move topics into an array in `src/data/topics.js` and render them with `.map()`
- `TopicCard` gets its data from props
- A `StatusBadge` component whose colour depends on the status
- A reusable `Card` wrapper that uses `children`
- Show "No topics yet" when the list is empty

**Done when**
- [ ] No topic data is hard-coded inside JSX anymore
- [ ] I know what happens if I use the array index as `key` and the list changes order
- [ ] `StatusBadge` shows three different looks

📖 [Passing Props](https://react.dev/learn/passing-props-to-a-component), [Conditional Rendering](https://react.dev/learn/conditional-rendering), [Rendering Lists](https://react.dev/learn/rendering-lists)

---

### Phase 3: State and events (≈ 1 week)

This is the most important phase. Take your time.

**Learn**
- Event handlers (`onClick`, `onChange`), passing functions as props
- `useState`; why you never change state directly
- Updating arrays and objects immutably (spread, `map`, `filter`)
- Updater functions: `setCount(c => c + 1)`
- Lifting state up to a shared parent
- Components must be pure; React re-renders when state changes

**Build**
- Topics live in `useState` inside `App`
- "Mark as done" / "Start learning" buttons change a topic's status
- A delete button on each card
- Filter tabs: *All / To learn / Learning / Done*
- A counter in the header: "3 of 8 done"

**Done when**
- [ ] Clicking buttons updates the UI without reloading the page
- [ ] I never use `push` or assign to state directly
- [ ] I can explain "lifting state up" with my own app as the example
- [ ] The filter and the counter use the same state (no duplicate data)

📖 [Responding to Events](https://react.dev/learn/responding-to-events), [State: A Component's Memory](https://react.dev/learn/state-a-components-memory), [Updating Arrays in State](https://react.dev/learn/updating-arrays-in-state), [Sharing State Between Components](https://react.dev/learn/sharing-state-between-components)

---

### Phase 4: Forms (≈ 4–5 days)

**Learn**
- Controlled inputs (`value` + `onChange`) for text, textarea, select, checkbox
- Handling `onSubmit` and `e.preventDefault()`
- Simple validation and showing error messages
- Choosing the state structure: avoid duplicate and derived state

**Build**
- "Add topic" form: title, description, status, difficulty
- Validation: title required, at least 3 characters
- Edit a topic (reuse the same form component)
- A search box that filters topics by title as you type

**Done when**
- [ ] I can add, edit and delete topics (full CRUD in memory)
- [ ] Errors show next to the field and clear when fixed
- [ ] Search + status filter work together
- [ ] The visible list is *calculated* from state, not stored separately

📖 [Reacting to Input with State](https://react.dev/learn/reacting-to-input-with-state), [Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure), [`<input>` reference](https://react.dev/reference/react-dom/components/input)

---

### Phase 5: Effects and saving data (≈ 4–5 days)

**Learn**
- What a side effect is; `useEffect` and its dependency array
- Cleanup functions (timers, event listeners)
- `localStorage`; lazy initial state `useState(() => ...)`
- When you **don't** need an effect (most of the time!)

**Build**
- Save topics to `localStorage` and load them on start (data survives refresh)
- Update the browser tab title: "LearnTrack (3 done)"
- A focus timer (25 min) on a topic page using `setInterval` with proper cleanup
- Notes per topic, also saved

**Done when**
- [ ] Refreshing the page keeps all my data
- [ ] The timer stops cleanly when I leave or reset it (no double-speed bug)
- [ ] I read "You Might Not Need an Effect" and removed any effect that only calculated data

📖 [Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects), [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect), [Lifecycle of Reactive Effects](https://react.dev/learn/lifecycle-of-reactive-effects)

**🎉 Beginner milestone:** a working, persistent CRUD app. Tag it `v1-beginner`.

---

## Level 2: Intermediate

### Phase 6: Styling and UI polish (≈ 3–4 days)

**Learn**
- CSS Modules vs a utility framework (pick **Tailwind CSS**; it's the most common today)
- Responsive layout (mobile first), dark mode
- Accessibility basics: labels, buttons vs divs, focus states, alt text

**Build**
- Restyle LearnTrack with Tailwind
- Responsive layout: one column on phones, grid on desktop
- A dark/light toggle (save the choice in `localStorage`)
- A reusable `Button` and `Modal` component (use the modal for "Delete topic?")

**Done when**
- [ ] The app looks good on a phone (test with DevTools device mode)
- [ ] Every form field has a `<label>`; I can use the whole app with the keyboard
- [ ] Theme survives refresh

📖 [Tailwind + Vite](https://tailwindcss.com/docs/installation/using-vite), [Accessibility (MDN)](https://developer.mozilla.org/en-US/docs/Learn/Accessibility)

---

### Phase 7: Routing (≈ 4–5 days)

**Learn**
- Client-side routing with **React Router** (start with *Declarative mode*, then try *Data mode* with `createBrowserRouter`)
- `Link`/`NavLink`, nested routes and layouts with `<Outlet />`
- URL params (`/topics/:id`), search params (`?status=done`), `useNavigate`
- 404 page, redirects

**Build**
- Pages: `/` Dashboard, `/topics` list, `/topics/:id` details (notes + resources), `/topics/new`, `/about`, `*` Not Found
- A shared layout with header + sidebar
- Move the status filter into the URL (`/topics?status=learning`) so it's shareable

**Done when**
- [ ] Back/forward buttons work as expected
- [ ] Refreshing `/topics/123` shows the right topic
- [ ] Unknown URLs show my 404 page

📖 [React Router docs](https://reactrouter.com/start/modes)

---

### Phase 8: Fetching data from APIs (≈ 1 week)

**Learn**
- `fetch` + `async/await` inside an effect; loading, error and empty states
- Race conditions and `AbortController`
- Running a fake backend with **json-server** (REST: GET, POST, PATCH, DELETE)
- Then: **TanStack Query** (`useQuery`, `useMutation`, caching, refetching, invalidation)

**Build**
- Move topics from `localStorage` to a `json-server` backend (`db.json`)
- **Explore** page: search GitHub repos (`https://api.github.com/search/repositories?q=react+hooks`) with a debounced search box
- Loading spinners, friendly error messages, a "Retry" button
- Rewrite the data layer with TanStack Query

**Done when**
- [ ] All CRUD actions go through the API and the UI stays in sync
- [ ] Typing fast in search doesn't show results out of order
- [ ] I can explain what TanStack Query gives me over plain `useEffect` + `fetch`

📖 [Fetching data (react.dev)](https://react.dev/learn/synchronizing-with-effects#fetching-data), [json-server](https://github.com/typicode/json-server), [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/overview)

---

### Phase 9: Context and useReducer (≈ 4–5 days)

**Learn**
- Prop drilling and why it hurts
- `createContext`, the provider, `useContext` (or `use(Context)` in React 19)
- `useReducer`: actions, reducers, why it helps with complex state
- Combining reducer + context

**Build**
- `ThemeContext` (replace the prop-drilled theme)
- `AuthContext` with a fake login (username only) and a protected `/dashboard`
- Rewrite notes/topic-detail state with `useReducer`
- A toast/notification system via context ("Topic saved ✓")

**Done when**
- [ ] No prop is passed through more than two levels just to reach a child
- [ ] My reducer is a pure function I could test without React
- [ ] Logged-out users get redirected to `/login`

📖 [Passing Data Deeply with Context](https://react.dev/learn/passing-data-deeply-with-context), [Extracting State Logic into a Reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer), [Scaling Up with Reducer and Context](https://react.dev/learn/scaling-up-with-reducer-and-context)

---

### Phase 10: Refs and custom hooks (≈ 4–5 days)

**Learn**
- `useRef` for DOM access (focus an input) and for values that shouldn't re-render
- Rules of Hooks
- Writing custom hooks to reuse logic

**Build** these hooks and use them in the app:
- `useLocalStorage(key, initial)`
- `useDebounce(value, delay)` (use it in Explore search)
- `useTimer()` (move the focus-timer logic out of the component)
- `useOnClickOutside(ref, handler)` (close the modal / dropdown)
- Auto-focus the title input when the Add Topic page opens

**Done when**
- [ ] Components got shorter; logic lives in `src/hooks/`
- [ ] I can explain the difference between state and a ref

📖 [Referencing Values with Refs](https://react.dev/learn/referencing-values-with-refs), [Manipulating the DOM with Refs](https://react.dev/learn/manipulating-the-dom-with-refs), [Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)

**🎉 Intermediate milestone:** multi-page app with an API, routing, context and custom hooks. Tag it `v2-intermediate`.

---

## Level 3: Advanced

### Phase 11: Performance (≈ 4–5 days)

**Learn**
- How rendering works: render vs commit, why children re-render
- The **React Profiler** in DevTools
- `memo`, `useMemo`, `useCallback`, and the **React Compiler** (your `01viteReact` starter already has it turned on; it does most memoization for you)
- Code splitting with `lazy` + `<Suspense>`
- Long lists: virtualization (e.g. TanStack Virtual)
- `useTransition` and `useDeferredValue` for keeping typing smooth

**Build**
- Seed 5,000 fake topics and measure with the Profiler
- Fix slow spots (virtualized list, deferred search)
- Lazy-load the Explore and Dashboard routes
- Turn on the React Compiler in `learntrack` and compare before/after

**Done when**
- [ ] I have a before/after Profiler screenshot in `docs/perf.md`
- [ ] Typing in search stays smooth with 5,000 topics
- [ ] I can explain when `memo` helps and when it is pointless

📖 [Render and Commit](https://react.dev/learn/render-and-commit), [React Compiler](https://react.dev/learn/react-compiler), [`lazy`](https://react.dev/reference/react/lazy), [`useTransition`](https://react.dev/reference/react/useTransition)

---

### Phase 12: Modern React 19 features (≈ 4–5 days)

**Learn**
- **Actions**: `<form action={fn}>`, `useActionState`, `useFormStatus`
- `useOptimistic` for instant UI updates
- `use()` with promises and Suspense
- Error boundaries (e.g. `react-error-boundary`)
- Portals (`createPortal`) for modals

**Build**
- Rewrite the Add Topic form with `useActionState` + `useFormStatus` (disabled "Saving…" button)
- Optimistic "Mark as done" that rolls back if the API fails
- An error boundary around each page with a friendly fallback
- Move the modal into a portal

**Done when**
- [ ] Turning off json-server shows a nice error, not a white screen
- [ ] Marking a topic done feels instant

📖 [React 19 blog post](https://react.dev/blog/2024/12/05/react-19), [`useActionState`](https://react.dev/reference/react/useActionState), [`useOptimistic`](https://react.dev/reference/react/useOptimistic)

---

### Phase 13: TypeScript (≈ 1 week)

**Learn**
- TS basics: types, interfaces, unions, generics, `type` vs `interface`
- Typing props, state, events, refs, context, reducers and custom hooks
- Typing API responses (and validating them with **Zod**)

**Build**
- Convert LearnTrack to TypeScript (rename to `.tsx` one file at a time)
- Types: `Topic`, `Note`, `Resource`, `TopicStatus = 'todo' | 'learning' | 'done'`
- Make `useLocalStorage<T>` generic
- Validate form input and API data with Zod

**Done when**
- [ ] `npx tsc --noEmit` passes with `strict: true`
- [ ] No `any` left in my code (search for it!)

📖 [React + TypeScript (react.dev)](https://react.dev/learn/typescript), [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html), [Zod](https://zod.dev)

---

### Phase 14: Testing (≈ 1 week)

**Learn**
- **Vitest** for unit tests
- **React Testing Library**: test what the user sees (`getByRole`, `userEvent`)
- Mocking APIs with **MSW** (Mock Service Worker)
- End-to-end tests with **Playwright**

**Build**
- Unit tests for the reducer and helper functions
- Component tests: add topic, validation errors, filter
- Tests for custom hooks (`renderHook`)
- One Playwright test: open app → add topic → mark done → see it on Dashboard

**Done when**
- [ ] `npm test` passes; at least 20 meaningful tests
- [ ] Tests don't break when I rename a CSS class (I query by role/text, not class)

📖 [Vitest](https://vitest.dev), [Testing Library](https://testing-library.com/docs/react-testing-library/intro), [MSW](https://mswjs.io), [Playwright](https://playwright.dev)

---

### Phase 15: State management libraries (≈ 4–5 days)

**Learn**
- Server state vs client state (TanStack Query already handles server state)
- **Zustand**: tiny, simple global store
- **Redux Toolkit**: slices, `configureStore`, Redux DevTools (still common in company codebases)
- When to use context vs a library

**Build**
- Move UI state (theme, sidebar, filters, timer) into a Zustand store
- On a separate branch, build the same with Redux Toolkit and compare
- Write a short `docs/state.md`: which one you'd pick and why

**Done when**
- [ ] I can explain server state vs client state
- [ ] I've used both Zustand and Redux Toolkit at least once

📖 [Zustand](https://zustand.docs.pmnd.rs), [Redux Toolkit](https://redux-toolkit.js.org)

**🎉 Advanced milestone:** typed, tested, fast. Tag it `v3-advanced`.

---

## Level 4: Expert

### Phase 16: Full-stack React with Next.js (≈ 2 weeks)

**Learn**
- **Next.js App Router**: file-based routing, layouts, `loading.tsx`, `error.tsx`
- **Server Components** vs **Client Components** (`'use client'`)
- **Server Actions** (`'use server'`) for mutations
- Rendering strategies: static, dynamic, streaming; caching and revalidation
- A real database (e.g. PostgreSQL via Neon/Supabase) with an ORM (Prisma or Drizzle)
- Authentication (e.g. Auth.js or Clerk)
- SEO: metadata, Open Graph images

**Build** `learntrack-next/`
- Re-create LearnTrack in Next.js with a real database
- Sign up / log in; each user sees only their own topics
- Add/edit topics with Server Actions + `useActionState`
- A public, shareable profile page `/u/[username]` that is server-rendered

**Done when**
- [ ] I can say which of my components run on the server and which in the browser, and why
- [ ] Data is in a real database, protected per user
- [ ] Lighthouse score above 90 for the public profile page

📖 [Next.js Learn course](https://nextjs.org/learn), [Next.js docs](https://nextjs.org/docs), [Server Components (react.dev)](https://react.dev/reference/rsc/server-components)

---

### Phase 17: Deployment and CI/CD (≈ 3–4 days)

**Learn**
- Production builds (`npm run build`), environment variables, secrets
- Hosting: **Vercel** (Next.js) or Netlify; Vite app on Vercel/Netlify/GitHub Pages
- **GitHub Actions**: run lint, type-check and tests on every pull request
- Error monitoring (e.g. Sentry) and basic analytics

**Build**
- Deploy both `learntrack` and `learntrack-next`
- A GitHub Actions workflow: `lint → tsc → test → build`
- Add the live links to `readme.md`

**Done when**
- [ ] Both apps have a public URL
- [ ] A pull request with a failing test shows a red ❌ on GitHub

📖 [Vercel + Next.js](https://vercel.com/docs/frameworks/nextjs), [GitHub Actions](https://docs.github.com/en/actions)

---

### Phase 18: Expert topics and capstone (ongoing)

Pick features that push you. Each one teaches a real-world skill.

**Patterns and architecture**
- [ ] Compound components (`<Tabs><Tabs.List/><Tabs.Panel/></Tabs>`)
- [ ] Headless components + render props; polymorphic `as` prop in TS
- [ ] Feature-based folder structure (`src/features/topics/...`)
- [ ] Build a tiny design system with Storybook

**Advanced features**
- [ ] Drag-and-drop to reorder topics (dnd-kit)
- [ ] Charts on the Dashboard (Recharts): topics done per week
- [ ] Real-time updates (WebSockets or Supabase Realtime)
- [ ] Offline support + install as PWA
- [ ] Internationalization (English + Hindi)
- [ ] Infinite scroll on Explore (`useInfiniteQuery`)

**Deep understanding**
- [ ] Read how reconciliation and keys work; explain the "Fiber" idea in your own words
- [ ] Build a mini React (`createElement`, `render`, `useState`) from scratch. [Build your own React](https://pomb.us/build-your-own-react/) is a great guide
- [ ] Read the React RFCs/blog for upcoming features
- [ ] Contribute a fix or docs PR to an open-source React library

**Capstone:** write a `CASE_STUDY.md` explaining your architecture, trade-offs, performance numbers and what you'd do differently. This is the thing to show in interviews.

---

## Progress tracker

| Phase | Topic | Level | Done |
|---|---|---|---|
| 0 | Setup + JavaScript | Beginner | [ ] |
| 1 | JSX & components | Beginner | [ ] |
| 2 | Props, lists, conditionals | Beginner | [ ] |
| 3 | State & events | Beginner | [ ] |
| 4 | Forms | Beginner | [ ] |
| 5 | Effects & localStorage | Beginner | [ ] |
| 6 | Styling & accessibility | Intermediate | [ ] |
| 7 | Routing | Intermediate | [ ] |
| 8 | Data fetching | Intermediate | [ ] |
| 9 | Context & useReducer | Intermediate | [ ] |
| 10 | Refs & custom hooks | Intermediate | [ ] |
| 11 | Performance | Advanced | [ ] |
| 12 | React 19 features | Advanced | [ ] |
| 13 | TypeScript | Advanced | [ ] |
| 14 | Testing | Advanced | [ ] |
| 15 | State libraries | Advanced | [ ] |
| 16 | Next.js full-stack | Expert | [ ] |
| 17 | Deployment & CI/CD | Expert | [ ] |
| 18 | Expert topics & capstone | Expert | [ ] |

**Rough total:** about 4–6 months at 1–2 hours a day. Go at your own pace; understanding beats speed.

## Tips that make the difference

1. **Type the code yourself.** Don't copy-paste from tutorials or AI. Read, close the tab, then write it.
2. **Break things on purpose.** Remove a `key`, mutate state directly, forget a dependency. See what happens.
3. **Commit small and often** with clear messages (`feat: add topic filter`).
4. **Explain it out loud.** If you can't explain a concept simply, re-read that docs page.
5. **Read error messages fully.** React's errors usually tell you exactly what's wrong.
