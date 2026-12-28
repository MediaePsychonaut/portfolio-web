// =============================================================================
// [MODULE_NAME]: llms.txt.ts
// [SYSTEM]: portfolio-web
// [DOMAIN]: Web / Agent-Native Discovery Endpoint
// [INTENT]: Emit static /llms.txt deterministically from Fail-Closed collections
// [ARCHITECTURE]: Astro Static Endpoint / Strict TypeScript
// [VISIBILITY]: public
// =============================================================================

import type { APIRoute } from 'astro';
import {
  formatLlmsSummary,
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

  const body = formatLlmsSummary(profile, projects, thesisItems);

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
