// =============================================================================
// [MODULE_NAME]: profile.json.ts
// [SYSTEM]: portfolio-web
// [DOMAIN]: Web / Structured Agent Data Endpoint
// [INTENT]: Emit static read-only /api/profile.json from public collections
// [ARCHITECTURE]: Astro Static Endpoint / Strict TypeScript
// [VISIBILITY]: public
// =============================================================================

import type { APIRoute } from 'astro';
import { getPublicProfile, getPublicThesis } from '../../lib/content';

export const GET: APIRoute = async () => {
  const [profile, thesisItems] = await Promise.all([
    getPublicProfile(),
    getPublicThesis(),
  ]);

  const payload = {
    schemaVersion: '1.0',
    visibility: profile.visibility,
    identity: {
      name: profile.name,
      moniker: profile.moniker,
      headline: profile.headline,
      subHeadline: profile.subHeadline,
      valueProposition: profile.valueProposition,
      positioningThesis: profile.positioningThesis,
      bio: profile.bio,
      education: profile.education,
      languages: profile.languages,
    },
    contact: {
      email: profile.email,
      ...(profile.githubUrl ? { githubUrl: profile.githubUrl } : {}),
      ...(profile.linkedinUrl ? { linkedinUrl: profile.linkedinUrl } : {}),
      ...(profile.cvUrl ? { cvUrl: profile.cvUrl } : {}),
      cvRequestNote: profile.cvRequestNote,
    },
    barbellPillars: profile.barbellPillars,
    activeLabAndThesis: thesisItems.map((item) => ({
      slug: item.slug,
      title: item.data.title,
      category: item.data.category,
      statusBadge: item.data.statusBadge,
      summary: item.data.summary,
      tags: item.data.tags,
      ...(item.data.phaseHook ? { phaseHook: item.data.phaseHook } : {}),
    })),
    agentSurfaces: {
      llmsTxt: '/llms.txt',
      llmsFullTxt: '/llms-full.txt',
      projectsJson: '/api/projects.json',
      mcpPhaseNotice: profile.mcpPhaseNotice,
    },
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
