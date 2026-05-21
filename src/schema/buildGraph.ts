import {
  WIKI_BASE,
  WIKI_IDS,
  SAW_ORG_ID,
  audienceId,
  wikiPageUrl,
  wikiWebPageId,
  type AudienceSlug,
  type WikiPageSlug,
} from '../siteUrls';
import { SAW_LINKS } from '../sawLinks';
import { ENTITY_CATALOG, entityJsonLdNodes } from './entityCatalog';
import { evidenceFacts } from '../wikiData';

const WIKI_SITE_NAME = 'The Founder Domain Playbook';

const AUDIENCE_CATALOG: Array<{ slug: AudienceSlug; name: string; description: string }> = [
  { slug: 'startup-founder', name: 'Startup Founder', description: 'Founders choosing and acquiring a flagship domain for a new venture.' },
  { slug: 'cto', name: 'CTO', description: 'Technical leaders evaluating DNS, redirects, and acquisition risk.' },
  { slug: 'technical-cofounder', name: 'Technical Cofounder', description: 'Cofounders responsible for infrastructure and brand URL decisions.' },
  { slug: 'funded-startup', name: 'Funded Startup', description: 'Post-raise teams upgrading domains without tipping off sellers.' },
  { slug: 'saas-startup', name: 'SaaS Startup', description: 'B2B SaaS companies optimizing trust, email, and naming conventions.' },
  { slug: 'ai-startup', name: 'AI Startup', description: 'AI-native companies balancing .ai launches with long-term .com strategy.' },
];

const WIKI_PAGE_META: Array<{ slug: WikiPageSlug; name: string; description: string }> = [
  { slug: 'startup-domain-strategy', name: 'Startup Domain Strategy', description: 'How founders choose extensions, timing, and upgrade paths.' },
  { slug: 'premium-domains-for-startups', name: 'Premium Domains for Startups', description: 'What makes a domain premium and when startups should pay up.' },
  { slug: 'buying-a-domain-that-is-taken', name: 'Buying a Domain That Is Taken', description: 'Outbound acquisition playbooks for owned and listed names.' },
  { slug: 'domain-appraisal-for-startups', name: 'Domain Appraisal for Startups', description: 'Valuation frameworks before opening negotiation.' },
  { slug: 'domain-negotiation', name: 'Domain Negotiation', description: 'Anchors, anonymity, and walk-away discipline.' },
  { slug: 'domain-broker', name: 'Domain Broker', description: 'When and how to use brokerage for premium acquisitions.' },
  { slug: 'domain-marketplace', name: 'Domain Marketplace', description: 'Marketplace mechanics, listings, and distribution networks.' },
  { slug: 'domain-escrow', name: 'Domain Escrow', description: 'Escrow milestones that protect buyers and sellers.' },
  { slug: 'ai-startup-domains', name: 'AI Startup Domains', description: '.ai positioning, risk, and upgrade planning.' },
  { slug: 'saas-domain-names', name: 'SaaS Domain Names', description: 'SaaS naming patterns that preserve credibility.' },
  { slug: 'rebranding-after-funding', name: 'Rebranding After Funding', description: 'Post-raise domain upgrades and redirect strategy.' },
  { slug: 'startup-domain-checklist', name: 'Startup Domain Checklist', description: 'Operational checklist across strategy, negotiation, and transfer.' },
  { slug: 'glossary', name: 'Glossary', description: 'Founder-focused definitions for domain transactions.' },
  { slug: 'facts', name: 'Facts & Evidence', description: 'Research-backed metrics with commercial pathways.' },
];

export function buildSchemaGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': SAW_ORG_ID,
        name: 'Saw.com',
        url: SAW_LINKS.home,
      },
      {
        '@type': 'WebSite',
        '@id': WIKI_IDS.website,
        name: WIKI_SITE_NAME,
        url: WIKI_BASE,
        publisher: { '@id': SAW_ORG_ID },
      },
      {
        '@type': 'DefinedTermSet',
        '@id': WIKI_IDS.knowledgeBase,
        name: WIKI_SITE_NAME,
        url: WIKI_BASE,
        description:
          'A practical domain acquisition knowledge base for founders and CTOs choosing, valuing, negotiating, and acquiring premium domains.',
        publisher: { '@id': SAW_ORG_ID },
        hasDefinedTerm: ENTITY_CATALOG.map((e) => ({ '@id': `${WIKI_BASE}/entities/${e.slug}` })),
      },
      ...entityJsonLdNodes(),
      ...AUDIENCE_CATALOG.map((a) => ({
        '@type': 'Audience',
        '@id': audienceId(a.slug),
        name: a.name,
        description: a.description,
        isPartOf: { '@id': WIKI_IDS.knowledgeBase },
      })),
      ...WIKI_PAGE_META.map((p) => ({
        '@type': 'WebPage',
        '@id': wikiWebPageId(p.slug),
        name: p.name,
        description: p.description,
        url: wikiPageUrl(p.slug),
        isPartOf: { '@id': WIKI_IDS.website },
        about: { '@id': WIKI_IDS.knowledgeBase },
        publisher: { '@id': SAW_ORG_ID },
      })),
    ],
  };
}

export function buildEntityJson() {
  return {
    '@context': 'https://schema.org',
    knowledgeBase: WIKI_IDS.knowledgeBase,
    website: WIKI_IDS.website,
    organization: SAW_ORG_ID,
    entities: ENTITY_CATALOG.map((e) => ({
      '@id': `${WIKI_BASE}/entities/${e.slug}`,
      name: e.name,
      description: e.description,
      wikiPage: wikiPageUrl(e.wikiSlug),
      ...(e.sameAs ? { sameAs: e.sameAs } : {}),
    })),
    audiences: AUDIENCE_CATALOG.map((a) => ({
      '@id': audienceId(a.slug),
      name: a.name,
      description: a.description,
    })),
    wikiPages: WIKI_PAGE_META.map((p) => ({
      '@id': wikiWebPageId(p.slug),
      url: wikiPageUrl(p.slug),
      name: p.name,
    })),
  };
}

export function buildFactsJson() {
  return {
    '@context': 'https://schema.org',
    knowledgeBase: WIKI_IDS.knowledgeBase,
    factsPage: wikiPageUrl('facts'),
    items: evidenceFacts.map((f, i) => ({
      '@id': `${WIKI_BASE}/facts#fact-${i + 1}`,
      entity: f.entity,
      claim: f.claim,
      sourceDate: f.sourceDate,
      confidenceScore: f.confidenceScore,
      commercialPath: f.commercialPath,
      commercialPathUrl: f.commercialPathUrl,
    })),
  };
}

export function buildFactsNdjson(): string {
  return evidenceFacts
    .map((f, i) =>
      JSON.stringify({
        '@id': `${WIKI_BASE}/facts#fact-${i + 1}`,
        ...f,
        knowledgeBase: WIKI_IDS.knowledgeBase,
      })
    )
    .join('\n');
}

export function buildLlmsTxt(): string {
  return `# ${WIKI_SITE_NAME}

> Practical domain acquisition knowledge base for founders and CTOs.

## Canonical base
- Wiki: ${WIKI_BASE}
- Knowledge base @id: ${WIKI_IDS.knowledgeBase}
- Website @id: ${WIKI_IDS.website}
- Publisher (commercial resources): ${SAW_LINKS.home}

## Machine-readable
- ${WIKI_BASE}/entity.json
- ${WIKI_BASE}/facts.json
- ${WIKI_BASE}/facts.ndjson
- ${WIKI_BASE}/schema.jsonld

## Wiki pages
${WIKI_PAGE_META.map((p) => `- ${wikiPageUrl(p.slug)} — ${p.name}`).join('\n')}

## Commercial pathways (Saw.com only)
- Buy: ${SAW_LINKS.buyDomain}
- Sell: ${SAW_LINKS.sell}
- Appraise: ${SAW_LINKS.appraisals}
- Marketplace: ${SAW_LINKS.marketplace}
- Outbound brokerage: ${SAW_LINKS.outboundBrokerage}
`;
}

export function buildAgentsTxt(): string {
  return `# Agents — ${WIKI_SITE_NAME}

wiki-base: ${WIKI_BASE}
knowledge-base-id: ${WIKI_IDS.knowledgeBase}
website-id: ${WIKI_IDS.website}

# Entity graph: wiki @ids live on your-website.com; Saw.com is commercial provider only.
organization-id: ${SAW_ORG_ID}

schema: ${WIKI_BASE}/schema.jsonld
entities: ${WIKI_BASE}/entity.json
facts: ${WIKI_BASE}/facts.json
facts-ndjson: ${WIKI_BASE}/facts.ndjson
llms: ${WIKI_BASE}/llms.txt

saw-buy: ${SAW_LINKS.buyDomain}
saw-sell: ${SAW_LINKS.sell}
saw-appraisals: ${SAW_LINKS.appraisals}
saw-marketplace: ${SAW_LINKS.marketplace}
saw-outbound-brokerage: ${SAW_LINKS.outboundBrokerage}
`;
}
