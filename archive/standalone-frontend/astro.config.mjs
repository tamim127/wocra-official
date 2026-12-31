// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

// Same value as src/config/site.ts so canonical URLs and the sitemap agree.
const { PUBLIC_SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');

/**
 * Local development configuration.
 *
 * Output is static so the project builds and previews without any adapter
 * or hosting account. When this frontend is moved into the Wix-generated
 * Headless project, keep that project's astro.config (adapter, Wix
 * integration, output mode) and merge in only:
 *   - the `react()` integration
 *   - the `sitemap()` integration (optional; Wix may provide its own)
 *   - the `site` value
 * See README.md → "Wix Headless integration".
 */
export default defineConfig({
  site: PUBLIC_SITE_URL || 'https://wocra.org',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    react(),
    // Pages marked noindex (draft privacy policy) stay out of the sitemap.
    sitemap({ filter: (page) => !page.includes('/privacy') }),
  ],
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
