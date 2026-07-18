# Enterprise App

Enterprise-grade **monorepo** housing every client and service for the platform,
version-controlled in a single Git repository and orchestrated with
**pnpm workspaces + Turborepo**.

## Components

| Path             | Component        | Stack                          |
| ---------------- | ---------------- | ------------------------------ |
| `apps/api`       | Web API          | NestJS (Node, TypeScript)      |
| `apps/web`       | Web app          | Next.js / React                |
| `apps/desktop`   | Desktop app      | Electron + React (Vite)        |
| `apps/mobile`    | Mobile app       | React Native                   |
| `packages/*`     | Shared libraries | UI, core, types, api-client, … |
| `tooling/*`      | Shared dev config| tsconfig, eslint, prettier     |
| `infra/*`        | Ops              | Docker, IaC, CI scripts        |

## Prerequisites

- **Node.js** 20 LTS or 22 LTS
- **pnpm** ≥ 9 &nbsp;(`npm i -g pnpm`)
- **Docker Desktop** (for the local database)
- Mobile only: JDK 17, Android Studio + SDK, and Xcode + CocoaPods (macOS)

## Getting started

```bash
# 1. Install every workspace dependency
pnpm install

# 2. Copy env template and adjust as needed
cp .env.example .env

# 3. Start local infrastructure (Postgres)
docker compose -f infra/docker/docker-compose.yml up -d

# 4. Run a component (each in its own terminal)
pnpm --filter api start:dev       # http://localhost:4000/api
pnpm --filter web dev             # http://localhost:3000
pnpm --filter desktop dev         # Electron window
pnpm --filter mobile android      # macOS: pnpm --filter mobile ios
```

## Common tasks (run from repo root)

```bash
pnpm build       # build all packages/apps (Turborepo, cached)
pnpm lint        # lint everything
pnpm typecheck   # type-check everything
pnpm test        # run all tests
pnpm format      # Prettier across the repo
pnpm changeset   # record a versioned change to shared packages
```

## Conventions

- **Imports flow one way:** `apps → packages`, never the reverse and never app → app.
- **Branching:** trunk-based; short-lived `feature/*` branches, protected `main`.
- **Commits:** Conventional Commits (`feat:`, `fix:`); releases via Changesets.
- **Ownership:** see `.github/CODEOWNERS`.
- **Decisions:** recorded as ADRs in `docs/adr/`.

## Notes

The mobile app's native `android/` and `ios/` projects are **not** committed in this
scaffold. Generate them with the React Native CLI (`npx @react-native-community/cli init`)
and copy the native folders in, or adopt Expo — then `pnpm --filter mobile android` works.
