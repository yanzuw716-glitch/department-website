# AI Agent Instructions for Department Webpage Project

## Architecture Overview

This repo contains a **Vue 3 single‑page application** used by the VCTC | EKAI department
for Cockpit & Center Console documentation.  There is no backend or database yet;
`backend/` and `database/` directories are empty placeholders.

- **Frontend**: `frontend/` (Vue 3 + Vue Router 4, created via `vue-cli`)
- **Backend**: not implemented; any API logic should go under `backend/`
- **Data**: currently all state lives in component `data`; plan to replace with
  API calls when backend exists

Large visuals are built using the Element Plus UI library, but the dependency is
not committed – installation is required before running the admin pages.

## Setup & Developer Workflow

1. `cd frontend && npm install` (Node 16+ assumed)
2. `npm run serve` – launches a hot‑reload dev server on localhost:8080
3. `npm run build` – produces production assets in `frontend/dist`
4. `npm run lint` – runs ESLint using the built‑in Vue CLI config

Keep an eye on `frontend/package.json` for additional scripts or dependency
changes; the repo uses the Options API and basic Babel/ESLint configs generated
by `vue-cli`.

## Key Views & Components

- **`Home.vue`** – public landing page with a hard‑coded “Admin Login” button
  that toggles the `Login` component.
- **`Login.vue`** – overlay form; checks `username === 'admin' && password ===
  '123456'`; on success writes `sessionStorage.token='admin'` and routes to
  `/admin`.
- **`Admin.vue`** – dashboard skeleton with header, left/right sidebars and a
  `<router-view>` in the center. All styling is local to the `<style>` block.
- **`NewsManage.vue`** – simple CRUD UI; news items are stored in a local array
  and rendered with `v-for`.  No persistence; calls to `this.newsList.push()` and
  `splice()`.

`src/components/` currently only contains `HelloWorld.vue` (default from CLI).
Views live under `src/views/` and are treated as page components.

## Routing & Navigation

`src/router/index.js` builds the route table. Notes:

```js
  { path: '/', component: Home },
  { path: '/login', component: Login },
  { path: '/admin', component: Admin },
  { path: '/admin', component: Admin, children:[{ path:'news', component:NewsManage }] }
```

- There is a duplicated `/admin` entry; nested children render inside Admin's
  `<router-view>`.
- A global `beforeEach` guard only checks `to.path === '/admin'` and redirects
  to `/login` if no token.  **It does not protect `/admin/news` or future
  sub‑paths.** Agents adding new admin routes should update the guard or use
  `meta.requiresAuth` conventions.

Navigation is performed with `$router.push()` from buttons in `Admin.vue`.

## Authentication & State

All auth is client‑side.  The only “token” is a string saved in `sessionStorage`.
Logging out is not implemented; to reset, clear storage in dev tools.  Agents
should assume later work will replace this with an API call and Vuex/Pinia store.

## UI Library & Styling

- Element Plus components (e.g. `<el-input>`, `<el-icon>` with `<User />`) are
  used in `Admin.vue`.  Install via `npm install element-plus` and import them
  globally or locally.
- Styles are written per‑component using scoped `<style>` blocks; there is no
  global CSS file.

## Conventions & Patterns

- **Options API** is used exclusively (`data()`, `methods`, `components`,
  etc.).  Do not introduce Composition API unless agreed.
- Views vs components: pages live in `src/views/`; shared widgets should go
  under `src/components/`.
- Inline in‑template markup; minimal use of external CSS or SASS.
- Router guard is the primary access control pattern; future features should
  follow its structure.

## Gaps and Future Work

- Add a proper backend and move hardcoded logic into HTTP requests.
- Protect nested admin routes and provide a logout mechanism.
- Persist news data in a database and migrate from in‑memory arrays.
- Add unit/e2e tests (none exist currently).

> 🛠 Agents should update this document as the project evolves. If any
> workflow, dependency, or directory structure changes, extend the instructions
> accordingly so the next AI agent can be productive immediately.

---

*Last updated: 2026‑03‑09*</content>
<parameter name="filePath">c:\Users\Lenovo\Desktop\Department webpage\.github\copilot-instructions.md