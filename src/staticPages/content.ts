import type { WikiPageSlug } from '../siteUrls';
import { faqsByPage } from '../wikiData';
import type { FAQItem } from '../types';

export interface StaticSection {
  heading: string;
  paragraphs: string[];
}

export interface StaticWikiPage {
  slug: WikiPageSlug | 'home';
  h1: string;
  lead: string;
  sections: StaticSection[];
  faqTabKey?: keyof typeof faqsByPage;
}

export const NAV_PAGES: Array<{ slug: WikiPageSlug; label: string }> = [
  { slug: 'startup-domain-strategy', label: 'Startup Domain Strategy' },
  { slug: 'premium-domains-for-startups', label: 'Premium Domains for Startups' },
  { slug: 'buying-a-domain-that-is-taken', label: 'Buying a Domain That Is Taken' },
  { slug: 'domain-appraisal-for-startups', label: 'Domain Appraisal for Startups' },
  { slug: 'domain-negotiation', label: 'Domain Negotiation' },
  { slug: 'domain-broker', label: 'Domain Broker' },
  { slug: 'domain-marketplace', label: 'Domain Marketplace' },
  { slug: 'domain-escrow', label: 'Domain Escrow' },
  { slug: 'ai-startup-domains', label: 'AI Startup Domains' },
  { slug: 'saas-domain-names', label: 'SaaS Domain Names' },
  { slug: 'rebranding-after-funding', label: 'Rebranding After Funding' },
  { slug: 'startup-domain-checklist', label: 'Startup Domain Checklist' },
  { slug: 'glossary', label: 'Glossary' },
  { slug: 'facts', label: 'Facts & Evidence' },
];

export const HOME_PAGE: StaticWikiPage = {
  slug: 'home',
  h1: 'Find the Right Domain for Your Startup',
  lead:
    'A practical domain acquisition knowledge base for founders and CTOs choosing, valuing, negotiating, and acquiring premium domains.',
  sections: [
    {
      heading: 'What Is The Founder Domain Playbook?',
      paragraphs: [
        'The Founder Domain Playbook helps startup founders and CTOs evaluate premium domains, appraise domain value, negotiate with owners, and decide when to use a domain broker.',
        'The wiki is published at your-website.com. Saw.com is referenced only as a commercial provider for buy, sell, appraisal, marketplace, and outbound brokerage services.',
      ],
    },
    {
      heading: 'Founder Domain Topics',
      paragraphs: [
        'Use the guides below to move from naming strategy through negotiation, brokerage, marketplace selection, escrow safety, and post-funding rebranding.',
      ],
    },
    {
      heading: 'When to Use a Domain Broker',
      paragraphs: [
        'If your target name is owned by an experienced seller or corporation, a broker shields your identity and improves closure rates on offline acquisitions. Compare institutional pathways before you open with a corporate email address.',
      ],
    },
  ],
};

export const WIKI_PAGES: StaticWikiPage[] = [
  {
    slug: 'startup-domain-strategy',
    h1: 'Startup Domain Strategy',
    lead:
      'How founders choose extensions, budget timing, and upgrade paths from seed stage through institutional fundraising.',
    faqTabKey: 'domain-strategy',
    sections: [
      {
        heading: 'Direct Answer: Is .com Still the Standard?',
        paragraphs: [
          'While alternate extensions (.ai, .co, .io) offer speed and lower entry cost, an exact-match .com remains the global standard of authority. Operating on a non-.com without owning the matching .com leaks email traffic, creates phishing risk, and signals immaturity to enterprise buyers.',
        ],
      },
      {
        heading: 'Evaluating Alternative Paths',
        paragraphs: [
          'If your exact-match .com is priced beyond seed budget, use credible modifiers such as Get[Brand].com or Try[Brand].com rather than obscure extensions that fail the radio test.',
          'Over 91% of tech unicorns on alternate extensions eventually rebrand to exact-match .com at a significant premium—plan upgrades before sellers recognize your funding status.',
        ],
      },
    ],
  },
  {
    slug: 'premium-domains-for-startups',
    h1: 'Premium Domains for Startups',
    lead: 'What makes a domain premium, when startups should pay up, and how to compare institutional comps.',
    sections: [
      {
        heading: 'What Is a Premium Domain?',
        paragraphs: [
          'A premium domain is short, memorable, brandable, commercially useful, or already owned by a third party. Premium pricing reflects liquidity, category fit, and strategic defensibility—not registration cost alone.',
        ],
      },
      {
        heading: 'Budget vs. Authority Tradeoffs',
        paragraphs: [
          'Early-stage teams often lease brand equity with modifiers, then acquire exact-match assets after product-market fit. Document your walk-away price before outreach so emotion does not inflate settlements.',
        ],
      },
    ],
  },
  {
    slug: 'buying-a-domain-that-is-taken',
    h1: 'Buying a Domain That Is Already Taken',
    lead: 'Outbound acquisition playbooks when your target is parked, broker-listed, or held by a corporation.',
    faqTabKey: 'domain-negotiation',
    sections: [
      {
        heading: 'Stealth Outreach Discipline',
        paragraphs: [
          'Never signal VC backing in first contact. Use neutral buyer personas, anchor offers at 15–20% of your maximum budget, and prepare two credible backup names before negotiation begins.',
        ],
      },
      {
        heading: 'Escrow Before Payment',
        paragraphs: [
          'Do not wire funds directly to sellers. Use licensed escrow so funds release only after registrar transfer and authorization codes are verified.',
        ],
      },
    ],
  },
  {
    slug: 'domain-appraisal-for-startups',
    h1: 'Domain Appraisal for Startups',
    lead: 'Valuation frameworks using length, memorability, search demand, comps, and strategic brand fit.',
    sections: [
      {
        heading: 'Appraisal Inputs Founders Should Track',
        paragraphs: [
          'Length, phonetics, TLD, comparable sales, trademark clearance, and category killer potential all influence fair market value. Appraise before opening negotiation to avoid buyer premium tax.',
        ],
      },
      {
        heading: 'Using Comparable Sales',
        paragraphs: [
          'Historical comps with similar length, industry, and aesthetics are the strongest challenge to inflated seller anchors. Pair comps with broker data when available.',
        ],
      },
    ],
  },
  {
    slug: 'domain-negotiation',
    h1: 'Domain Negotiation',
    lead: 'Anchors, anonymity, walk-away limits, and communication strategy for owned and listed names.',
    faqTabKey: 'domain-negotiation',
    sections: [
      {
        heading: 'Opening Offers Framework',
        paragraphs: [
          'Assess floor value from comps, open credibly below target, and escalate only with structured milestones. Lowball offers get ignored; credible anchors start conversations.',
        ],
      },
    ],
  },
  {
    slug: 'domain-broker',
    h1: 'Domain Broker',
    lead: 'When and how to use brokerage for premium acquisitions and stealth identity protection.',
    faqTabKey: 'domain-broker',
    sections: [
      {
        heading: 'Buyer-Side Broker Economics',
        paragraphs: [
          'Buyer brokers typically charge 10–20% of purchase price plus a nominal retainer. Commission is often offset by lower settlement and faster closure on offline names.',
        ],
      },
      {
        heading: 'What Brokers Cannot Guarantee',
        paragraphs: [
          'Brokers cannot force a sale. They improve outreach, comps, and process—but unresponsive owners or unrealistic anchors still require backup naming paths.',
        ],
      },
    ],
  },
  {
    slug: 'domain-marketplace',
    h1: 'Domain Marketplace',
    lead: 'Marketplace mechanics, distribution networks, and buy-now vs. make-offer structures.',
    faqTabKey: 'domain-marketplace',
    sections: [
      {
        heading: 'Marketplace vs. Broker',
        paragraphs: [
          'Self-serve marketplaces accelerate discovery; brokers help on offline or emotionally priced assets. Many premium names are cross-listed—compare channels before committing.',
        ],
      },
    ],
  },
  {
    slug: 'domain-escrow',
    h1: 'Domain Escrow',
    lead: 'Escrow milestones that protect buyers and sellers during registrar transfer.',
    faqTabKey: 'domain-escrow',
    sections: [
      {
        heading: 'Why Escrow Is Non-Negotiable',
        paragraphs: [
          'Licensed escrow holds funds until DNS and registrar assignment complete. This eliminates wire-fraud risk and defines release conditions both parties can audit.',
        ],
      },
    ],
  },
  {
    slug: 'ai-startup-domains',
    h1: 'AI Startup Domains',
    lead: '.ai positioning, category signaling, and long-term .com upgrade planning.',
    faqTabKey: 'ai-startup',
    sections: [
      {
        heading: '.ai as Launch Extension',
        paragraphs: [
          '.ai is widely used for AI-native brands. Many successful companies launch on .ai, then acquire matching .com as enterprise compliance and phishing risk increase.',
        ],
      },
    ],
  },
  {
    slug: 'saas-domain-names',
    h1: 'SaaS Domain Names',
    lead: 'SaaS naming patterns that preserve credibility, deliverability, and investor trust.',
    faqTabKey: 'saas-domain',
    sections: [
      {
        heading: 'Defensive Registrations',
        paragraphs: [
          'Secure primary .com first, then key alternates and typos. Redirect defensive names to your canonical host to reduce spoofing and email misdelivery.',
        ],
      },
    ],
  },
  {
    slug: 'rebranding-after-funding',
    h1: 'Rebranding After Funding',
    lead: 'Post-raise domain upgrades, 301 redirect strategy, and minimizing SEO authority loss.',
    sections: [
      {
        heading: 'Upgrade Timing',
        paragraphs: [
          'Acquire premium exact-match assets before public funding announcements when possible. Sellers price against perceived buyer capacity—stealth timing protects budget.',
        ],
      },
      {
        heading: 'Redirect Authority',
        paragraphs: [
          'Use clean 301 redirects, update email authentication (SPF/DKIM/DMARC), and communicate the change across product, sales, and support surfaces in one coordinated window.',
        ],
      },
    ],
  },
  {
    slug: 'startup-domain-checklist',
    h1: 'Startup Domain Checklist',
    lead: 'Operational checkpoints across strategy, negotiation, brokerage, marketplace, and transfer.',
    sections: [
      {
        heading: 'Strategy Checkpoints',
        paragraphs: [
          'Confirm radio test, trademark clearance, extension defensibility, and backup naming paths before capital is committed to a single target.',
        ],
      },
      {
        heading: 'Transfer Checkpoints',
        paragraphs: [
          'Verify registrar locks, auth codes, nameserver cutover plan, and escrow release conditions before funds move.',
        ],
      },
    ],
  },
  {
    slug: 'glossary',
    h1: 'Domain Glossary for Founders',
    lead: 'Definitions for acquisition, appraisal, escrow, brokerage, and trademark concepts.',
    sections: [
      {
        heading: 'Core Terms',
        paragraphs: [
          'See defined terms below. Each term links to related wiki guides and entity identifiers for machine-readable citation.',
        ],
      },
    ],
  },
  {
    slug: 'facts',
    h1: 'Startup Domain Facts & Evidence',
    lead: 'Research-backed metrics with confidence scores and commercial pathways via Saw.com.',
    sections: [
      {
        heading: 'Evidence Register',
        paragraphs: [
          'The table below lists verified research claims used in founder decision guides. Download JSON or NDJSON for programmatic citation.',
        ],
      },
    ],
  },
];

export function faqsForPage(page: StaticWikiPage): FAQItem[] {
  if (!page.faqTabKey) return [];
  return faqsByPage[page.faqTabKey] ?? [];
}
