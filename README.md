# Confecciones del Rey — sitio 2026

Rediseño del sitio corporativo: home de una página + demo del Zapato AX2 ActiveX.

## Stack

- Vite 8 + React 19 + TypeScript
- Tailwind CSS v4
- Radix UI (patrones shadcn/ReUI) para Dialog, Tabs y Accordion
- Componentes propios inspirados en MagicUI: `TextAnimate`, `NumberTicker`, `MagicCard`, `BorderBeam`
- Motion instalado para animaciones de entrada (`TextAnimate`)

## Comandos

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build      # gera o site estático em site/
npm run preview    # serve o build em http://localhost:4173
```

O deploy é o conteúdo de `site/`:
- `/` — home
- `/demo/zapato-ax2/` — página da vista 360

## Estrutura

```
index.html                  entrada Vite da home
demo/zapato-ax2/index.html  entrada Vite da vista 360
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
  _headers                  cache para hospedagem estática
```

## Design

- Produto: `PRODUCT.md`
- Sistema visual: `DESIGN.md`
- Arquivo Pen: `design/confecciones-del-rey.pen`
- Prévias: `design/preview/`
- Referências e recomendações: `referencias-visuais/`

## Tema

O tema inicial segue o sistema operacional. O botão no cabeçalho alterna entre:

- **Light mode**: Editorial papel
- **Dark mode**: Claro industrial

A escolha fica salva em `localStorage` (`cdr-theme`).

## Vista 360

A página `/demo/zapato-ax2/` apresenta o Zapato AX2 ActiveX em uma vista 360 interativa com oito imagens em `public/assets/3d/360_images/`, na ordem `0° → 45° → 90° → 135° → 180° → 225° → 270° → 315°`. Arraste na horizontal, use as setas ou as teclas direcionais para girar. A rotação automática pausa após a primeira interação e respeita `prefers-reduced-motion`.

## Modais

Cotação (`QuoteDialog`) e menu mobile (`Header`) usam Radix Dialog com:
- foco preso dentro do modal e retorno ao acionador ao fechar;
- `Escape` para fechar;
- fundo com `backdrop-filter: blur(12px)` e overlay escuro;
- link direto para abrir a cotização: `/?cotizar=1`.
