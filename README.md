# Confecciones del Rey — sitio 2026

Rediseño del sitio corporativo: home de una página + demo del Zapato AX2 ActiveX.

## Demo publicada

Demo en vivo en GitHub Pages: **https://coruja-1.github.io/confecciones-del-rey/**

Es una demo pública; `confeccionesdelrey.cl` sigue apuntando al sitio anterior. El build se publica bajo el path de proyecto `/confecciones-del-rey/` (ver [Deploy](#deploy)).

## Stack

- Vite 8 + React 19 + TypeScript
- Tailwind CSS v4
- Radix UI (patrones shadcn/ReUI) para Dialog, Tabs y Accordion
- Componentes propios inspirados en MagicUI: `TextAnimate`, `NumberTicker`, `MagicCard`, `BorderBeam`
- Motion instalado para animaciones de entrada (`TextAnimate`)

## Comandos

```bash
npm install
npm run dev        # http://localhost:5173/confecciones-del-rey/
npm run typecheck
npm run build      # gera o site estático em site/
npm run preview    # serve o build em http://localhost:4173/confecciones-del-rey/
```

## Deploy

O build em `site/` roda com `base: '/confecciones-del-rey/'` (definido em `vite.config.ts`). O GitHub Actions em `.github/workflows/pages.yml` publica `site/` no GitHub Pages a cada push em `main` (ou por `workflow_dispatch`).

- Home publicada: `/confecciones-del-rey/`
- Vista 360 publicada: `/confecciones-del-rey/demo/zapato-ax2/`
- Link direto de cotização: `/confecciones-del-rey/?cotizar=1`
- Como os caminhos são absolutos, `withBase()` e `asset()` em `src/lib/utils.ts` montam links e assets com `import.meta.env.BASE_URL`. Em novo HTML/JS, não volte a usar strings fixas começando com `/assets/`, `/demo/` ou `/#`.

O arquivo `public/_headers` é para hospedagens estilo Netlify/Cloudflare Pages; o GitHub Pages não o utiliza.

## Estrutura

```
index.html                  entrada Vite da home
demo/zapato-ax2/index.html  entrada Vite da vista 360
.github/workflows/pages.yml deploy automático no GitHub Pages
src/
  App.tsx                   composição da home
  DemoPage.tsx              página da vista 360
  styles.css                tokens, fontes e componentes
  data/catalog.ts           catálogo 2026 extraído e corrigido
  data/content.ts           áreas, kits, normas e contatos
  components/               seções, Header, Footer, QuoteDialog
  components/magic/         wrappers Motion/MagicUI
  components/ui/            primitivos (Accordion)
  lib/theme.ts              tema claro/escuro persistido
  lib/quote-context.tsx     contexto global do RFQ
public/
  assets/img/               fotos reais do acervo
  assets/fonts/             Familjen Grotesk + Public Sans (WOFF2 + OFL)
  assets/3d/                modelo GLB e materiais do modelo
  _headers                  cache para hospedagens estáticas (ignorado pelo GitHub Pages)
```

## Design

- Produto: `PRODUCT.md`
- Sistema visual: `DESIGN.md`
- Arquivo Pen: `design/confecciones-del-rey.pen`
- Prévias: `design/preview/`

## Tema

O tema inicial segue o sistema operacional. O botão no cabeçalho alterna entre:

- **Light mode**: Editorial papel
- **Dark mode**: Claro industrial

A escolha fica salva em `localStorage` (`cdr-theme`).

## Vista 360

A página `/demo/zapato-ax2/` (no Pages: `/confecciones-del-rey/demo/zapato-ax2/`) apresenta o Zapato AX2 ActiveX em uma vista 360 interativa com oito imagens em `public/assets/3d/360_images/`, na ordem `0° → 45° → 90° → 135° → 180° → 225° → 270° → 315°`. Arraste na horizontal, use as setas ou as teclas direcionais para girar. A rotação automática pausa após a primeira interação e respeita `prefers-reduced-motion`.

## Modais

Cotação (`QuoteDialog`) e menu mobile (`Header`) usam Radix Dialog com:
- foco preso dentro do modal e retorno ao acionador ao fechar;
- `Escape` para fechar;
- fundo com `backdrop-filter: blur(12px)` e overlay escuro;
- link direto para abrir a cotização: `/?cotizar=1` (no Pages: `/confecciones-del-rey/?cotizar=1`).
