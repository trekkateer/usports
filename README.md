# USports

The official monorepo for the Fall 2026 CS262 Group A

**Team Members:** 
- Debra Anumnu
- Hope Eloy
- John Neumann
- Yun Kim
- Zuriel Olu-Silas
  
The team's working agreements are recorded in [TeamAContract.md](TeamAContract.md).

## Vision Statement
For college students who want to find people to play pickup sports with but don't have time for intramurals, USports is a mobile app that lets students safely host and join pickup games on campus in real time. Unlike paid scheduling apps or disorganized group chats where invites often go unanswered, USports makes it fast and reliable to fill a game.

## Architecture Overview

USports is organized as a TypeScript monorepo with three main layers:

- **Client (`client/`):** React Native + Expo app using file-based routing (`expo-router`). Main flows include sign-in (`@calvin.edu`), browsing/joining games, hosting new events, and managing your profile and push notifications.
- **Server (`server/`):** Node.js + Express 5 REST API organized into `routes/` → `services/` → `repositories/`. Handles auth, events, profiles, profile photo uploads, sports, and push tokens.
- **Database, Storage & Auth (`supabase/`):** Supabase PostgreSQL (schema migrations in `supabase/migrations/`), Supabase Storage for profile photos, and Supabase Auth.

For the full system walkthrough and file-by-file reference, see [docs/Architecture.md](docs/Architecture.md) and the [docs/README.md](docs/README.md) index.

## Repository Structure
<pre>
.
├── <a href="client/">client/</a>                            # Expo / React Native frontend
├── <a href="server/">server/</a>                            # Express 5 REST API backend
├── <a href="supabase/">supabase/</a>                          # DB config &amp; SQL migrations
├── <a href="docs/">docs/</a>                              # Documentation &amp; architecture guides
│   ├── <a href="docs/README.md">README.md</a>                      # Docs index
│   ├── <a href="docs/Architecture.md">Architecture.md</a>                # System architecture &amp; data flow
│   ├── <a href="docs/CodingStandard.md">CodingStandard.md</a>              # Coding conventions &amp; style guide
│   ├── <a href="docs/Product%20Overview.md">Product Overview.md</a>            # Product scope &amp; requirements
│   ├── <a href="docs/SoftwareDesign.md">SoftwareDesign.md</a>              # Software design details
│   ├── <a href="docs/database-design.md">database-design.md</a>             # Database schema &amp; ER notes
│   └── <a href="docs/USports%20Presentation.pdf">USports Presentation.pdf</a>       # Presentation slide snapshot
├── <a href=".github/workflows/ci.yml">.github/workflows/ci.yml</a>           # CI test pipeline (Node 20 &amp; 22)
├── <a href="TeamAContract.md">TeamAContract.md</a>                   # Team working agreement
└── <a href="package.json">package.json</a>                       # Root workspaces &amp; scripts
</pre>

## Running the App

### Prerequisites
- Install **Node.js** and **npm**
- Install **Expo Go** *(optional)*: Only needed if you want to scan the QR code on a physical phone (on the same Wi-Fi network). You do not need Expo Go to run on web (`w`), iOS Simulator (`i`), or Android Emulator (`a`).

### 1. Database Setup
*Note: Database setup is only for developers running the backend server locally. Regular Calvin students using the app simply sign in with their `@calvin.edu` email—no database setup required.*

Copy `server/.env.example` to `server/.env`, then follow the option that applies to you:

**Option A — CS262 Group A Team Members (Shared DB)**
1. Accept your email invitation to the **usports-db** project on Supabase.
2. In the Supabase Dashboard, navigate to **Project Settings** (`⚙️`) > **API Keys**.
3. Copy `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`, and paste into `server/.env`.

**Option B — External Contributors (Your Own Instance)**
1. Create a free project on [Supabase](https://supabase.com/).
2. Apply the SQL migrations inside [`supabase/migrations/`](supabase/migrations/) via the Supabase SQL Editor or CLI.
3. In your project's **Project Settings** > **API Keys**, copy your `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` into `server/.env`.

### 2. Starting the Server and Client

Because the client loads data from the server, run them in two separate terminals starting from the repository root.

#### Server (Terminal 1)
To start the server, go to the root directory and run:
```bash
npm run dev:server
```

To verify the server is running:

```bash
curl http://localhost:3000/api/health
```
Expected:
```console
{"status":"ok"}
```

#### Client (Terminal 2)
To start the client, go to the root directory and run 
```bash
npm start --prefix client
```
From there, scan the QR code with Expo Go on your phone (same Wi-Fi network) or press w / i / a to open on web, iOS simulator, or Android emulator.

## Tests & Checks
From the repository root:

```bash
npm test                  # Run both client and server test suites
npm run test:client       # Client tests (Jest / React Native Testing Library)
npm run test:server       # Server tests (Jest / Supertest)
npm run lint --prefix client   # Client ESLint checks
npm run build:server      # TypeScript compile check & build for server
```
If you want to mirror CI locally:
```bash
npm test --prefix client -- --ci --maxWorkers=2
npm test --prefix server -- --ci
```

GitHub Actions automatically runs `test-client` (Node 20) and `test-server` (Node 22) on every push and pull request to main and dev (see [`.github/workflows/ci.yml`](.github/workflows/ci.yml)).

## Presentation & Resources

- **Google Slides:** [USports Presentation Deck](https://docs.google.com/presentation/d/1hpVnnsxxzF9UNMhHyDDyCkEhad_VrJ7LoeF49vgDFug/edit?usp=sharing) 
- **PDF:** [docs/USports%20Presentation.pdf](docs/USports%20Presentation.pdf) 
