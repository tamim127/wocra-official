import cacheWix from "@wix/astro-wix-hosting-adapter/cache";
import tailwindcss from "@tailwindcss/vite";
// @ts-check
import { defineConfig } from 'astro/config';
import wix from "@wix/astro";
import wixPages from "@wix/astro-pages";

import react from "@astrojs/react";
import wixHostingAdapter from "@wix/astro-wix-hosting-adapter";
import { astroRedirects } from "./src/config/redirects.mjs";

// https://astro.build/config
export default defineConfig({
  cache: { provider: cacheWix() },
  routeRules: {
    "/": {"maxAge":15},
    "/blog": {"maxAge":30},
    "/blog/[...slug]": {"maxAge":30},
    "/blog/tag/[slug]": {"maxAge":30},
    "/blog/category/[slug]": {"maxAge":30},
  },
  vite: { plugins: [tailwindcss()] },
  integrations: [wix(), wixPages(), react()],
  security: { checkOrigin: false },
  adapter: wixHostingAdapter(),

  image: {
    domains: ["static.wixstatic.com"],
  },

  output: "server",
  // Legacy wocretailalliance.org paths → new routes (src/config/redirects.mjs).
  redirects: astroRedirects,
});