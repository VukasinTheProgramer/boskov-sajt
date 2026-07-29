// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  redirects: {
    "/proizvodi": "/products",
    // add old-URL → new-URL mappings here
  },

  vite: {
    plugins: [tailwindcss()],
  },
});