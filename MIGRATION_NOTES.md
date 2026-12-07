# typwrite — Vercel → Cloudflare Workers migration notes

## Initial state (baseline, branch `main`)

- Repo: Rahuletto/typwrite, default `main`.
- Stack: SolidStart 1.x + Vinxi 0.3.11 + `solid-start-vercel` 0.3.11 (NOT Next.js).
- `package.json` scripts: `dev: vinxi dev`, `build: vinxi build`, `start: vinxi start`.
- `app.config.ts`: `defineConfig({ server: { preset: "vercel" } })`.
- No server routes: exhaustive grep found no `api/`, `server/`, `route.ts`, `/api/*`, `fetch(`, `use server`, `server$`, `createAsync`, `query(`, or `process.env` in `src`/`utils`. Pure client SPA typing test.
- Cloudflare account: marban (OAuth already present).

## Additive Workers path

- New client entry: `src/workers-entry.tsx` (explicit `Router`/`Route` from `@solidjs/router` 0.13.3, `path="*404"` catch-all, mounts `#root`, imports `./app.css`).
- Vite builds SPA to `dist/client`; Nitro (`cloudflare_module` preset, compatibilityDate 2026-12-07) builds Worker shell with asset serving only (srcDir `server`, no server routes).
- `wrangler.jsonc`: name `typwrite`, assets binding `ASSETS`, `not_found_handling: single-page-application`.
- Legacy Vercel/vinxi files untouched.

## Verification

- Baseline `bun run build` (vinxi + vercel preset): PASS, writes `.vercel/output/static`.
- `bun run typecheck:workers`: PASS.
- `bun run build:workers`: PASS.
- `wrangler deploy --dry-run`: PASS (7 assets, env.ASSETS).
- Deployed: https://typwrite.marban.workers.dev, version ID fb79eab2-8ed3-44f8-9acc-67cafe43f388.
- GET / → 200; deep route → 200 (SPA fallback, browser navigation / Sec-Fetch-Mode: navigate).

## Pull request

- Branch: `feat/cloudflare-workers`, base `main`, open, not merged.
- Independent review required.
