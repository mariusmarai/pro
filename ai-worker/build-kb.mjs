import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

function decodeHtmlEntities(str) {
  return str
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

function extractCleanHtmlText(relPath, mainOnly = false, maxChars = 0) {
  const normalizedRel = relPath.replace(/^\/+/, '');
  const fullPath = path.join(repoRoot, normalizedRel);
  if (!fs.existsSync(fullPath)) return '';
  let html = fs.readFileSync(fullPath, 'utf8');

  if (mainOnly) {
    const mainMatch = html.match(/<main[\s\S]*?<\/main>/i) || html.match(/<article[\s\S]*?<\/article>/i);
    if (mainMatch) html = mainMatch[0];
  }

  html = html.replace(/<script[\s\S]*?<\/script>/gi, ' ');
  html = html.replace(/<style[\s\S]*?<\/style>/gi, ' ');
  html = html.replace(/<nav[\s\S]*?<\/nav>/gi, ' ');
  html = html.replace(/<header[\s\S]*?<\/header>/gi, ' ');
  html = html.replace(/<footer[\s\S]*?<\/footer>/gi, ' ');

  let text = html.replace(/<[^>]+>/g, ' ');
  text = decodeHtmlEntities(text).replace(/\s+/g, ' ').trim();

  if (maxChars > 0 && text.length > maxChars) {
    text = text.slice(0, maxChars).replace(/\s+\S*$/, '') + '...';
  }
  return text;
}

const lines = [
  '# OFFICIAL WEBSITE SOURCE OF TRUTH (mariusmarai.com)',
  '- Official Links: Home (https://mariusmarai.com/), CV (https://mariusmarai.com/cv.html), Projects (https://mariusmarai.com/projects.html), Interactive Play (https://mariusmarai.com/interactive-play.html), Contact (https://mariusmarai.com/contact.html), Privacy Policy (https://mariusmarai.com/privacy.html), Blog EN (https://mariusmarai.com/blog/en/), Blog RO (https://mariusmarai.com/blog/ro/), Blog FR (https://mariusmarai.com/blog/fr/), Blog ES (https://mariusmarai.com/blog/es/), Blog IT (https://mariusmarai.com/blog/it/), Blog PT (https://mariusmarai.com/blog/pt/), LinkedIn Profile (https://www.linkedin.com/in/marius-marai), mariusmarAI LinkedIn Newsletter (https://www.linkedin.com/newsletters/mariusmarai-7537429602286067712/).',
  '',
  '# PLATFORM IDENTITY, BLOG ARCHIVES & SIMILAR ARTICLES (VISITOR-FACING FAQ — DO NOT EXPOSE INTERNAL CODE OR FIELD NAMES)',
  '- Marius Marai vs. mariusmarAI: Marius Marai is the person and executive leader (20+ years in sales and 14+ years in global operations and commercial transformation leadership, personal LinkedIn profile: https://www.linkedin.com/in/marius-marai). mariusmarAI is his personal multilingual portfolio and blog across six languages (English, Spanish, French, Italian, Portuguese, and Romanian on https://mariusmarai.com), the associated LinkedIn newsletter (https://www.linkedin.com/newsletters/mariusmarai-7537429602286067712/), and this AI assistant. It is not a commercial consultancy or agency and does not sell commercial services through the website.',
  '- Blog Archives: Located at the bottom of the main blog index page in each language (e.g., https://mariusmarai.com/blog/en/, https://mariusmarai.com/blog/ro/, https://mariusmarai.com/blog/fr/, https://mariusmarai.com/blog/es/, https://mariusmarai.com/blog/it/, https://mariusmarai.com/blog/pt/), organized chronologically by year and month. The archives hold older articles or articles whose immediate relevance is considered outdated by Marius Marai, kept available for historical reference while current articles stay in the main blog feed. Never mention internal JSON keys, HTML IDs, or technical flags when explaining archives.',
  '- Similar Articles: Displayed near the bottom of an article page (just before the newsletter block) to recommend other active articles in the same language and from the exact same topic category. Archived articles are excluded from Similar Articles, and no unrelated categories are mixed in; if there are no other active articles in the same category, the section stays hidden. Recommendations load two at a time initially, with options to load more step by step or show all remaining matches in that category. Never mention internal script names, field names, or DOM selectors.',
  '',
  '# VERIFIED CAREER TIMELINE, QUOTA & TURNAROUND NUANCES (STRICT ATTRIBUTION)',
  '- Oracle (Inside Sales Representative / Direct Sales "Hunter"): 2007–2013 (6 years). Sustained 125% individual quota attainment across Brazil, France, Italy, and Portugal; strategic deals up to $1.7M and 50% onboarding time reduction. Never confuse with the broader 2005–2014 early career summary span.',
  '- Veeam Software (Inside Sales Senior Operations Manager, Aug 2019 – May 2020, France & Africa, 60+ employees across Enterprise, Channel/Partner, B2B & Consumer): Reversed a chronic performance deficit within 60 days — lifting attainment from 75% to 95%, then sustaining 100%+ against a $60M+ monthly ($720M+ annual) quota through structural redesign, forecast governance, and leadership coaching.',
  '- Schneider Electric (Jan 2014 – Aug 2019, Global, 40+ professionals across 3 continents & 6 verticals): Scaled consistent overachievement against a $60M+ annual quota while cutting operating costs by 40% (hard savings).',
  '- Amazon roles: May 2020 – Oct 2021 (Bucharest, Romania, 600+ employees — 75% response time cut, 60% YoY cost savings at 100% financial accuracy, 15% manager reporting workload reduction, 200%+ associate participation/morale surge); Oct 2021 – July 2025 (EMEA & LATAM multi-country strategic operations oversight across Belgium, Colombia, Costa Rica, France, Italy, Romania, Spain; 1.2K+ communication channels consolidated into 4 governance pillars); July 2025 – 2026 (Global, 39 sites, 48K+ employees; 36 tailored AI agents for 6K+ leaders and 6 Excel automation tools achieving a 483x speed multiplier at 99.8% efficiency).',
  '- Early Career Foundation: SeCoGlob (Inside Sales Operations Manager, 2006–2007, 4 European markets, +75% turnover) and Embassy of Portugal in Bucharest (Diplomatic Consultant, 2005–2006).'
];

const rootPages = ['index.html', 'cv.html', 'projects.html', 'interactive-play.html', 'contact.html', 'privacy.html'];
for (const page of rootPages) {
  const cleanText = extractCleanHtmlText(page, true, 0);
  if (cleanText) {
    lines.push('', `# FULL PAGE CONTENT: https://mariusmarai.com/${page}`, cleanText);
  }
}

const articlesPath = path.join(repoRoot, 'blog', 'articles-index.json');
const articlesRaw = fs.readFileSync(articlesPath, 'utf8').replace(/^\uFEFF/, '');
const parsedArticles = JSON.parse(articlesRaw);
const articles = Array.isArray(parsedArticles)
? parsedArticles
: (Array.isArray(parsedArticles?.value) ? parsedArticles.value : []);

lines.push('', `# PUBLISHED BLOG ARTICLES INDEX & KEY EXCERPTS (ALL 6 LANGUAGES - ${articles.length} ARTICLES)`);
let fullArticlesCount = 0;

for (const art of articles) {
  const artUrl = art.url || `/blog/${art.lang}/${art.file}`;
  const cleanBody = extractCleanHtmlText(artUrl, true, 650);
  if (cleanBody) fullArticlesCount++;
  lines.push(
    `- [${String(art.lang).toUpperCase()}] [${art.category}] ${art.title} -> https://mariusmarai.com${artUrl} | Summary: ${art.excerpt}${cleanBody ? ` | Key Content: ${cleanBody}` : ''}`
  );
}

const rawKb = lines.join('\n') + '\n';
const escapedKb = rawKb.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
const outPath = path.join(__dirname, 'src', 'knowledge.js');
fs.writeFileSync(outPath, `export const KNOWLEDGE_BASE = \`${escapedKb}\`;\n`, 'utf8');
console.log(`OK: knowledge.js generated (${rootPages.length} root pages + ${fullArticlesCount}/${articles.length} articles, ${(rawKb.length / 1024).toFixed(1)} KB).`);