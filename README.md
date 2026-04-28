# supabase-template

Full-stack monorepo template — React 19, tRPC, Drizzle, Better Auth, Supabase Edge Functions, Expo.

## Quick start

```bash
pnpm install
cp supabase/.env.example supabase/.env   # fill in values from `supabase start`
supabase start
pnpm db:generate
supabase db reset
pnpm dev
```

## Apps

- `apps/web` — React 19 + Vite + React Router 7
- `apps/mobile` — Expo + Expo Router (`pnpm mobile`)
- `apps/docs` — Astro + Starlight docs site

## Packages

- `packages/api` — tRPC routers
- `packages/auth` — Better Auth server + clients
- `packages/db` — Drizzle ORM schema + migrations + seed
- `packages/env` — @t3-oss/env-core validated env
- `packages/email` — Resend email templates

## Deploy

See [docs/guides/deploying](apps/docs/src/content/docs/guides/deploying.md).

