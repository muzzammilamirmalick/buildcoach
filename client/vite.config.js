import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Send /api calls to the .NET backend, so the browser sees one address and the session cookie works.
    proxy: {
      "/api": "http://localhost:5080",
    },
  },
});
