/* Pré-renderiza a página para HTML estático depois do build do Vite.
   Resultado: o visitante (e o Google) recebem a página pronta, sem esperar
   o JavaScript; o React apenas "hidrata" o que já está na tela. */
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const raizProjeto = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const arquivoHtml = resolve(raizProjeto, 'dist/index.html');
const bundleSsr = resolve(raizProjeto, 'dist-ssr/entry-server.js');

const { render, CONFIG } = await import(pathToFileURL(bundleSsr).href);
const html = readFileSync(arquivoHtml, 'utf-8');
const marcador = '<!--app-html-->';

if (!html.includes(marcador)) {
  throw new Error(`Marcador ${marcador} não encontrado em dist/index.html`);
}

const htmlFinal = html
  .replace(marcador, render())
  /* O domínio vive em src/config.ts; aqui ele entra nas meta tags. */
  .replaceAll('__SITE_URL__', CONFIG.SITE_URL.replace(/\/$/, ''));

writeFileSync(arquivoHtml, htmlFinal);

/* robots.txt e sitemap.xml saem do mesmo CONFIG, para o domínio nunca
   divergir do que está nas meta tags. */
const site = CONFIG.SITE_URL.replace(/\/$/, '');

writeFileSync(
  resolve(raizProjeto, 'dist/robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`,
);

writeFileSync(
  resolve(raizProjeto, 'dist/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `  <url>\n    <loc>${site}/</loc>\n    <changefreq>monthly</changefreq>\n` +
    `    <priority>1.0</priority>\n  </url>\n</urlset>\n`,
);

rmSync(resolve(raizProjeto, 'dist-ssr'), { recursive: true, force: true });

console.log('✓ Página pré-renderizada em dist/index.html');
console.log('✓ robots.txt e sitemap.xml gerados');
