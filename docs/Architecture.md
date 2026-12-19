# USports Architecture

USports is a TypeScript monorepo (`client`, `server`, `docs`, `supabase`) built for campus pickup sports with `@calvin.edu` authentication.

## Table of Contents
- [System Layers](#system-layers)
- [End-to-End Data Flow](#end-to-end-data-flow)
- [API Surface](#api-surface)
- [Client Code Walkthrough](#client-code-walkthrough)
- [Server Code Walkthrough](#server-code-walkthrough)
- [Database, Storage & Auth](#database-storage--auth)
- [Repository Structure](#repository-structure)
- [Code & File Reference](#code--file-reference)
  
## System Layers
- **Client (`client/`):** React Native + Expo app using `expo-router` file-based routing.
- **Server (`server/`):** Node.js + Express 5 REST API organized into `routes/` → `services/` → `repositories/`.
- **Database, Storage & Auth (`supabase/`):** Supabase PostgreSQL, Supabase Storage, and Supabase Auth.
- **Push Notifications:** `expo-notifications` on the client paired with `/api/push-tokens` on the server.

## End-to-End Data Flow
1. A student signs in via the client (`@calvin.edu`) and receives a bearer token.
2. Client modules in `client/src/api/` send requests with `Authorization: Bearer <token>`.
3. Express routes validate input and delegate to `services/` and `repositories/`, which talk to Supabase using `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
4. Profile photo uploads go through `PUT /api/profile/photo` into Supabase Storage.

## API Surface
- `GET /api/health` — Health check (`{"status":"ok"}`)
- `/api/auth` — Authentication routes
- `/api/events` — Pickup game listing, creation, and participation
- `/api/profile` — User profile and photo upload (`PUT /api/profile/photo`)
- `/api/push-tokens` — Push notification token registration
- `GET /api/sports` — Supported sports catalog

## Client Code Walkthrough
Start with `client/src/app/_layout.tsx` (root navigation/auth gating) and `client/src/api/` (how screens talk to the backend).

- `client/src/app/` — File-based screens: `sign-in.tsx`, `index.tsx`, `host.tsx`, `event/`, and `(tabs)/` (`index.tsx`, `add.tsx`, `profile.tsx`).
- `client/src/api/` — Typed REST wrappers (`auth.ts`, `events.ts`, `profile.ts`, `pushTokens.ts`, `sports.ts`, `session.ts`, `errors.ts`).
- `client/src/components/` — Reusable UI elements for cards, forms, and layouts.
- `client/src/context/` — Shared React context state across screens.
- `client/src/notifications/` — Local/push notification registration and handling via `expo-notifications`.
- `client/src/styles/` & `client/src/utils/` — Shared styling tokens and formatting/validation helpers.
- `client/e2e/` — End-to-end test flows.

## Server Code Walkthrough
Start with `server/src/index.ts` and `server/src/app.ts` (middleware order, CORS, and mounted routers).

- `server/src/routes/` — HTTP endpoints (`authRoutes.ts`, `eventRoutes.ts`, `profileRoutes.ts`, `pushTokenRoutes.ts`).
- `server/src/services/` — Domain rules, validation, and orchestration between routes and data access.
- `server/src/repositories/` — Database/storage queries isolated from HTTP concerns.
- `server/src/middleware/` — Auth verification and centralized error handling.
- `server/src/auth/`, `server/src/db/`, `server/src/data/`, `server/src/types/` — Auth helpers, Supabase client setup, store/data utilities, and shared TypeScript types.
- `server/tests/` — Jest + Supertest unit and integration tests.

## Database, Storage & Auth
- `supabase/migrations/` — Versioned PostgreSQL schema migrations.
- `supabase/config.toml` — Local Supabase CLI configuration.
- For tables, enums, and ERD details, see [database-design.md](database-design.md).

## Repository Structure
<pre>
.
├── <a href="../client/">client/</a>
│   ├── <a href="../client/src/app/">src/app/</a>               # Expo Router screens &amp; (tabs)
│   ├── <a href="../client/src/api/">src/api/</a>               # Typed REST client &amp; tests
│   ├── <a href="../client/src/components/">src/components/</a>        # Reusable UI components
│   ├── <a href="../client/src/context/">src/context/</a>           # App context state
│   ├── <a href="../client/src/notifications/">src/notifications/</a>     # Notification helpers
│   ├── <a href="../client/e2e/">e2e/</a>                   # End-to-end tests
│   └── <a href="../client/package.json">package.json</a>           # Client scripts &amp; deps
├── <a href="../server/">server/</a>
│   ├── <a href="../server/src/routes/">src/routes/</a>            # auth, event, profile, pushToken routes
│   ├── <a href="../server/src/services/">src/services/</a>          # Domain &amp; business logic
│   ├── <a href="../server/src/repositories/">src/repositories/</a>      # Supabase queries
│   ├── <a href="../server/src/middleware/">src/middleware/</a>        # Auth &amp; error handlers
│   ├── <a href="../server/src/db/">src/db/</a>                # Supabase client setup
│   ├── <a href="../server/tests/">tests/</a>                 # Jest + Supertest suites
│   └── <a href="../server/.env.example">.env.example</a>           # Required env vars
├── <a href="../supabase/migrations/">supabase/migrations/</a>   # SQL schema migrations
└── <a href="../docs/">docs/</a>
    ├── <a href="README.md">README.md</a>              # Documentation index
    ├── <a href="architecture.md">architecture.md</a>        # This guide
    ├── <a href="CodingStandard.md">CodingStandard.md</a>      # Conventions &amp; PR rules
    ├── <a href="Product%20Overview.md">Product Overview.md</a>    # Vision &amp; FR-1..FR-44
    ├── <a href="SoftwareDesign.md">SoftwareDesign.md</a>      # SRS/SDD &amp; Section 1.5 glossary
    ├── <a href="database-design.md">database-design.md</a>     # Schema &amp; ERD
    └── <a href="usability/">usability/</a>             # Test script &amp; report
</pre>

## Code & File Reference

### Client API (`client/src/api/`)
- `session.ts` — Reads, stores, and clears the active session/bearer token. *Note:* Keep token handling here so screens don't touch storage directly.
- `errors.ts` — Normalizes HTTP and network failures into user-facing error shapes.
- `auth.ts` — Calls backend auth endpoints. *Note:* Enforces/expects `@calvin.edu` student sign-in flows.
- `events.ts` — Lists, creates, and joins/leaves pickup games.
- `profile.ts` — Fetches/updates user profiles and uploads photos via `PUT /api/profile/photo`.
- `pushTokens.ts` — Registers and refreshes Expo push tokens with the backend.
- `sports.ts` — Loads supported sports metadata for filtering and hosting.

### Client Screens & App Shell (`client/src/app/`)
- `_layout.tsx` — Root `expo-router` layout, auth/session gating, and global providers.
- `index.tsx` — Entry redirect based on whether a session exists.
- `sign-in.tsx` — Student sign-in screen (`@calvin.edu`).
- `host.tsx` — Dedicated screen/flow for creating a new pickup game.
- `event/` — Game detail route(s) for rosters, RSVPs, and host actions.
- `(tabs)/_layout.tsx` — Bottom tab bar wiring.
- `(tabs)/index.tsx` — Main pickup-game discovery feed.
- `(tabs)/add.tsx` — Quick-create tab entry.
- `(tabs)/profile.tsx` — Profile view, preferences, and photo upload trigger.

### Client Support Modules (`client/src/`)
- `components/` — Reusable UI cards, inputs, modals, and pickers.
- `context/` — Shared React context state across routes.
- `notifications/` — `expo-notifications` permission prompts, token retrieval, and listeners. *Note:* Tokens are sent to `/api/push-tokens` rather than stored only on-device.
- `styles/` & `utils/` — Shared theme tokens and formatting/validation helpers.
- `e2e/` — End-to-end test scenarios.

### Server Entry, Routes & Layers (`server/src/`)
- `index.ts` — Process entry point and port binding.
- `app.ts` — Express 5 app setup (CORS, JSON parsing, middleware order, `/api/*` mounts). *Note:* Keep `GET /api/health` lightweight for uptime checks.
- `routes/authRoutes.ts` — Auth request validation and response mapping.
- `routes/eventRoutes.ts` — Event CRUD and participation endpoints. *Note:* Delegate capacity/host checks to `services/`.
- `routes/profileRoutes.ts` — Profile updates and `PUT /api/profile/photo` upload handling.
- `routes/pushTokenRoutes.ts` — Push token registration endpoints.
- `middleware/` — Bearer-token auth verification and centralized error responses. *Note:* Never leak raw DB/service stack traces to clients.
- `services/` — Business logic, permissions, and orchestration independent of Express.
- `repositories/` — Supabase query and storage wrappers. *Note:* Uses `SUPABASE_SERVICE_ROLE_KEY` server-side—never expose it to `client/`.
- `auth/`, `db/`, `data/`, `types/` — Auth helpers, Supabase client initialization, data utilities, and shared TypeScript contracts.
- `tests/` — Jest + Supertest unit and integration tests.

### Database & Docs (`supabase/` & `docs/`)
- `supabase/migrations/` — Ordered PostgreSQL schema migrations. *Note:* Keep new DB changes in migrations so external forks can reproduce the schema.
- `supabase/config.toml` — Local Supabase CLI settings.
- `docs/SoftwareDesign.md` — SRS/SDD and **Section 1.5** glossary (no separate `glossary.md` needed).
- `docs/database-design.md` — ERD, enums, and relational tables.
- `docs/CodingStandard.md` — TypeScript, Expo, Express, Jest, and PR conventions.
- `docs/usability/` — Test script and findings report.
