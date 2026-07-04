import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// IMPORTANT: when deploying to GitHub Pages at
// https://<username>.github.io/<repo-name>/
// set base to '/<repo-name>/'. Leave as '/' for local dev,
// Netlify, Vercel, Railway, Render, or a custom domain.
export default defineConfig({
  plugins: [react()],
  base: "/shweta-skitchen/",
});
