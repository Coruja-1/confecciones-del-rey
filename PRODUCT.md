# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

- Vite 8 + React 19 + TypeScript, com build estático em `site/`.
- GitHub Pages: demo pública em `https://coruja-1.github.io/confecciones-del-rey/`, publicada por `.github/workflows/pages.yml` sob o base path `/confecciones-del-rey/`.
- Tailwind CSS v4, Radix UI, Motion, Embla Carousel e Lenis.
- Fontes self-hosted em `public/assets/fonts/` (Familjen Grotesk + Public Sans, licenças OFL).
- Imagens WebP/JPG com múltiplas larguras em `public/assets/img/` e `public/assets/3d/`.

## Users

Empresas no Chile — Operações, Compras, RRHH e SST — que precisam padronizar uniformes por cargo e por talla para equipes de terreno, manutenção, construção, aseo, guardias, hospitais, colégios, clubes e zonas pagas. O comprador avalia fornecedores, monta shortlist para licitações e precisa de uma cotização por kit ou por produto sem atrito.

## Product Purpose

A Confecciones del Rey arma e entrega kits corporativos completos de roupa de trabalho e calçado de segurança por cargo e por talla, com o logo da empresa bordado no peito incluído, em caixas individuais prontas para repartir. O site existe para transformar esse comprador B2B em uma cotização qualificada (WhatsApp ou e-mail), mostrando catálogo, kits de referência, normas e condições.

## Positioning

"Uniforme completo, em uma caixa": o kit por cargo e talla com bordado corporativo incluído, tallas S a 5XL, calçado 34 a 47, entrega em caixa identificada e despacho para todo o Chile. Feito no Chile.

## Operating Context

- Compradores comparam três fornecedores antes de pedir amostras ou fechar pedido.
- O catálogo oficial é de 2026: 14 produtos em linhas (poleras, polos, manga longa refletiva, linha térmica, calças, calçados de segurança, cortaventos).
- Os kits de referência por área (Zonas pagas, Mantenimiento, Conductores, Hospitales, Colegios, Clubes deportivos, Construcción, Aseo en general, Guardias) combinam itens reais do catálogo.
- Provas técnicas citadas nas fichas: certificação ISP 6016, CE EN ISO 20345:2022+A1:2024, ASTM F2413-24, NCh 3254:2011, ANSI Class 3, UPF50+ e composições de tecido.
- Canais de contato reais: WhatsApp +56 9 8604 6376 e ventascorporativo@confeccionesdelrey.cl.
- Estado de publicação: o domínio `confeccionesdelrey.cl` ainda aponta para o site anterior; a versão nova está no ar apenas como demo no GitHub Pages.
- Materiais de apoio atuais: `src/data/catalog.ts` (produtos), `src/data/content.ts` (áreas, normas, contato), `docs/audits/2026-12-29-confecciones-del-rey.md` (auditoria do site anterior) e `design/`.

## Capabilities and Constraints

- Home de uma página em React com seções: Hero, Featured, Kit, PRO360, Áreas, Benefícios, Catálogo, Normas e Contato.
- Formulário de cotização (RFQ) em `src/components/QuoteDialog.tsx`: dados da empresa, área, data, observações e produtos com quantidade por talla. Monta uma mensagem única para WhatsApp, e-mail ou cópia; nenhum dado é enviado a servidor próprio.
- Cada produto do catálogo e o kit PRO360 abrem o RFQ já com o item selecionado. Link direto: `/?cotizar=1` (no Pages: `/confecciones-del-rey/?cotizar=1`).
- Vista 360 do Zapato AX2 ActiveX em `/demo/zapato-ax2/` (no Pages: `/confecciones-del-rey/demo/zapato-ax2/`) com oito imagens em `public/assets/3d/360_images/` (arraste, setas, teclado).
- Dois temas persistidos em `localStorage` (`cdr-theme`): light "Editorial papel" e dark "Claro industrial".
- Tamanhos de roupa S a 5XL; calçado 34 a 47 (EU).
- Catálogo com preço sob cotização: valores, prazo, pedido mínimo e garantia não estão definidos no material atual.
- Textos e alegações técnicas devem refletir as fichas existentes; nada de certificação, número ou cliente inventado.

## Brand Commitments

- Nome: Confecciones del Rey.
- Promessa: uniforme completo em uma caixa, com bordado incluído.
- Foto real da caixa com a marca.
- Motivo da fita refletiva (divisórias `.refl`).
- Paleta: navy `#0B2038`, navy2 `#14304F`, dourado `#C9A227`/`#E6C257`, lime de alta visibilidade `#D4F02F`, neutros claros.
- Tipografia: Familjen Grotesk (display/títulos) + Public Sans (texto/UI/dados), conforme `DESIGN.md`.
- Tom direto, em espanhol chileno, focado em operação e prova técnica.

## Evidence on Hand

- Fotos reais de produtos e da caixa: `public/assets/img/` (ex.: `caja-960.webp`, `zap_ax2-440.webp`, `polo_ml-440.webp`).
- Modelo e frames da vista 360: `public/assets/3d/`.
- Auditoria e crítica do site anterior: `docs/audits/2026-12-29-confecciones-del-rey.md` e `.impeccable/critique/2026-12-29T15-00-40Z__confeccionesdelrey-cl.md`.
- Ausências deliberadas: depoimentos de clientes, preços, prazos, RUT/endereço e volume de operação não constam no material.

## Product Principles

- **Kit antes de peça solta:** a unidade de compra é o uniforme completo por cargo e talla.
- **Prova técnica visível:** norma, tecido e certificação devem estar na ficha e ligados ao produto.
- **Cotização sem atrito:** cada produto, kit ou área leva a uma cotização pré-preenchida.
- **Linguagem de campo e de escritório:** clareza de EPI para quem opera, prova de fornecedor para quem compra.

## Accessibility & Inclusion

- Alvo de trabalho: WCAG 2.2 AA, contraste de texto e foco por teclado em ambos os temas.
- O build novo usa skip link, foco preso em diálogos Radix, `prefers-reduced-motion` e rótulos visíveis para cores e contato.
- A auditoria do site anterior registra pendências que ainda dependem de dados do cliente: identidade legal, condições comerciais, fichas/certificados e metadados sociais.
