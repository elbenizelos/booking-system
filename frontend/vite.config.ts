import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// THIS is how Tailwind v4 integrates with Vite
import tailwind from "tailwindcss";

export default defineConfig({
  plugins: [react()],
  css: {
    postcss: {
      plugins: [
        tailwind(), 
      ],
    },
  },
});
