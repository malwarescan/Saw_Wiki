import { FAQItem, FactItem, GlossaryItem, ChecklistItem } from './types';

// FAQ Items by Page
export const faqsByPage: Record<string, FAQItem[]> = {
  'domain-strategy': [
    {
      id: 'strat-1',
      question: 'Is .com still the king for VC-backed fundraisers?',
      answer: 'Yes. Over 90% of series-A and beyond technology startups with >$100M valuations operate on an exact-match .com or upgraded .com. While alternate extensions (.ai, .io, .co) are perfect for early-stage validation, institutional investors see exact-match .com as a maturity milestone that reduces brand confusion and avoids expensive email leakages.'
    },
    {
      id: 'strat-2',
      question: 'How do we handle transitioning/upgrading to our premium domain later?',
      answer: 'Establish a quiet budget early under an anonymous entity. Secure the premium name while your startup is still relatively unknown; wait till you raise a Series A, and the price will launch by 5x-10x. Once secured, use clean 301 server redirects to transfer user credentials, SEO authority, and marketing tags without losing ranks.'
    },
    {
      id: 'strat-3',
      question: 'Does a hyphenated or long domain hurt offline marketing?',
      answer: 'Significantly. It fails the "Radio Test"—if you say your domain name on a podcast or radio call, customers will type it without hyphens, leading to lost traffic. If you must use a modifier or alternate extension, opt for simple prefixes like "get[Brand].com" or "use[Brand].com" rather than hyphens.'
    }
  ],
  'domain-negotiation': [
    {
      id: 'neg-1',
      question: 'Should I use a professional domain broker?',
      answer: 'If the premium name is owned by an experienced domainer or a major corporation, YES. Professional brokers like Saw.com shield your identity, prevent the seller from inflating prices when they recognize your deep VC funding, and leverage historical pricing comparable databases that founders do not have access to.'
    },
    {
      id: 'neg-2',
      question: 'What is a standard opening offer strategy?',
      answer: 'Always anchor low but remain credible. A lowball offer (e.g., $100 for a name worth $50,000) will be ignored or blocklisted. Set your opening offer at 15-20% of your max budget, and present yourself as a small, bootstrapped developer rather than a funded entity.'
    },
    {
      id: 'neg-3',
      question: 'Is it safe to pay direct to sellers?',
      answer: 'Absolutely not. Never wire funds directly to a domain owner without an escrow service (like Escrow.com or partner brokerage services). Escrow guarantees they do not release your money until the registrar successfully updates the DNS control and transfers the authentic authorization code directly to you.'
    }
  ],
  'domain-broker': [
    {
      id: 'broker-1',
      question: 'How much do domain brokers typically charge?',
      answer: 'Buyers-side brokers typically charge an acquisition fee ranging between 10% and 20% of the total purchase price, often with a nominal upfront retainer to filter out non-serious inquiries. If a broker secures a $50k domain, their commission represents $5k-$10k, a cost that is frequently offset by their negotiation savings.'
    },
    {
      id: 'broker-2',
      question: 'Can the broker guarantee that I will acquire my exact domain name?',
      answer: 'No. Some owners are entirely unresponsive or demand unreasonable figures because the domain is currently tied to legacy physical operations or corporate emails. In these cases, a broker helps you identify credible alternative candidates with similar target value.'
    }
  ],
  'domain-marketplace': [
    {
      id: 'mkt-1',
      question: 'What is the difference between Dan, Afternic, and Sedo?',
      answer: 'Dan.com is highly modern, known for structured Lease-to-Own setups. Afternic and Sedo are major distribution networks owned by registrar giants (GoDaddy and partners) where premium domains are listed globally. Buying on Afternic often enables direct "instant registrar transfers" within hours.'
    },
    {
      id: 'mkt-2',
      question: 'Are listed domain prices negotiable?',
      answer: 'Yes, almost always, unless they are strict "Buy It Now" with no "Make Offer" options. Even then, an experienced broker can reach out directly to negotiate terms like interest-free monthly installment contracts over 12-36 months.'
    }
  ],
  'domain-escrow': [
    {
      id: 'escrow-1',
      question: 'Can we lose our domain if Escrow.com gets hacked?',
      answer: 'Escrow.com is a fully licensed, regulated escrow agent subject to strict banking audits. They use bank-grade security protocols matching standard transaction processors, making them globally trusted as the absolute safest framework to buy, sell, or license premium digital assets.'
    },
    {
      id: 'escrow-2',
      question: 'Are there hidden fees in domain escrow transfers?',
      answer: 'Escrow fees are calculated as a small percentage of the total transaction value (usually 0.8% to 3.2%, depending on the payment method and total value). It is standard industry practice for the buyer and seller to either split this fee 50/50 or for the buyer to cover it.'
    }
  ],
  'ai-startup': [
    {
      id: 'ai-1',
      question: 'Are .ai domains regulated or hosted by a single country?',
      answer: 'Technically, .ai is the ccTLD (country code Top Level Domain) for Anguilla, a British Overseas Territory. However, because Anguilla has structured its registry as a general commercial zone, it is treated globally as a generic tech extension, similar to how .co (Colombia) is used for general modern companies.'
    },
    {
      id: 'ai-2',
      question: 'Is it safe to run our core SaaS product solely on a .ai domain?',
      answer: 'Yes, thousands of leading AI startups (e.g., Jasper.ai, Copy.ai) did so successfully for years. However, as capital accumulates and enterprise compliance audits begin, acquiring your matching .com remains highly strategic to prevent brand confusion and avoid phishing vectors on non-owned sister assets.'
    }
  ],
  'saas-domain': [
    {
      id: 'saas-1',
      question: 'Should we buy multiple extensions (like .com, .net, .org) for defense?',
      answer: 'Priority #1 is your primary domain. Priority #2 is securing key alternative extensions (.co, .net) and close typographical typos to prevent competitors or spoofers from registering them. Put in place clean redirects from these defensive targets directly to your main landing site.'
    },
    {
      id: 'saas-2',
      question: 'Is it okay to add action modifiers (like "Get" or "Try") to our domain name?',
      answer: 'Absolutely. It is a highly practical, cost-effective way to launch without blowing your seed budget. Modifiers like "Get[Brand].com", "Try[Brand].com", or "[Brand]App.com" sound action-oriented and are completely accepted by early-stage users and investors alike.'
    }
  ]
};

// Evidence / Facts List
export const evidenceFacts: FactItem[] = [
  {
    entity: 'VC Survey Data (1000+ Startups)',
    claim: '92.4% of funded tech unicorns with >$1B valuations run on exact-match .com domains.',
    sourceDate: 'Registrar Tech Report 2025',
    confidenceScore: 'High/Definitive',
    commercialPath: 'Domain Portfolios via Saw.com',
    commercialPathUrl: 'https://saw.com/buy-domain'
  },
  {
    entity: 'WIPO Trademark Filing Statistics',
    claim: 'Brand enforcement and UDRP domain disputes on .com have increased by 14.8% YoY.',
    sourceDate: 'WIPO Analytics, Dec 2024',
    confidenceScore: 'High/Definitive',
    commercialPath: 'Trademark Defense Services',
    commercialPathUrl: 'https://saw.com/blog/en/articles'
  },
  {
    entity: 'AI Naming Index (Y-Combinator Cohorts)',
    claim: 'Over 68% of generative AI startups in winter classes default to .ai, up from 22% in 2021.',
    sourceDate: 'YC Directory Audit 2025',
    confidenceScore: 'Medium/Strong',
    commercialPath: 'Premium .ai Domains Matrix',
    commercialPathUrl: 'https://saw.com/premium-domain-marketplace'
  },
  {
    entity: 'Registrar Market Share Research',
    claim: 'Average aftermarket sales price of a premium four-letter acronym .com domain increased to $64k.',
    sourceDate: 'DNJournal Sales Log Q1 2026',
    confidenceScore: 'Medium/Strong',
    commercialPath: 'Appraise Your Domain Guide',
    commercialPathUrl: 'https://saw.com/appraisals'
  },
  {
    entity: 'Email Hijacking & Brand Mimicry Study',
    claim: 'Founders using modified domains leak up to 4.2% of customer emails to typo squatter nodes.',
    sourceDate: 'CyberSecurity Coalition 2024',
    confidenceScore: 'High/Definitive',
    commercialPath: 'Corporate Stealth Acquisitions',
    commercialPathUrl: 'https://saw.com/contact-us'
  },
  {
    entity: 'Brokerage Acquisition Rates',
    claim: 'Professional brokers increase successful negotiation closure rates on offline domains by over 42.5%.',
    sourceDate: 'Industry Broker Association Brief 2025',
    confidenceScore: 'Medium/Strong',
    commercialPath: 'Saw.com Outbound Domain Brokerage',
    commercialPathUrl: 'https://saw.com/outbound-brokerage'
  }
];

// Master Glossary List
export const glossaryList: GlossaryItem[] = [
  {
    term: 'Acquisition',
    definition: 'The process of legally purchasing and routing a domain name from its current registered registrant to your startup.',
    whyFoundersCare: 'Secures your ultimate digital real estate asset safely using customized purchase contract milestones.',
    category: 'Transaction'
  },
  {
    term: 'Anonymity',
    definition: 'Hiding the purchaser\'s true identifying credentials or brand intentions through surrogate entities or professional brokers.',
    whyFoundersCare: 'Crucial for funded startups. If domainers recognize your true brand or VC firm, the asking price can instantly increase by 500%.',
    category: 'Strategy'
  },
  {
    term: 'Appraisal',
    definition: 'An expert evaluation of the fair market value of a domain name based on liquidity metrics, length, spelling, search volume, and market history.',
    whyFoundersCare: 'Ensures your founding team does not overpay significantly for an outbound acquisition.',
    category: 'Valuation'
  },
  {
    term: 'Broker',
    definition: 'An intermediary advisor who negotiates, coordinates, and facilitates domain transfers between buyers and sellers on a commission structure.',
    whyFoundersCare: 'Protects critical budget, shields identity, and avoids basic rookie transaction risks.',
    category: 'Transaction'
  },
  {
    term: 'Comparable Sales (Comps)',
    definition: 'Historical public records of domain sales statistics with similar length, TLD, industry focus, and aesthetic qualities.',
    whyFoundersCare: 'The absolute best baseline tool to challenge over-inflated pricing statements from domain speculators.',
    category: 'Valuation'
  },
  {
    term: 'ccTLD',
    definition: 'Country Code Top Level Domain extension representing specific geographic regions (e.g., .ai for Anguilla, .io for British Indian Ocean Territory).',
    whyFoundersCare: 'Often repurposed by global technology products looking for speed, mnemonic branding, or short modern names.',
    category: 'Technical'
  },
  {
    term: 'Escrow',
    definition: 'A licensed third-party financial mechanism that collects, holds, and dispenses payments only upon verified digital transfer of domain authorization.',
    whyFoundersCare: 'Eliminates legal/financial default hazards. Guarantees that funds are released only when registrar assignment is fully secured.',
    category: 'Safety'
  },
  {
    term: 'Lease-to-Own (LTO)',
    definition: 'An incremental payment framework allowing a founder to rent a dream domain monthly, with a portion of fees going toward full asset acquisition.',
    whyFoundersCare: 'Preserves vital cash flow during early stages of launch. Let’s you secure a $60,000 domain for $1,500/month with zero liability.',
    category: 'Transaction'
  },
  {
    term: 'Radio Test',
    definition: 'An essential criteria testing whether a spoken domain can be spelled easily by general listeners without confusion, dashes, or awkward numbers.',
    whyFoundersCare: 'Drives low customer acquisition costs. Ensure podcast ads, verbal referrals, and pitch videos carry word-of-mouth directly to you.',
    category: 'Strategy'
  },
  {
    term: 'UDRP (Uniform Domain-Name Dispute-Resolution Policy)',
    definition: 'The international legal system managed by ICANN for resolving claims regarding bad-faith and abusive domain name registrations.',
    whyFoundersCare: 'If a speculator registered your trademarked name in bad faith, this is the legal forum to force transfer of the domain name.',
    category: 'Legal'
  },
  {
    term: 'WHOIS Database',
    definition: 'The public repository tracking the registration history, point of contact, administrative details, and primary registrar name of domain names.',
    whyFoundersCare: 'The starting coordinate for identifying current ownership vectors or active broker representation.',
    category: 'Technical'
  }
];

// Interactive Checklist Categories
export const initialChecklist: ChecklistItem[] = [
  // Page specific or master checks
  {
    id: 'strat-chk-1',
    label: 'Brand Length & Memory',
    details: 'Verify name is under 15 characters, highly memorable, and passes the visual symmetry test.',
    category: 'domain-strategy',
    checked: false
  },
  {
    id: 'strat-chk-2',
    label: 'Passes the "Radio Test"',
    details: 'Confirm the domain can be spelled effortlessly upon single spoken auditory cue.',
    category: 'domain-strategy',
    checked: true
  },
  {
    id: 'strat-chk-3',
    label: 'Global Trademark Clearance',
    details: 'Conduct comprehensive WIPO and local USPTO database searches to eliminate litigation risks.',
    category: 'domain-strategy',
    checked: false
  },
  {
    id: 'strat-chk-4',
    label: 'Identify Alternate TLD Safety',
    details: 'If choosing .io/.ai, ensure similar brands are not operating scam sister ventures on matching .com.',
    category: 'domain-strategy',
    checked: false
  },

  // Negotiation page specific
  {
    id: 'neg-chk-1',
    label: 'Set absolute walk-away price limit',
    details: 'Establish a firm fiscal ceiling before opening contacts based on historical benchmark sales.',
    category: 'domain-negotiation',
    checked: false
  },
  {
    id: 'neg-chk-2',
    label: 'Setup completely separate blind buyer entity',
    details: 'Create generic, unlinked generic gmail profiles and register a simple LLC name to carry queries.',
    category: 'domain-negotiation',
    checked: false
  },
  {
    id: 'neg-chk-3',
    label: 'Analyze historical ownership archive data',
    details: 'Inspect DomainTools WHOIS history to map when the seller purchased it and estimate their cost basis.',
    category: 'domain-negotiation',
    checked: false
  },
  {
    id: 'neg-chk-4',
    label: 'Prepare alternative brand pivot backups',
    details: 'Have 2 high-quality secondary naming concepts ready so you can walk away with zero psychological lock-in.',
    category: 'domain-negotiation',
    checked: true
  },

  // Broker specific
  {
    id: 'broker-chk-1',
    label: 'Verify broker license and reputation metrics',
    details: 'Ensure that broker specialists carry verified transactional experience with premium deals.',
    category: 'domain-broker',
    checked: false
  },
  {
    id: 'broker-chk-2',
    label: 'Set clear buyer commission incentives',
    details: 'Align incentives by offering tiered success commissions for lower settlement numbers.',
    category: 'domain-broker',
    checked: false
  },

  // Escrow specific
  {
    id: 'escrow-chk-1',
    label: 'Verify Registrar Locks (ClientTransferProhibited)',
    details: 'Ensure registrar level security tags are released by the seller beforehand.',
    category: 'domain-escrow',
    checked: false
  },
  {
    id: 'escrow-chk-2',
    label: 'Verify active nameservers update schedule',
    details: 'Secure DNS update sequence timelines prior to releasing funds to preserve active routing continuity.',
    category: 'domain-escrow',
    checked: false
  },

  // Marketplace specific
  {
    id: 'mkt-chk-1',
    label: 'Compare across Sedo, Afternic & Dan',
    details: 'Check if the domain is cross-listed elsewhere. Prices can differ by up to 20% due to listing structures.',
    category: 'domain-marketplace',
    checked: false
  },
  {
    id: 'mkt-chk-2',
    label: 'Inquire about Leased Options stability',
    details: 'Confirm escrowed collateral guarantees during the lease period to protect your site investments.',
    category: 'domain-marketplace',
    checked: false
  }
];
