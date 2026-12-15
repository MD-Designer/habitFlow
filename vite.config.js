import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    apply: "serve",
  },
  plugins: [tailwindcss()],
  test: {
    environment: "jsdom", // شبیه‌سازی مرورگر
    setupFiles: "./src/setupTests.js",
    globals: true,
    css: true,
  },
});
