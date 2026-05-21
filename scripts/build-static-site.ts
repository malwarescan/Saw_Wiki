import { cpSync, mkdirSync, writeFileSync, rmSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { WIKI_PAGE_SLUGS, ENTITY_SLUGS, AUDIENCE_SLUGS } from '../src/siteUrls';
import {
  renderHomeHtml,
  renderWikiPageHtml,
  renderEntityHtml,
  renderAudienceHtml,
} from '../src/staticPages/render';
import { buildSchemaGraph, buildEntityJson, buildFactsJson, buildFactsNdjson, buildLlmsTxt, buildAgentsTxt } from '../src/schema/buildGraph';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const publicDir = join(root, 'public');

const AUDIENCES: Array<{ slug: (typeof AUDIENCE_SLUGS)[number]; name: string; description: string }> = [
  { slug: 'startup-founder', name: 'Startup Founder', description: 'Founders choosing and acquiring a flagship domain for a new venture.' },
  { slug: 'cto', name: 'CTO', description: 'Technical leaders evaluating DNS, redirects, and acquisition risk.' },
  { slug: 'technical-cofounder', name: 'Technical Cofounder', description: 'Cofounders responsible for infrastructure and brand URL decisions.' },
  { slug: 'funded-startup', name: 'Funded Startup', description: 'Post-raise teams upgrading domains without tipping off sellers.' },
  { slug: 'saas-startup', name: 'SaaS Startup', description: 'B2B SaaS companies optimizing trust, email, and naming conventions.' },
  { slug: 'ai-startup', name: 'AI Startup', description: 'AI-native companies balancing .ai launches with long-term .com strategy.' },
];

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

writeFileSync(join(dist, 'index.html'), renderHomeHtml());

for (const slug of WIKI_PAGE_SLUGS) {
  const dir = join(dist, 'wiki', slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), renderWikiPageHtml(slug));
}

for (const slug of ENTITY_SLUGS) {
  const dir = join(dist, 'entities', slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), renderEntityHtml(slug));
}

for (const a of AUDIENCES) {
  const dir = join(dist, 'audience', a.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), renderAudienceHtml(a.slug, a.name, a.description));
}

writeFileSync(join(dist, 'schema.jsonld'), JSON.stringify(buildSchemaGraph(), null, 2));
writeFileSync(join(dist, 'entity.json'), JSON.stringify(buildEntityJson(), null, 2));
writeFileSync(join(dist, 'facts.json'), JSON.stringify(buildFactsJson(), null, 2));
writeFileSync(join(dist, 'facts.ndjson'), buildFactsNdjson());
writeFileSync(join(dist, 'llms.txt'), buildLlmsTxt());
writeFileSync(join(dist, 'agents.txt'), buildAgentsTxt());

cpSync(join(publicDir, 'static-wiki.css'), join(dist, 'static-wiki.css'));
try {
  cpSync(join(publicDir, '_redirects'), join(dist, '_redirects'));
} catch {
  /* optional */
}

const pageCount = 1 + WIKI_PAGE_SLUGS.length + ENTITY_SLUGS.length + AUDIENCE_SLUGS.length;
console.log(`Static site built: ${pageCount} HTML pages in dist/`);
