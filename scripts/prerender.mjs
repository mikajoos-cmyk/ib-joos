// Erzeugt nach dem Vite-Build für jede Seite fertiges HTML samt Meta-Angaben,
// dazu sitemap.xml, robots.txt, 404.html und eine leere Hülle (app.html) für
// Detailseiten aus der Datenbank und den Verwaltungsbereich.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadEnv } from 'vite';

const DIST = 'dist';
const SSR = 'dist-ssr';
const { render, SEITEN, SITE, strukturierteDaten } = await import(
  pathToFileURL(join(process.cwd(), SSR, 'entry-server.js')).href
);

const vorlage = await readFile(join(DIST, 'index.html'), 'utf8');
for (const marke of ['<!--kopf-->', '<!--inhalt-->']) {
  if (!vorlage.includes(marke)) throw new Error(`Marke ${marke} fehlt in index.html`);
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const fuelle = (kopf, inhalt) =>
  vorlage.replace('<!--kopf-->', () => kopf).replace('<!--inhalt-->', () => inhalt);
const schreibe = async (datei, text) => {
  await mkdir(dirname(join(DIST, datei)), { recursive: true });
  await writeFile(join(DIST, datei), text);
};

// Projekte und Stellen aus der Datenbank für die Sitemap. Ohne Verbindung baut die Seite trotzdem.
const env = loadEnv('production', process.cwd(), 'VITE_');
const ids = async (tabelle) => {
  try {
    const antwort = await fetch(`${env.VITE_SUPABASE_URL}/rest/v1/${tabelle}?select=id`, {
      headers: { apikey: env.VITE_SUPABASE_ANON_KEY },
      signal: AbortSignal.timeout(8000),
    });
    if (!antwort.ok) throw new Error(`HTTP ${antwort.status}`);
    return (await antwort.json()).map((z) => z.id);
  } catch (fehler) {
    console.warn(`Sitemap: ${tabelle} nicht geladen (${fehler.message})`);
    return [];
  }
};
const [projekte, stellen] = await Promise.all([ids('projects'), ids('job_positions')]);

for (const s of SEITEN) {
  const url = SITE.url + s.pfad;
  const kopf = [
    `<title>${esc(s.titel)}</title>`,
    `<meta name="description" content="${esc(s.text)}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="de_DE" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:title" content="${esc(s.titel)}" />`,
    `<meta property="og:description" content="${esc(s.text)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE.url}/og.jpg" />`,
    `<meta property="og:image:width" content="1280" />`,
    `<meta property="og:image:height" content="672" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(strukturierteDaten(s.pfad)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
  await schreibe(s.pfad === '/' ? 'index.html' : `${s.pfad.slice(1)}/index.html`, fuelle(kopf, render(s.pfad)));
}

const huelle = `<title>${esc(SITE.name)}</title>`;
await schreibe('app.html', fuelle(huelle, ''));
await schreibe(
  '404.html',
  fuelle('<title>Seite nicht gefunden | Ingenieurbüro Joos</title>\n    <meta name="robots" content="noindex" />', render('/404'))
);

const pfade = [
  ...SEITEN.map((s) => s.pfad).filter((p) => p !== '/projekte' || projekte.length),
  ...projekte.map((id) => `/projekte/${id}`),
  ...stellen.map((id) => `/karriere/${id}`),
];
await schreibe(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pfade
    .map((p) => `  <url><loc>${SITE.url}${p}</loc></url>`)
    .join('\n')}\n</urlset>\n`
);
await schreibe('robots.txt', `User-agent: *\nDisallow: /admin\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
await rm(SSR, { recursive: true, force: true });
console.log(`${SEITEN.length} Seiten vorgerendert, ${pfade.length} Adressen in der Sitemap.`);
