/**
 * Canonical Saw.com URLs (HTTP-checked against live site).
 * Avoid legacy paths like /buy-domains/, /services/appraisals/ — they 404 or redirect wrongly.
 */
export const SAW_LINKS = {
  home: 'https://saw.com/',
  buyDomain: 'https://saw.com/buy-domain',
  sell: 'https://saw.com/sell',
  appraisals: 'https://saw.com/appraisals',
  marketplace: 'https://saw.com/premium-domain-marketplace',
  portfolioManagement: 'https://saw.com/portfolio-management',
  outboundBrokerage: 'https://saw.com/outbound-brokerage',
  blog: 'https://saw.com/blog/en/articles',
  contact: 'https://saw.com/contact-us',
  logo: 'https://saw.com/assets/img/logo.svg',
  logoDark: 'https://saw.com/assets/img/logo-dark.svg',
} as const;

export function sawBuyDomainInquiry(name: string, tld: string): string {
  const domain = `${name}${tld.startsWith('.') ? tld : `.${tld}`}`;
  return `${SAW_LINKS.buyDomain}?q=${encodeURIComponent(domain)}`;
}

export function sawMarketplaceSearch(keyword: string): string {
  return `${SAW_LINKS.marketplace}?q=${encodeURIComponent(keyword)}`;
}
