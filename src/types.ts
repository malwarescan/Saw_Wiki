export type WikiPageId =
  | 'wiki-home'
  | 'domain-strategy'
  | 'domain-negotiation'
  | 'domain-broker'
  | 'domain-marketplace'
  | 'domain-escrow'
  | 'ai-startup'
  | 'saas-domain'
  | 'master-checklist'
  | 'facts-evidence'
  | 'glossary';

export interface Breadcrumb {
  label: string;
  pageId?: WikiPageId;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FactItem {
  entity: string;
  claim: string;
  sourceDate: string;
  confidenceScore: 'High/Definitive' | 'Medium/Strong' | 'Secondary';
  commercialPath: string;
  commercialPathUrl: string;
}

export interface GlossaryItem {
  term: string;
  definition: string;
  whyFoundersCare: string;
  category: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  details: string;
  category: string;
  checked: boolean;
}

export interface DomainValuationInput {
  domainName: string;
  tld: string;
  length: number;
  hasNumbersOrHyphens: boolean;
  isBrandableWord: boolean;
  searchVolumeMonthly: number;
  broadAppealScore: number; // 1 to 5
  hasTrademarkConflict: boolean;
}

export interface ValuationOutput {
  estimatedLow: number;
  estimatedHigh: number;
  score: number;
  breakdown: string[];
}
