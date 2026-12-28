// =============================================================================
// [MODULE_NAME]: config.ts
// [SYSTEM]: portfolio-web
// [DOMAIN]: Web / Content Schema & Fail-Closed Privacy Gate
// [INTENT]: Enforce strict Zod validation rejecting any non-public content entry
// [ARCHITECTURE]: Astro Content Collections / Strict TypeScript
// [VISIBILITY]: public
// =============================================================================

import { defineCollection, z } from 'astro:content';

/**
 * Fail-Closed visibility contract.
 * Any entry missing `visibility` or declaring `visibility: private` fails
 * Zod validation at build time and aborts compilation.
 */
const publicVisibilitySchema = z.literal('public');

const profileCollection = defineCollection({
  type: 'data',
  schema: z
    .object({
      visibility: publicVisibilitySchema,
      name: z.string().min(1),
      moniker: z.string().min(1),
      headline: z.string().min(1),
      subHeadline: z.string().min(1),
      valueProposition: z.string().min(1),
      positioningThesis: z.string().min(1),
      editorialStance: z.string().min(1),
      bio: z.string().min(1),
      education: z.string().min(1),
      languages: z.array(z.string().min(1)).min(1),
      email: z.string().email(),
      githubUrl: z.string().url().optional(),
      linkedinUrl: z.string().url().optional(),
      cvUrl: z.string().min(1).optional(),
      cvRequestNote: z.string().min(1),
      mcpPhaseNotice: z.string().min(1),
      barbellPillars: z
        .array(
          z
            .object({
              engine: z.string().min(1),
              title: z.string().min(1),
              focus: z.string().min(1),
            })
            .strict()
        )
        .min(2),
    })
    .strict(),
});

const projectsCollection = defineCollection({
  type: 'content',
  schema: z
    .object({
      visibility: publicVisibilitySchema,
      title: z.string().min(1),
      order: z.number().int().positive(),
      statusBadge: z.string().min(1),
      sourceVisibility: z.enum([
        'public_repo',
        'private_commercial',
        'private_enterprise',
      ]),
      context: z.string().min(1),
      summary: z.string().min(1),
      metrics: z.array(z.string().min(1)).min(1),
      stack: z.array(z.string().min(1)).min(1),
      highlights: z
        .array(
          z
            .object({
              name: z.string().min(1),
              summary: z.string().min(1),
            })
            .strict()
        )
        .default([]),
      repoUrl: z.string().url().optional(),
      demoUrl: z.string().url().optional(),
      articleUrl: z.string().url().optional(),
      artifactsNote: z.string().min(1).optional(),
    })
    .strict(),
});

const thesisCollection = defineCollection({
  type: 'content',
  schema: z
    .object({
      visibility: publicVisibilitySchema,
      title: z.string().min(1),
      order: z.number().int().positive(),
      category: z.enum(['flagship_build', 'engineering_principle']),
      statusBadge: z.string().min(1),
      summary: z.string().min(1),
      tags: z.array(z.string().min(1)).min(1),
      phaseHook: z.string().min(1).optional(),
    })
    .strict(),
});

export const collections = {
  profile: profileCollection,
  projects: projectsCollection,
  thesis: thesisCollection,
};
