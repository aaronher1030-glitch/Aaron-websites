import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // `npm run dev:api` serves the Cloudflare Functions on 8788.
    proxy: {
      "/api": {
        target: "http://localhost:8788",
        changeOrigin: true,
      },
    },
  },
  build: {
    target: "es2022",
    // The question bank ships with the app so drills work offline once loaded.
    chunkSizeWarningLimit: 700,
  },
});
