/* Pré-renderiza a página para HTML estático depois do build do Vite.
   Resultado: o visitante (e o Google) recebem a página pronta, sem esperar
   o JavaScript; o React apenas "hidrata" o que já está na tela.

   Aqui também se resolve o endereço final do site, que entra no canonical,
   nas tags de compartilhamento, nos dados estruturados e no sitemap. */
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const raizProjeto = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const arquivoHtml = resolve(raizProjeto, 'dist/index.html');
const bundleSsr = resolve(raizProjeto, 'dist-ssr/entry-server.js');

const { render, CONFIG, construirSchema } = await import(pathToFileURL(bundleSsr).href);

/* De onde vem o endereço do site, em ordem de preferência:
   1. o que estiver em src/config.ts (quando houver domínio próprio);
   2. o domínio de produção do projeto na Vercel, estável entre publicações;
   3. a URL desta publicação específica na Vercel;
   4. nenhum: aí o HTML sai sem as tags que exigem endereço completo, em vez
      de apontar para um endereço que não existe. */
function resolverEndereco() {
  const doConfig = (CONFIG.SITE_URL ?? '').trim();
  if (doConfig) return { url: doConfig.replace(/\/$/, ''), origem: 'src/config.ts' };

  const daVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (daVercel) {
    const limpo = daVercel.trim().replace(/^https?:\/\//, '').replace(/\/$/, '');
    const origem = process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? 'VERCEL_PROJECT_PRODUCTION_URL'
      : 'VERCEL_URL';
    return { url: `https://${limpo}`, origem };
  }

  return { url: '', origem: 'nenhuma' };
}

const { url: site, origem } = resolverEndereco();
const html = readFileSync(arquivoHtml, 'utf-8');
const marcador = '<!--app-html-->';

if (!html.includes(marcador)) {
  throw new Error(`Marcador ${marcador} não encontrado em dist/index.html`);
}

let saida = html.replace(marcador, render());

/* Dados estruturados: vão para o <head>, fora do JavaScript do cliente. */
const schema = JSON.stringify(construirSchema(site));
saida = saida.replace(
  '<!--schema-->',
  `<script type="application/ld+json">${schema}</script>`,
);

const blocoAbsoluto = /\n?[ \t]*<!-- url-absoluta:inicio[\s\S]*?url-absoluta:fim -->/;

if (site) {
  saida = saida
    .replace(/\n?[ \t]*<!-- url-absoluta:inicio[^>]*-->/, '')
    .replace(/\n?[ \t]*<!-- url-absoluta:fim -->/, '')
    .replaceAll('__SITE_URL__', site);

  writeFileSync(
    resolve(raizProjeto, 'dist/robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`,
  );
  writeFileSync(
    resolve(raizProjeto, 'dist/sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      `  <url>\n    <loc>${site}/</loc>\n    <changefreq>monthly</changefreq>\n` +
      '    <priority>1.0</priority>\n  </url>\n</urlset>\n',
  );

  console.log(`Endereço do site: ${site} (origem: ${origem})`);
  console.log('robots.txt e sitemap.xml gerados');
} else {
  /* Sem endereço conhecido, o bloco inteiro sai. Canonical precisa ser
     endereço completo para valer; na falta dele, não ter canonical é melhor
     do que ter um inválido, porque o Google usa a própria URL da página. O
     sitemap também exige endereços completos, então não é gerado. */
  saida = saida.replace(blocoAbsoluto, '');

  writeFileSync(resolve(raizProjeto, 'dist/robots.txt'), 'User-agent: *\nAllow: /\n');
  rmSync(resolve(raizProjeto, 'dist/sitemap.xml'), { force: true });

  console.log('Endereço do site: não definido.');
  console.log('  sem canonical, sem tags de compartilhamento e sem sitemap.');
  console.log('  Na Vercel o endereço é detectado sozinho durante o build.');
}

writeFileSync(arquivoHtml, saida);
rmSync(resolve(raizProjeto, 'dist-ssr'), { recursive: true, force: true });

console.log('Página pré-renderizada em dist/index.html');
