// Plain Vite (no Vinxi) configuration for the Cloudflare Workers SPA build.
// Kept separate from any existing vite config so legacy scripts remain intact.
import { defineConfig } from "vite";
import solid from "vite-plugin-solid";

export default defineConfig({
  plugins: [solid()],
  server: {
    port: 3000,
  },
  build: {
    target: "esnext",
    outDir: "dist/client",
    emptyOutDir: true,
  },
});
