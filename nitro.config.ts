// Nitro builds only the backend Worker for Cloudflare Workers.
// The frontend is a plain Vite SPA built into dist/client by vite.workers.config.ts.
// typwrite has no server routes, so Nitro produces the Worker shell + asset serving only.
import { defineNitroConfig } from "nitropack/config";

export default defineNitroConfig({
  preset: "cloudflare_module",
  // Required so preset resolution selects the modern cloudflare-module preset
  // (needs >= 2024-09-19) instead of its cloudflare-module-legacy alias.
  compatibilityDate: "2026-12-07",
  // Nitro scans api/** and routes/** relative to srcDir. The legacy SolidStart
  // src/routes/** tree is deliberately outside this directory.
  srcDir: "server",
  publicAssets: [{ dir: "../dist/client", baseURL: "/" }],
  rollupConfig: {
    external: ["node:async_hooks"],
  },
});
