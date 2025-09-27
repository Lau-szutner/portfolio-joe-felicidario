// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  base: "/", // change if deploying under a subpath (e.g., GitHub Pages)
  plugins: [react()],
  build: {
    outDir: "dist", // optional; default is "dist"
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("three")) return "vendor-three";
          if (id.includes("matter-js")) return "vendor-matter";
          if (id.includes("cannon-es")) return "vendor-physics";
          if (id.includes("postprocessing")) return "vendor-postfx";
          return "vendor"; // everything else
        },
      },
    },
  },
  server: {
    port: 3000, // dev only; keep if you like
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
