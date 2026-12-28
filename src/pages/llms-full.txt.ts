// =============================================================================
// [MODULE_NAME]: llms-full.txt.ts
// [SYSTEM]: portfolio-web
// [DOMAIN]: Web / Agent-Native Full Dossier Endpoint
// [INTENT]: Emit static /llms-full.txt directly from public Content Collections
// [ARCHITECTURE]: Astro Static Endpoint / Strict TypeScript
// [VISIBILITY]: public
// =============================================================================

import type { APIRoute } from 'astro';
import {
  formatLlmsFull,
  getPublicProfile,
  getPublicProjects,
  getPublicThesis,
} from '../lib/content';

export const GET: APIRoute = async () => {
  const [profile, projects, thesisItems] = await Promise.all([
    getPublicProfile(),
    getPublicProjects(),
    getPublicThesis(),
  ]);

  const body = formatLlmsFull(profile, projects, thesisItems);

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
