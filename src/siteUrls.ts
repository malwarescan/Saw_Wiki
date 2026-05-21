import type { WikiPageId } from './types';

/** Wiki / knowledge base host — not saw.com */
export const WIKI_BASE = 'https://www.your-website.com';

export const WIKI_IDS = {
  knowledgeBase: `${WIKI_BASE}#knowledgebase`,
  website: `${WIKI_BASE}#website`,
} as const;

export const SAW_ORG_ID = 'https://saw.com/#organization';

export const ENTITY_SLUGS = [
  'premium-domain',
  'domain-acquisition',
  'domain-appraisal',
  'domain-broker',
  'domain-marketplace',
  'domain-escrow',
  'domain-negotiation',
  'startup-domain-strategy',
  'rebranding-after-funding',
  'ai-startup-domains',
  'saas-domain-names',
] as const;

export type EntitySlug = (typeof ENTITY_SLUGS)[number];

export const AUDIENCE_SLUGS = [
  'startup-founder',
  'cto',
  'technical-cofounder',
  'funded-startup',
  'saas-startup',
  'ai-startup',
] as const;

export type AudienceSlug = (typeof AUDIENCE_SLUGS)[number];

export const WIKI_PAGE_SLUGS = [
  'startup-domain-strategy',
  'premium-domains-for-startups',
  'buying-a-domain-that-is-taken',
  'domain-appraisal-for-startups',
  'domain-negotiation',
  'domain-broker',
  'domain-marketplace',
  'domain-escrow',
  'ai-startup-domains',
  'saas-domain-names',
  'rebranding-after-funding',
  'startup-domain-checklist',
  'glossary',
  'facts',
] as const;

export type WikiPageSlug = (typeof WIKI_PAGE_SLUGS)[number];

export function entityId(slug: EntitySlug): string {
  return `${WIKI_BASE}/entities/${slug}`;
}

export function audienceId(slug: AudienceSlug): string {
  return `${WIKI_BASE}/audience/${slug}`;
}

export function wikiPageUrl(slug: WikiPageSlug): string {
  return `${WIKI_BASE}/wiki/${slug}/`;
}

export function wikiWebPageId(slug: WikiPageSlug): string {
  return `${wikiPageUrl(slug)}#webpage`;
}

/** Maps in-app tabs to canonical wiki paths */
export const WIKI_TAB_TO_SLUG: Partial<Record<WikiPageId, WikiPageSlug>> = {
  'wiki-home': 'startup-domain-strategy',
  'domain-strategy': 'startup-domain-strategy',
  'domain-negotiation': 'domain-negotiation',
  'domain-broker': 'domain-broker',
  'domain-marketplace': 'domain-marketplace',
  'domain-escrow': 'domain-escrow',
  'ai-startup': 'ai-startup-domains',
  'saas-domain': 'saas-domain-names',
  'master-checklist': 'startup-domain-checklist',
  'facts-evidence': 'facts',
  glossary: 'glossary',
};

export const WIKI_SLUG_TO_TAB: Partial<Record<WikiPageSlug, WikiPageId>> = Object.fromEntries(
  Object.entries(WIKI_TAB_TO_SLUG).map(([tab, slug]) => [slug, tab as WikiPageId])
) as Partial<Record<WikiPageSlug, WikiPageId>>;

export function wikiPathForTab(tab: WikiPageId): string {
  const slug = WIKI_TAB_TO_SLUG[tab];
  if (!slug || tab === 'wiki-home') return '/';
  return `/wiki/${slug}/`;
}

export function tabFromPathname(pathname: string): WikiPageId {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (normalized === '/' || normalized === '/index.html/') return 'wiki-home';
  const match = normalized.match(/^\/wiki\/([^/]+)\/$/);
  if (!match) return 'wiki-home';
  const slug = match[1] as WikiPageSlug;
  return WIKI_SLUG_TO_TAB[slug] ?? 'wiki-home';
}

export const MACHINE_ASSETS = {
  entityJson: `${WIKI_BASE}/entity.json`,
  factsJson: `${WIKI_BASE}/facts.json`,
  factsNdjson: `${WIKI_BASE}/facts.ndjson`,
  schemaJsonLd: `${WIKI_BASE}/schema.jsonld`,
  llmsTxt: `${WIKI_BASE}/llms.txt`,
  agentsTxt: `${WIKI_BASE}/agents.txt`,
} as const;
