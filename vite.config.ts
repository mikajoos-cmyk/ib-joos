import react from "@vitejs/plugin-react";
import tailwind from "tailwindcss";
import { defineConfig } from "vite";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  publicDir: "./static",
  base: "/",
  server: {
    port: 5174,
    https: false,
    strictPort: true,
    // Die Serverfunktionen aus /api laufen nur bei Vercel.
    proxy: { "/api": { target: "https://www.ib-joos-gmbh.de", changeOrigin: true } },
  },
  css: {
    postcss: {
      plugins: [tailwind()],
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
