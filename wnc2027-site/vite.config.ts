import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" keeps the build portable: it works from a sub-path, GitHub Pages,
// Netlify, Vercel or by opening dist/index.html through any static host.
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    target: "es2022",
    sourcemap: false,
    // Two pages from one app: the main site at "/" and the e-mail invitation at "/invite".
    // The main site never links to /invite; only people with the link see the envelope.
    rollupOptions: {
      input: {
        main: "index.html",
        invite: "invite/index.html",
      },
    },
  },
});
