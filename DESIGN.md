---
name: Confecciones del Rey
description: Kits corporativos de ropa de trabajo y calzado de seguridad, en una caja.
colors:
  navy-deep: "#0B2038"
  navy-mid: "#14304F"
  gold: "#C9A227"
  gold-bright: "#E6C257"
  hi-vis-lime: "#D4F02F"
  mist: "#F2F4F6"
  paper: "#FFFFFF"
  ink: "#14202E"
  muted-slate: "#55627A"
  tile: "#F1F2F3"
  deep-ink: "#101820"
  tape-silver: "#B7BDC4"
  tape-lime: "#CDEB2A"
typography:
  display:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.7rem, 5.9vw, 4.9rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.95rem, 4vw, 2.8rem)"
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: "-0.024em"
  title:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.018em"
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.04em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "10px"
---

# Design System: Confecciones del Rey

## Overview

**Direção de cor aprovada:** a paleta atual é mantida intacta e organizada em dois modos.

- **Light mode — Editorial papel** (`design/cores/03-editorial-papel.html`): papel e névoa dominam, navy vira tinta, dourado ganha um módulo sólido de peso e o lima fica reservado à fita e a selos técnicos.
- **Dark mode — Claro industrial** (`design/cores/01-claro-industrial.html`): navy domina cabeçalho, hero e fechamento, o corpo do catálogo permanece claro para leitura, dourado fica na ação e o lima marca fatos e alta visibilidade.
- **Descartada:** `02-escuro-premium.html` (superfície noturna total). Não usar como base de tema.

A linguagem visual nasce do EPI de campo. A fita refletiva é o motivo gráfico que costura as seções, e cada modo usa a mesma paleta com pesos diferentes.

## Colors

Paleta de EPI: navy industrial, dourado de autoridade, lima de segurança e neutros de catálogo.

### Compartilhada

- **Navy profundo** (`#0B2038`): campo escuro no dark mode (cabeçalho, hero, footer) e tinta principal no light mode.
- **Navy médio** (`#14304F`): superfície elevada sobre navy, hover de botão navy, fundo de mídia.
- **Dourado** (`#C9A227`): ação primária (fundo de CTA), módulo de destaque no light mode, autoridade.
- **Dourado claro** (`#E6C257`): hover do botão dourado; detalhe de foco no escuro.
- **Lima alta visibilidade** (`#D4F02F`): exclusivo para sinalização de segurança — selo de alta visibilidade, itens técnicos, marcadores de fato.
- **Névoa** (`#F2F4F6`): fundo de seção no light mode e corpo de catálogo no dark mode.
- **Papel** (`#FFFFFF`): cartões e superfícies de leitura.
- **Tinta** (`#14202E`): texto principal sobre claro e texto sobre dourado/lima.
- **Ardósia** (`#55627A`): texto secundário sobre claro.
- **Quadrado** (`#F1F2F3`): fundo de mídia de produto.
- **Tinta profunda** (`#101820`): texto sobre botões e módulos dourados.
- **Prata refletiva** (`#B7BDC4`) e **lima refletiva** (`#CDEB2A`): faixa de fita refletiva entre seções.

### Light mode — Editorial papel

- **Fundo**: papel `#FFFFFF` no topo e no fechamento; névoa `#F2F4F6` nas seções de catálogo.
- **Texto**: navy `#0B2038` em títulos; tinta `#14202E` no corpo; ardósia `#55627A` no secundário.
- **Ação primária**: dourado `#C9A227` com texto `#101820`; hover `#E6C257`.
- **Ação secundária**: link em navy com sublinhado; botão de cotação em navy sólido com texto branco.
- **Destaque**: módulo de kit em dourado sólido `#C9A227` com texto navy `#0B2038`.
- **Segurança**: lima `#D4F02F` apenas em selo de alta visibilidade e na fita refletiva.
- **Bordas**: `rgba(11, 32, 56, 0.14)`; raio curto de `4px` em cartões.

### Dark mode — Claro industrial

- **Fundo**: navy `#0B2038` no cabeçalho, hero e footer; névoa `#F2F4F6` no corpo do catálogo.
- **Texto sobre navy**: branco e `rgba(255, 255, 255, 0.8)` no lead; texto sobre claro em tinta `#14202E`.
- **Ação primária**: dourado `#C9A227` com texto `#101820`; hover `#E6C257`.
- **Ação secundária**: contorno branco translúcido sobre navy; botão de cotação em contorno `rgba(11, 32, 56, 0.14)` com hover dourado suave.
- **Destaque**: painel de kit em navy `#0B2038` com texto branco.
- **Segurança**: lima `#D4F02F` em marcadores de fato, selo de alta visibilidade e fita refletiva.
- **Bordas**: `rgba(11, 32, 56, 0.14)` no claro e `rgba(255, 255, 255, 0.16)` sobre navy; raio de `8px` a `10px` em cartões e mídia.

### Named Rules

**The Navy Foundation Rule.** Navy é o chão da marca. No dark mode, ancora cabeçalho, hero e footer; no light mode, vira tinta e contraste. Não remover o navy de nenhum dos modos.

**The Reflective Signal Rule.** Lima existe só como sinal de segurança ou alta visibilidade. Nunca virar cor decorativa de fundo, título ou botão comum.

**The Gold Action Rule.** Dourado é ação e autoridade: CTA primário, fio de destaque, texto de norma sobre navy ou o módulo de kit do light mode. Nunca usar dourado como corpo de texto sobre claro.

**The Tape Divider Rule.** A fita refletiva é a única divisória decorativa permitida entre seções; não substituir por ondas, brilhos ou gradientes decorativos.

## Typography

**Escolha aprovada: 3 · Institucional — Familjen Grotesk + Public Sans** (`design/tipografia/03-institucional.html`).

- **Display / Headline / Title:** Familjen Grotesk 700, com tracking de `-0.03em` no display e `-0.024em` em títulos de seção. Caráter nórdico e editorial, com traços próprios que evitam a cara de template.
- **Body / UI / Label:** Public Sans 400 para leitura e 500–700 para botões, rótulos e dados. Base institucional, legibilidade alta em fichas técnicas e normas.
- **Dados:** números tabulares (`font-variant-numeric: tabular-nums`) em códigos, tallas, calçado e especificações.
- **Autohospedagem:** WOFF2 em `public/assets/fonts/` (copiados para `site/assets/fonts/` no build) - licenças OFL em `OFL-FamiljenGrotesk.txt` e `OFL-PublicSans.txt`.
- **Substituição:** Barlow Condensed + Barlow saem do sistema. Não usar as duas famílias antigas como fallback visual.

### Hierarchy

- **Display** (Familjen Grotesk 700, `clamp(2.7rem, 5.9vw, 4.9rem)`, `0.98`, `-0.03em`): título do hero, até 16ch em telas pequenas e 13ch em desktop.
- **Headline** (Familjen Grotesk 700, `clamp(1.95rem, 4vw, 2.8rem)`, `1.03`, `-0.024em`): títulos de seção; `text-wrap: balance`.
- **Title** (Familjen Grotesk 700, `1.75rem`, `1.1`, `-0.018em`): nome de produto, kit e painel.
- **Body** (Public Sans 400, `17px`, `1.6`, medida `65–75ch`): parágrafos, descrições, listas.
- **Label / Data** (Public Sans 600, `13px`, `0.04em`, `tabular-nums`): código, tags, botões, navegação e números.

## Do's and Don'ts

### Do:

- Do usar Editorial papel como **light mode** e Claro industrial como **dark mode**.
- Do manter os valores hex exatos da paleta compartilhada em ambos os modos.
- Do garantir contraste AA: texto normal ≥ 4.5:1 e texto grande ≥ 3:1.
- Do reservar `#D4F02F` para alta visibilidade, marcadores de fato e selos técnicos.
- Do manter o corpo de catálogo claro no dark mode para leitura de fichas longas.
- Do usar Familjen Grotesk 700 para display/headline/title e Public Sans 400/600 para corpo, interface e dados.
- Do usar números tabulares em códigos, tallas e calçado.

### Don't:

- Don't usar a versão B (Escuro premium) como base de tema.
- Don't transformar lima em cor de CTA ou em fundo de seção.
- Don't introduzir novas cores fora da paleta.
- Don't aplicar sombras coloridas nem gradientes decorativos fora da fita refletiva.
- Don't usar Barlow, Barlow Condensed ou fontes de sistema como voz de display.
