import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { amaruDevControl } from "./scripts/dev-server-control.ts";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Local-only /__amaru/health and /__amaru/shutdown. Must stay before
    // cloudflare() so its middleware answers before the worker does.
    amaruDevControl(),
    cloudflare({ persistState: { path: ".wrangler/state" } }),
  ],
  environments: {
    client: {
      build: {
        // MapLibre alone is ~1 MB; it is isolated and loads on demand.
        chunkSizeWarningLimit: 1100,
        rolldownOptions: {
          output: {
            codeSplitting: {
              groups: [
                {
                  // Changes only on dependency updates, so returning visitors
                  // keep it cached across deployments.
                  name: "framework",
                  test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom|@tanstack)[\\/]/,
                },
              ],
            },
          },
        },
      },
    },
  },
  server: {
    host: "127.0.0.1",
    port: 5174,
    strictPort: true,
  },
});
