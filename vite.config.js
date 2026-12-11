import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// A project page (user.github.io/repo/) needs the repo name as base, otherwise
// every asset 404s. Relative base works for both a project page and a domain.
export default defineConfig({
  plugins: [react()],
  base: "./",
});
