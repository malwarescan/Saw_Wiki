import { evidenceFacts, glossaryList, initialChecklist } from '../wikiData';
import { ENTITY_CATALOG } from '../schema/entityCatalog';
import { buildSchemaGraph } from '../schema/buildGraph';
import { WIKI_BASE, wikiPageUrl, wikiWebPageId, type WikiPageSlug } from '../siteUrls';
import { SAW_LINKS } from '../sawLinks';
import { HOME_PAGE, NAV_PAGES, WIKI_PAGES, faqsForPage, type StaticWikiPage } from './content';

const SITE_NAME = 'The Founder Domain Playbook';

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function assetPath(depth: number, file: string): string {
  const prefix = depth === 0 ? '' : '../'.repeat(depth);
  return `${prefix}${file}`;
}

function renderNav(depth: number, activeSlug?: WikiPageSlug | 'home'): string {
  const homeHref = depth === 0 ? '/' : '../'.repeat(depth);
  const wikiPrefix = depth === 0 ? '/wiki/' : `${'../'.repeat(depth)}wiki/`;

  const links = NAV_PAGES.map((p) => {
    const href = `${wikiPrefix}${p.slug}/`;
    const active = activeSlug === p.slug ? ' aria-current="page"' : '';
    return `<a href="${href}"${active}>${escapeHtml(p.label)}</a>`;
  }).join('\n      ');

  return `<header class="site-header">
    <a href="${homeHref}">${escapeHtml(SITE_NAME)}</a>
    <nav class="site-nav" aria-label="Wiki topics">
      ${links}
    </nav>
  </header>`;
}

function renderFooter(depth: number): string {
  return `<footer class="site-footer">
    <p>© 2026 ${escapeHtml(SITE_NAME)}. Wiki: <a href="${WIKI_BASE}">${WIKI_BASE}</a>. Commercial resources: <a href="${SAW_LINKS.home}" rel="noopener noreferrer">Saw.com</a>.</p>
    <p class="machine-links">
      <a href="${assetPath(depth, 'schema.jsonld')}">schema.jsonld</a> ·
      <a href="${assetPath(depth, 'entity.json')}">entity.json</a> ·
      <a href="${assetPath(depth, 'facts.json')}">facts.json</a> ·
      <a href="${assetPath(depth, 'llms.txt')}">llms.txt</a> ·
      <a href="${assetPath(depth, 'agents.txt')}">agents.txt</a>
    </p>
  </footer>`;
}

function renderSections(sections: StaticWikiPage['sections']): string {
  return sections
    .map(
      (s) => `<section>
      <h2>${escapeHtml(s.heading)}</h2>
      ${s.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n      ')}
    </section>`
    )
    .join('\n\n    ');
}

function renderFaqs(faqs: ReturnType<typeof faqsForPage>): string {
  if (faqs.length === 0) return '';
  const items = faqs
    .map(
      (f) => `<article class="faq-item" itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">${escapeHtml(f.question)}</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">${escapeHtml(f.answer)}</p>
      </div>
    </article>`
    )
    .join('\n    ');

  return `<section id="faq">
      <h2>Frequently Asked Questions</h2>
      ${items}
    </section>`;
}

function renderTopicList(): string {
  const items = NAV_PAGES.map(
    (p) => `<li><a href="/wiki/${p.slug}/">${escapeHtml(p.label)}</a></li>`
  ).join('\n        ');
  return `<ul class="topic-list">
        ${items}
      </ul>`;
}

function renderGlossaryBody(): string {
  const items = glossaryList
    .map(
      (g) => `<article>
      <h3>${escapeHtml(g.term)}</h3>
      <p><strong>Definition:</strong> ${escapeHtml(g.definition)}</p>
      <p><strong>Why founders care:</strong> ${escapeHtml(g.whyFoundersCare)}</p>
    </article>`
    )
    .join('\n    ');
  return `<section>
      <h2>Glossary Terms</h2>
      ${items}
    </section>`;
}

function renderFactsBody(): string {
  const rows = evidenceFacts
    .map(
      (f) => `<tr>
        <td>${escapeHtml(f.entity)}</td>
        <td>${escapeHtml(f.claim)}</td>
        <td>${escapeHtml(f.sourceDate)}</td>
        <td>${escapeHtml(f.confidenceScore)}</td>
        <td><a href="${escapeHtml(f.commercialPathUrl)}" rel="noopener noreferrer">${escapeHtml(f.commercialPath)}</a></td>
      </tr>`
    )
    .join('\n        ');

  return `<section>
      <h2>Verified Facts</h2>
      <table class="facts-table">
        <thead>
          <tr>
            <th>Entity</th>
            <th>Claim</th>
            <th>Source</th>
            <th>Confidence</th>
            <th>Commercial path</th>
          </tr>
        </thead>
        <tbody>
        ${rows}
        </tbody>
      </table>
    </section>`;
}

function renderChecklistForSlug(slug: WikiPageSlug): string {
  const tabKey =
    slug === 'startup-domain-strategy'
      ? 'domain-strategy'
      : slug === 'domain-negotiation' || slug === 'buying-a-domain-that-is-taken'
        ? 'domain-negotiation'
        : slug === 'domain-broker'
          ? 'domain-broker'
          : slug === 'domain-marketplace'
            ? 'domain-marketplace'
            : slug === 'domain-escrow'
              ? 'domain-escrow'
              : null;

  if (!tabKey) return '';

  const items = initialChecklist.filter((c) => c.category === tabKey);
  if (items.length === 0) return '';

  const lis = items
    .map((c) => `<li><strong>${escapeHtml(c.label)}</strong> — ${escapeHtml(c.details)}</li>`)
    .join('\n        ');

  return `<section>
      <h2>Checklist</h2>
      <ul class="checklist">
        ${lis}
      </ul>
    </section>`;
}

function pageJsonLd(page: StaticWikiPage, canonical: string): object {
  const graph: object[] = [
    {
      '@type': 'WebSite',
      '@id': 'https://www.your-website.com#website',
      name: SITE_NAME,
      url: WIKI_BASE,
    },
    {
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      name: page.h1,
      description: page.lead,
      url: canonical,
      isPartOf: { '@id': 'https://www.your-website.com#website' },
      about: { '@id': 'https://www.your-website.com#knowledgebase' },
      publisher: { '@id': 'https://saw.com/#organization' },
    },
  ];

  const faqs = faqsForPage(page);
  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

function renderPageHtml(options: {
  page: StaticWikiPage;
  canonical: string;
  depth: number;
  activeSlug?: WikiPageSlug | 'home';
  extraMain?: string;
  jsonLd?: object;
}): string {
  const { page, canonical, depth, activeSlug, extraMain = '' } = options;
  const css = assetPath(depth, 'static-wiki.css');
  const faqs = faqsForPage(page);
  const jsonLd = options.jsonLd ?? pageJsonLd(page, canonical);

  let mainBody = `
    <p class="lead">${escapeHtml(page.lead)}</p>
    ${renderSections(page.sections)}
    ${extraMain}
    ${renderFaqs(faqs)}`;

  if (page.slug === 'home') {
    mainBody += `
    <section>
      <h2>Founder Domain Topics</h2>
      ${renderTopicList()}
    </section>`;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(page.h1)} | ${escapeHtml(SITE_NAME)}</title>
  <meta name="description" content="${escapeHtml(page.lead)}" />
  <link rel="canonical" href="${escapeHtml(canonical)}" />
  <link rel="stylesheet" href="${css}" />
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
  ${renderNav(depth, activeSlug)}
  <main>
    <h1>${escapeHtml(page.h1)}</h1>
    ${mainBody}
  </main>
  ${renderFooter(depth)}
</body>
</html>`;
}

export function renderHomeHtml(): string {
  return renderPageHtml({
    page: HOME_PAGE,
    canonical: `${WIKI_BASE}/`,
    depth: 0,
    activeSlug: 'home',
    jsonLd: buildSchemaGraph(),
  });
}

export function renderWikiPageHtml(slug: WikiPageSlug): string {
  const page = WIKI_PAGES.find((p) => p.slug === slug);
  if (!page) throw new Error(`Missing wiki page content: ${slug}`);

  let extra = renderChecklistForSlug(slug);
  if (slug === 'glossary') extra = renderGlossaryBody();
  if (slug === 'facts') extra = renderFactsBody();

  return renderPageHtml({
    page,
    canonical: wikiPageUrl(slug),
    depth: 2,
    activeSlug: slug,
    extraMain: extra,
    jsonLd: pageJsonLd(page, wikiPageUrl(slug)),
  });
}

export function renderEntityHtml(slug: string): string {
  const entity = ENTITY_CATALOG.find((e) => e.slug === slug);
  if (!entity) throw new Error(`Unknown entity: ${slug}`);

  const page: StaticWikiPage = {
    slug: 'premium-domains-for-startups',
    h1: entity.name,
    lead: entity.description,
    sections: [
      {
        heading: 'Related wiki guide',
        paragraphs: [
          `Read the full guide: ${entity.name} on The Founder Domain Playbook.`,
        ],
      },
    ],
  };

  const canonical = `https://www.your-website.com/entities/${slug}`;
  const wikiLink = `/wiki/${entity.wikiSlug}/`;

  const extra = `<p><a href="${wikiLink}">Open wiki article: ${escapeHtml(entity.wikiSlug)}</a></p>${
    entity.sameAs ? `<p><strong>Commercial resource (Saw.com):</strong> <a href="${escapeHtml(entity.sameAs)}" rel="noopener noreferrer">${escapeHtml(entity.sameAs)}</a></p>` : ''
  }`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'DefinedTerm',
        '@id': canonical,
        name: entity.name,
        description: entity.description,
        inDefinedTermSet: { '@id': 'https://www.your-website.com#knowledgebase' },
        subjectOf: { '@id': wikiWebPageId(entity.wikiSlug) },
        ...(entity.sameAs ? { sameAs: entity.sameAs } : {}),
      },
    ],
  };

  return renderPageHtml({
    page,
    canonical,
    depth: 2,
    extraMain: extra,
    jsonLd,
  });
}

export function renderAudienceHtml(slug: string, name: string, description: string): string {
  const canonical = `https://www.your-website.com/audience/${slug}`;
  const page: StaticWikiPage = {
    slug: 'startup-domain-strategy',
    h1: name,
    lead: description,
    sections: [
      {
        heading: 'Recommended starting guides',
        paragraphs: ['Founders in this audience typically begin with strategy, appraisal, and negotiation guides.'],
      },
    ],
  };

  const extra = `<ul class="topic-list">
      <li><a href="/wiki/startup-domain-strategy/">Startup Domain Strategy</a></li>
      <li><a href="/wiki/domain-appraisal-for-startups/">Domain Appraisal for Startups</a></li>
      <li><a href="/wiki/domain-negotiation/">Domain Negotiation</a></li>
    </ul>`;

  return renderPageHtml({
    page,
    canonical,
    depth: 2,
    extraMain: extra,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Audience',
          '@id': canonical,
          name,
          description,
          isPartOf: { '@id': 'https://www.your-website.com#knowledgebase' },
        },
      ],
    },
  });
}
