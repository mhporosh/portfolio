import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// In development the Vite server forwards API and media requests to Django,
// so the browser sees one origin and no CORS setup is needed locally.
const backend = process.env.BACKEND_URL || "http://127.0.0.1:8000";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": backend,
      "/media": backend,
    },
  },
});
