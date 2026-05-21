import { entityId, wikiPageUrl, type EntitySlug, type WikiPageSlug } from '../siteUrls';
import { SAW_LINKS } from '../sawLinks';

export interface EntityRecord {
  slug: EntitySlug;
  name: string;
  description: string;
  wikiSlug: WikiPageSlug;
  sameAs?: string;
}

export const ENTITY_CATALOG: EntityRecord[] = [
  {
    slug: 'premium-domain',
    name: 'Premium Domain',
    description:
      'A premium domain is a high-value domain name that is usually short, memorable, brandable, commercially useful, or already owned by someone else.',
    wikiSlug: 'premium-domains-for-startups',
    sameAs: SAW_LINKS.marketplace,
  },
  {
    slug: 'domain-acquisition',
    name: 'Domain Acquisition',
    description:
      'Domain acquisition is the end-to-end process of identifying, valuing, negotiating, and transferring ownership of a target domain to your startup.',
    wikiSlug: 'buying-a-domain-that-is-taken',
    sameAs: SAW_LINKS.buyDomain,
  },
  {
    slug: 'domain-appraisal',
    name: 'Domain Appraisal',
    description:
      'Domain appraisal estimates fair market value using length, memorability, search demand, comparable sales, and strategic brand fit.',
    wikiSlug: 'domain-appraisal-for-startups',
    sameAs: SAW_LINKS.appraisals,
  },
  {
    slug: 'domain-broker',
    name: 'Domain Broker',
    description:
      'A domain broker negotiates on your behalf, shields buyer identity, and structures premium acquisitions with institutional process.',
    wikiSlug: 'domain-broker',
    sameAs: SAW_LINKS.outboundBrokerage,
  },
  {
    slug: 'domain-marketplace',
    name: 'Domain Marketplace',
    description:
      'A domain marketplace lists premium inventory for buy-now, make-offer, and broker-assisted transactions.',
    wikiSlug: 'domain-marketplace',
    sameAs: SAW_LINKS.marketplace,
  },
  {
    slug: 'domain-escrow',
    name: 'Domain Escrow',
    description:
      'Domain escrow holds funds until registrar transfer and authorization codes are verified, reducing counterparty risk.',
    wikiSlug: 'domain-escrow',
  },
  {
    slug: 'domain-negotiation',
    name: 'Domain Negotiation',
    description:
      'Domain negotiation sets anchors, walk-away limits, and communication strategy when acquiring owned or listed names.',
    wikiSlug: 'domain-negotiation',
  },
  {
    slug: 'startup-domain-strategy',
    name: 'Startup Domain Strategy',
    description:
      'Startup domain strategy aligns naming, extension choice, budget timing, and upgrade paths with fundraising and brand maturity.',
    wikiSlug: 'startup-domain-strategy',
  },
  {
    slug: 'rebranding-after-funding',
    name: 'Rebranding After Funding',
    description:
      'Rebranding after funding upgrades domain assets, redirects authority, and reduces confusion as companies scale past seed stage.',
    wikiSlug: 'rebranding-after-funding',
  },
  {
    slug: 'ai-startup-domains',
    name: 'AI Startup Domains',
    description:
      'AI startup domains often use .ai and brandable compounds; mature companies still plan matching .com and defensive assets.',
    wikiSlug: 'ai-startup-domains',
    sameAs: SAW_LINKS.marketplace,
  },
  {
    slug: 'saas-domain-names',
    name: 'SaaS Domain Names',
    description:
      'SaaS domain names prioritize trust, deliverability, and memorability—often exact-match .com or credible modifier patterns.',
    wikiSlug: 'saas-domain-names',
  },
];

export function entityJsonLdNodes() {
  return ENTITY_CATALOG.map((e) => ({
    '@type': 'DefinedTerm',
    '@id': entityId(e.slug),
    name: e.name,
    description: e.description,
    inDefinedTermSet: { '@id': 'https://www.your-website.com#knowledgebase' },
    subjectOf: { '@id': `${wikiPageUrl(e.wikiSlug)}#webpage` },
    ...(e.sameAs ? { sameAs: e.sameAs } : {}),
  }));
}
