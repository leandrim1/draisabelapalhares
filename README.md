# Site da Dra. Isabela Palhares

Landing page de página única da Dra. Isabela Palhares, cirurgiã-dentista em
Patos de Minas — MG, com foco em estética dental (clareamento e facetas em
resina composta). Substitui o site anterior feito no Canva.

Feito em **React + TypeScript + Vite**, com pré-renderização para HTML estático
no build (bom para SEO e para o primeiro carregamento).

---

## ⚠️ Antes de publicar — o que falta preencher

Tudo o que precisa de ajuste está em **`src/config.ts`**:

| Campo | Situação | O que fazer |
|---|---|---|
| `WHATSAPP_NUMBER` | **Pendente** | Trocar `55XXXXXXXXXXX` pelo número real, só com dígitos e código do país. Ex.: `(34) 99999-9999` → `5534999999999`. Enquanto estiver com `X`, nenhum botão de WhatsApp funciona. |
| `CRO` | **Confirmar** | Está como `CRO-MG 66094`, valor retirado da bio do Instagram e da marca-d'água das fotos. Confirme que está correto. |
| `INSTAGRAM_URL` | **Pendente** | Colocar a URL completa do perfil. Enquanto estiver `'#'`, o ícone do Instagram fica escondido no site (nada quebra). |
| `SITE_URL` | **Confirmar** | Domínio final. Alimenta as meta tags de compartilhamento, o `canonical`, o `robots.txt` e o `sitemap.xml`. |

Além disso: **confirmar a autorização de uso de imagem** dos pacientes das três
fotos da seção Resultados (ver `src/content.ts`).

---

## Como rodar

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

```bash
npm run preview
```

O `build` gera a pasta `dist/` pronta para hospedagem estática.

## Deploy na Vercel

O `vercel.json` já está configurado (`npm run build` → `dist/`). Basta importar
o repositório na Vercel; nenhuma variável de ambiente é necessária.

## Estrutura

```
index.html              meta tags, SEO, fontes e ícones
src/
  config.ts             ← ÚNICO arquivo a editar para publicar
  content.ts            todos os textos e dados do site
  App.tsx               ordem das seções
  components/           uma seção por arquivo
  hooks/                animação ao rolar e destaque do menu
  styles/global.css     folha de estilo (mobile-first)
scripts/prerender.mjs   gera o HTML estático, robots.txt e sitemap.xml
public/assets/img/      imagens otimizadas em WebP + monograma PNG
```

## Decisões que valem registrar

- **Contraste:** o rosé da identidade (`#B58A86`) alcança só 2,6:1 sobre o
  creme e reprovaria no critério AA. Ele segue como cor decorativa, e os textos
  usam `--rose-texto` (`#7E4D49`, 5,99:1) e `--rose-claro` (`#D8BBB6`) nos
  fundos escuros.
- **Sem JavaScript:** o conteúdo é pré-renderizado e as animações de entrada só
  escondem blocos quando o JS está ativo — a página continua legível de todo
  modo.
- **Publicidade odontológica:** os textos seguem o Código de Ética do CFO —
  sem promessa de resultado, sem preço ou promoção, sem depoimentos e sem
  linguagem sensacionalista.

## Verificações feitas

Lighthouse (mobile, build de produção): desempenho 95 · acessibilidade 100 ·
boas práticas 100 · SEO 100. Testado em 375px, 768px e 1280px, com navegação
por teclado no menu, no acordeão e no lightbox.
