// =============================================================================
// [MODULE_NAME]: projects.json.ts
// [SYSTEM]: portfolio-web
// [DOMAIN]: Web / Structured Agent Data Endpoint
// [INTENT]: Emit static read-only /api/projects.json from public case studies
// [ARCHITECTURE]: Astro Static Endpoint / Strict TypeScript
// [VISIBILITY]: public
// =============================================================================

import type { APIRoute } from 'astro';
import { getPublicProjects } from '../../lib/content';

export const GET: APIRoute = async () => {
  const projects = await getPublicProjects();

  const payload = {
    schemaVersion: '1.0',
    count: projects.length,
    projects: projects.map((project) => ({
      slug: project.slug,
      route: `/projects/${project.slug}/`,
      order: project.data.order,
      visibility: project.data.visibility,
      title: project.data.title,
      statusBadge: project.data.statusBadge,
      sourceVisibility: project.data.sourceVisibility,
      context: project.data.context,
      summary: project.data.summary,
      metrics: project.data.metrics,
      stack: project.data.stack,
      highlights: project.data.highlights,
      ...(project.data.repoUrl ? { repoUrl: project.data.repoUrl } : {}),
      ...(project.data.demoUrl ? { demoUrl: project.data.demoUrl } : {}),
      ...(project.data.articleUrl
        ? { articleUrl: project.data.articleUrl }
        : {}),
      ...(project.data.artifactsNote
        ? { artifactsNote: project.data.artifactsNote }
        : {}),
    })),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
