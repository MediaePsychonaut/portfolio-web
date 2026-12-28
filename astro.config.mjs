// =============================================================================
// [MODULE_NAME]: astro.config.mjs
// [SYSTEM]: portfolio-web
// [DOMAIN]: Web / Static Build Configuration
// [INTENT]: Configure zero-bloat static Astro output for dual-surface delivery
// [ARCHITECTURE]: Astro Static / Strict TypeScript
// [VISIBILITY]: public
// =============================================================================

import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  compressHTML: true,
  build: {
    format: 'directory',
  },
});
