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

function extractFullCleanHtmlText(relPath) {
  const normalizedRel = relPath.replace(/^\/+/, '');
  const fullPath = path.join(repoRoot, normalizedRel);
  if (!fs.existsSync(fullPath)) return '';
  let html = fs.readFileSync(fullPath, 'utf8');
  html = html.replace(/<script[\s\S]*?<\/script>/gi, ' ');
  html = html.replace(/<style[\s\S]*?<\/style>/gi, ' ');
  html = html.replace(/<nav[\s\S]*?<\/nav>/gi, ' ');
  html = html.replace(/<footer[\s\S]*?<\/footer>/gi, ' ');
  let text = html.replace(/<[^>]+>/g, ' ');
  text = decodeHtmlEntities(text);
  return text.replace(/\s+/g, ' ').trim();
}

const lines = [
  '# OFFICIAL WEBSITE SOURCE OF TRUTH (mariusmarai.com)',
  '- Official Links: Home (https://mariusmarai.com/), CV (https://mariusmarai.com/cv.html), Projects (https://mariusmarai.com/projects.html), Interactive Play (https://mariusmarai.com/interactive-play.html), Contact (https://mariusmarai.com/contact.html), Privacy Policy (https://mariusmarai.com/privacy.html), LinkedIn (https://www.linkedin.com/in/mariusmarai/).',
  '',
  '# VERIFIED CAREER TIMELINE & EXACT TENURES (STRICT ATTRIBUTION)',
  '- Oracle (Inside Sales Representative): 2007–2013 (6 years). Never confuse this with the broader 2005–2014 early career summary span.',
  '- For all other roles (Amazon, Veeam, Schneider Electric, Embassy of Portugal, etc.), strictly use the exact dates and metrics stated in the CV page content below.',
  '- AI Automation Architecture Summary (Sanitized): Marius designed and governed 36 AI-driven automation tools across 39+ global customer service sites (41,000-48,000+ employees) and 6,000+ leaders using a hybrid deterministic + AI human-in-the-loop model (separating deterministic rules/spreadsheets/VBA/APIs from AI classification and synthesis), achieving a 483x productivity multiplier and saving 286,000+ hours annually.'
];

const rootPages = ['index.html', 'cv.html', 'projects.html', 'interactive-play.html', 'contact.html', 'privacy.html'];
for (const page of rootPages) {
  const cleanText = extractFullCleanHtmlText(page);
  if (cleanText) {
    lines.push('', `# FULL PAGE CONTENT: https://mariusmarai.com/${page}`, cleanText);
  }
}

const articlesPath = path.join(repoRoot, 'blog', 'articles-index.json');
const articlesRaw = fs.readFileSync(articlesPath, 'utf8').replace(/^\uFEFF/, '');
const articles = JSON.parse(articlesRaw);

lines.push('', `# PUBLISHED BLOG ARTICLES - FULL CONTENT (ALL 6 LANGUAGES - ${articles.length} ARTICLES)`);
let fullArticlesCount = 0;

for (const art of articles) {
  const fullBody = extractFullCleanHtmlText(art.url);
  if (fullBody) {
    fullArticlesCount++;
    lines.push(
      '',
      `## ARTICLE [${String(art.lang).toUpperCase()}] [${art.category}] ${art.title} | URL: https://mariusmarai.com${art.url}`,
      fullBody
    );
  } else {
    lines.push(
      `- [${String(art.lang).toUpperCase()}] [${art.category}] ${art.title} -> https://mariusmarai.com${art.url} | Summary: ${art.excerpt}`
    );
  }
}

const rawKb = lines.join('\n') + '\n';
const escapedKb = rawKb.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
const outPath = path.join(__dirname, 'src', 'knowledge.js');
fs.writeFileSync(outPath, `export const KNOWLEDGE_BASE = \`${escapedKb}\`;\n`, 'utf8');
console.log(`OK: knowledge.js generated (${rootPages.length} root pages + ${fullArticlesCount}/${articles.length} full articles, ${(rawKb.length / 1024).toFixed(1)} KB).`);