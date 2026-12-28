// =============================================================================
// [MODULE_NAME]: content.ts
// [SYSTEM]: portfolio-web
// [DOMAIN]: Web / Typed Content Accessors & Agent-Surface Formatters
// [INTENT]: Provide Fail-Closed public content queries, JSON-LD, and llms.txt builders
// [ARCHITECTURE]: Astro Content Collections / Strict TypeScript
// [VISIBILITY]: public
// =============================================================================

import { getCollection, type CollectionEntry } from 'astro:content';

export type ProfileEntry = CollectionEntry<'profile'>;
export type ProjectEntry = CollectionEntry<'projects'>;
export type ThesisEntry = CollectionEntry<'thesis'>;

export interface JsonLdObject {
  readonly '@context': 'https://schema.org';
  readonly '@type': string;
  readonly [key: string]: unknown;
}

export async function getPublicProfile(): Promise<ProfileEntry['data']> {
  const entries = await getCollection(
    'profile',
    ({ data }) => data.visibility === 'public'
  );
  const owner = entries.find((entry) => entry.id === 'owner') ?? entries[0];
  if (!owner) {
    throw new Error(
      'Fail-Closed Content Error: No public profile entry found in src/content/profile/.'
    );
  }
  return owner.data;
}

export async function getPublicProjects(): Promise<readonly ProjectEntry[]> {
  const entries = await getCollection(
    'projects',
    ({ data }) => data.visibility === 'public'
  );
  return [...entries].sort((a, b) => a.data.order - b.data.order);
}

export async function getPublicThesis(): Promise<readonly ThesisEntry[]> {
  const entries = await getCollection(
    'thesis',
    ({ data }) => data.visibility === 'public'
  );
  return [...entries].sort((a, b) => a.data.order - b.data.order);
}

export function buildPersonJsonLd(
  profile: ProfileEntry['data'],
  projects: readonly ProjectEntry[]
): JsonLdObject {
  const sameAs: readonly string[] = [profile.githubUrl, profile.linkedinUrl];

  const knowledgeAreas = Array.from(
    new Set([
      'Context Engineering',
      'Local-First Architecture',
      'Agentic Software Governance',
      'Production Operations Systems',
      ...projects.flatMap((project) => project.data.stack),
    ])
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    alternateName: profile.moniker,
    jobTitle: 'Systems & Applied AI Engineer',
    description: profile.positioningThesis,
    email: `mailto:${profile.email}`,
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Universidad del Valle de México',
    },
    knowsLanguage: profile.languages,
    knowsAbout: knowledgeAreas,
    sameAs,
  };
}

export function buildProjectJsonLd(
  profile: ProfileEntry['data'],
  project: ProjectEntry
): JsonLdObject {
  const type =
    project.data.sourceVisibility === 'public_repo'
      ? 'SoftwareSourceCode'
      : 'SoftwareApplication';

  return {
    '@context': 'https://schema.org',
    '@type': type,
    name: project.data.title,
    description: project.data.summary,
    author: {
      '@type': 'Person',
      name: profile.name,
      alternateName: profile.moniker,
      sameAs: [profile.githubUrl, profile.linkedinUrl],
    },
    keywords: project.data.stack.join(', '),
    ...(project.data.repoUrl ? { codeRepository: project.data.repoUrl } : {}),
  };
}

export function formatLlmsSummary(
  profile: ProfileEntry['data'],
  projects: readonly ProjectEntry[],
  thesisItems: readonly ThesisEntry[]
): string {
  const lines: string[] = [
    `# ${profile.name} (${profile.moniker})`,
    '',
    `> ${profile.positioningThesis}`,
    '',
    '## Identity & Positioning',
    `- Role: ${profile.subHeadline}`,
    `- Summary: ${profile.valueProposition}`,
    `- Education: ${profile.education}`,
    `- Languages: ${profile.languages.join(', ')}`,
    `- Email: ${profile.email}`,
    `- GitHub: ${profile.githubUrl}`,
    `- LinkedIn: ${profile.linkedinUrl}`,
    `- Curriculum Vitae (PDF): [Download CV (PDF)](${profile.cvUrl})`,
    '',
    '## Human & Machine Surfaces',
    '- [Home](/): Hero, curated case studies, Barbell profile, and contact.',
    '- [Engineering Thesis & Active Lab](/thesis/): LatiCore context engine and Agent-Native engineering principles.',
    `- [Download CV (PDF)](${profile.cvUrl}): Direct static PDF resume.`,
    '- [Full Agent Dossier](/llms-full.txt): Complete plain-text compilation of all public case studies and thesis notes.',
    '- [Structured Profile JSON](/api/profile.json): Read-only machine-readable identity and Barbell profile.',
    '- [Structured Projects JSON](/api/projects.json): Read-only machine-readable case studies, verified metrics, and stacks.',
    '',
    '## Audited Systems & Case Studies',
    ...projects.map(
      (project) =>
        `- [${project.data.title}](/projects/${project.slug}/): (${project.data.statusBadge}) ${project.data.summary}${project.data.repoUrl ? ` [Repository](${project.data.repoUrl})` : ''}`
    ),
    '',
    '## Engineering Thesis & Active Lab',
    ...thesisItems.map(
      (item) =>
        `- [${item.data.title}](/thesis/#${item.slug}): (${item.data.statusBadge}) ${item.data.summary}`
    ),
    '',
    '## Upcoming Public MCP',
    '- Status: LatiCore Public MCP (Planned)',
    `- Specification: ${profile.mcpNotice}`,
    '',
    '## Privacy & Defensibility Policy',
    '- Fail-Closed Compilation: Every published artifact is validated against visibility === "public" at build time.',
    '- Excluded by Policy: Phone numbers, employer legal names/RFCs, proprietary source code, financial figures, and private repositories.',
    '',
  ];

  return lines.join('\n');
}

export function formatLlmsFull(
  profile: ProfileEntry['data'],
  projects: readonly ProjectEntry[],
  thesisItems: readonly ThesisEntry[]
): string {
  const sections: string[] = [
    `# ${profile.name} (${profile.moniker}) — Complete Public Technical Dossier`,
    '',
    `> ${profile.positioningThesis}`,
    '',
    '## 1. Profile & Barbell Model',
    `- Headline: ${profile.headline}`,
    `- Sub-Headline: ${profile.subHeadline}`,
    `- Value Proposition: ${profile.valueProposition}`,
    `- Bio: ${profile.bio}`,
    `- Education: ${profile.education}`,
    `- Languages: ${profile.languages.join(', ')}`,
    `- Email: ${profile.email}`,
    `- GitHub: ${profile.githubUrl}`,
    `- LinkedIn: ${profile.linkedinUrl}`,
    `- Download CV (PDF): ${profile.cvUrl}`,
    '',
    '### Barbell Engineering Pillars',
    ...profile.barbellPillars.map(
      (pillar) => `- **${pillar.engine} — ${pillar.title}:** ${pillar.focus}`
    ),
    '',
    '## 2. Audited Systems & Case Studies',
    '',
  ];

  for (const project of projects) {
    sections.push(
      `### ${project.data.order}. ${project.data.title}`,
      `- Route: /projects/${project.slug}/`,
      `- Status: ${project.data.statusBadge}`,
      `- Source Visibility: ${project.data.sourceVisibility}`,
      `- Context: ${project.data.context}`,
      `- Stack: ${project.data.stack.join(', ')}`,
      '- Verified Metrics:',
      ...project.data.metrics.map((metric) => `  - ${metric}`),
      ...(project.data.highlights.length > 0
        ? [
            '- System Breakdown:',
            ...project.data.highlights.map(
              (item) => `  - ${item.name}: ${item.summary}`
            ),
          ]
        : []),
      ...(project.data.repoUrl ? [`- Repository: ${project.data.repoUrl}`] : []),
      ...(project.data.demoUrl ? [`- Demo: ${project.data.demoUrl}`] : []),
      ...(project.data.articleUrl
        ? [`- Article: ${project.data.articleUrl}`]
        : []),
      '',
      project.body.trim(),
      ''
    );
  }

  sections.push('## 3. Engineering Thesis & Active Lab', '');

  for (const item of thesisItems) {
    sections.push(
      `### ${item.data.title}`,
      `- Anchor: /thesis/#${item.slug}`,
      `- Status: ${item.data.statusBadge}`,
      `- Tags: ${item.data.tags.join(', ')}`,
      ...(item.data.roadmapHook
        ? [`- Upcoming Public MCP: ${item.data.roadmapHook}`]
        : []),
      '',
      item.body.trim(),
      ''
    );
  }

  sections.push(
    '## 4. Machine Endpoints & Upcoming Public MCP',
    '- Discovery Manifest: /llms.txt',
    '- Complete Dossier: /llms-full.txt',
    '- Profile JSON: /api/profile.json',
    '- Projects JSON: /api/projects.json',
    `- Direct CV (PDF): ${profile.cvUrl}`,
    `- Upcoming Public MCP: ${profile.mcpNotice}`,
    ''
  );

  return sections.join('\n');
}
