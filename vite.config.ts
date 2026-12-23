import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  appType: "mpa",
  plugins: [react()],
  build: {
    // Browsers with native light-dark(), so the theme colours are shipped untouched.
    cssTarget: ["chrome123", "firefox120", "safari17.5"],
    rollupOptions: {
      input: ["index.html", "privacy.html", "thanks.html", "404.html"],
    },
  },
});
