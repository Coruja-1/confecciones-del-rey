---
target: "https://confeccionesdelrey.cl/ — auditoria visual do site inteiro"
p3_count: 9
url: "https://confeccionesdelrey.cl/"
pr: 
title: "Confecciones del Rey — Kits corporativos y ropa de trabajo en Chile"
total_score: 20
max_score: 36
na_heuristics: 9
p0_count: 0
p1_count: 3
p2_count: 21
heuristics: [{"n":1,"score":2},{"n":2,"score":3},{"n":3,"score":3},{"n":4,"score":2},{"n":5,"score":2},{"n":6,"score":2},{"n":7,"score":2},{"n":8,"score":2},{"n":10,"score":2}]
target_identity: "url:https://confeccionesdelrey.cl/"
timestamp: 2026-12-29T15-00-40Z
slug: confeccionesdelrey-cl
---
## Confecciones del Rey: crítica de design

### A versão curta
O site tem identidade própria: a promessa do uniforme completo em caixa, a foto real do kit, as faixas de tecido refletivo e a paleta azul-marinho/dourado/verde-limão falam de EPI e trabalho de campo, não de template genérico. A espinha explicativa também funciona: processo em 4 passos, 9 kits por área, 14 produtos e normas ligadas a produtos. O problema é que a página promete um serviço B2B e não fecha a compra: o primeiro paint espera um HTML de 1 MB, nenhum produto tem cotação própria, o pôster PRO360 contradiz a página e o catálogo vira um fluxo de até 14.172 px no celular. A maior oportunidade é transformar catálogo e áreas em caminhos de orçamento por produto, com dados consistentes e provas para licitação, sem perder a linguagem visual de EPI que já funciona.

### Parece feito para Confecciones del Rey?
Sim, e não é trocável. A promessa “uniforme completo, en una caja”, a foto da caixa com a marca, o motivo de fita refletiva (`.refl`), a paleta navy/dourado/hi-vis e as seções fiéis ao catálogo (cargo, geólogo, S16/AX2, ISP, 5XL, PRO360) pertencem a um fornecedor chileno de kits corporativos e EPI. As partes genéricas são a grade de cards brancos do catálogo e o herói navy/dourado; só o catálogo poderia sair de qualquer loja de uniformes. Trocar a marca exigiria reescrever quase todo o texto, as imagens e a tabela de normas.

O scan automático rodou a página em `1280x800` e `390x844` e reportou 35 achados no desktop e 23 no celular. Concordou com a revisão de design no título gigante do herói (`h1` de 80 px) e adicionou avisos de quebra de texto (palavras órfãs e títulos desequilibrados, tratados em Polimento) e a barra lateral verde-limão nas cinco linhas do kit PRO360. Falsos positivos: as faixas repetidas atribuídas ao `body` (o fundo do body não tem gradiente; as faixas são a fita refletiva funcional em `.refl` e o listrado diagonal sutil do herói) e um desalinhamento de 15 px no chip “Qué es un kit” (são os 14 px de padding + 1 px de borda dentro do próprio chip; a borda externa alinha com o `h1`). Medições de alinhamento e óptica fora isso: zero achados. O overlay no navegador não carregou porque o navegador embutido negou acesso à rede local (loopback); a página não tem CSP nem scripts, então não houve console de runtime para ler.

### O que funciona
- **Linguagem visual nativa de EPI.** Divisórias `.refl` que imitam fita refletiva, acento verde-limão de alta visibilidade, navy/dourado, Barlow Condensed no display e a foto real da caixa com a marca fazem segurança do trabalho ficar legível de imediato.
- **Espinha explicativa clara.** O processo de 4 passos (definir cargo → montar kit por talla → bordar logo → entregar em caixa com data), os 9 kits de referência com miniaturas, a quebra do PRO360 em 5 partes e a tabela de normas dizem o que o comprador precisa ouvir, em espanhol chileno direto (“sin prendas sueltas en la bodega”, “S a 5XL”, “34 a 47”).
- **Base de acessibilidade competente.** Contraste de texto passa em AA em todos os pares testados (corpo 15,78:1 no escuro / 14,93:1 no claro; texto apagado 8,24:1 / 5,58:1; CTA dourado 7,40:1; o mais fraco, `.cm-wa .k`, 4,71:1), landmarks semânticos, um `h1` e headings em ordem, rótulos `role="img"`, `:focus-visible` no tema escuro, `prefers-reduced-motion`, âncora com `scroll-padding-top: 112px` e alvos de 56 px na barra mobile.

### Corrigir primeiro (3)

**A página fica em branco até baixar um HTML de 1,03 MB**
O documento tem 1.439.802 bytes, e 17 JPEGs em base64 somam 1.044.506 bytes — 96,7% do HTML, sem `<img>`, sem `lazy` e com `Cache-Control: max-age=0`. Em Slow 4G (390×844) o primeiro conteúdo aparece em 5.512 ms, o response end em 5.412 ms e o load em 6.154 ms.
Fix: trocar as imagens por `<img>`/`<picture>` com WebP/AVIF, `srcset`, dimensões e `loading="lazy"` no catálogo/áreas e eager + preload no herói; separar o CSS inline, manter crítico inline e cachear ativos com hash; alvo de primeiro paint < 1,5 s e < 400 KB no primeiro carregamento.
Where: `<head><style>` e regras `.im-*`; documento inteiro.

**Nenhum produto ou kit tem caminho de cotação próprio**
Todos os links de orçamento são genéricos: os quatro links de WhatsApp levam o mesmo texto, sem produto, código, talla ou quantidade; o `mailto:` só acrescenta “Empresa:”; o “Cotizar” do cabeçalho salta direto para o WhatsApp sem dizer isso; não existe formulário na página. Num notebook corporativo sem WhatsApp Web nem cliente de e-mail, o comprador fica sem caminho; para citar um produto, precisa memorizar o nome em até 14.172 px de rolagem.
Fix: adicionar “Cotizar este producto” em cada card com produto e código pré-preenchidos; criar um formulário leve de RFQ (empresa, contato, área, produtos com quantidade por talla, data e observações) que monte uma mensagem única de WhatsApp/e-mail e ofereça copiar e colar; completar os pré-preenchimentos e avisar quando o link abre fora do site.
Where: `#catalogo`, `#areas`, `#pro360`, `#beneficios`, `#kits` (todos com zero links/botões); `.btn` do cabeçalho; `#contacto .cm`; `.quick a`.

**O pôster PRO360 contradiz a página em contato, itens e certificações**
O pôster imprime `www.confecciondelrey.cl` (sem “es”), que resolve para outra página ativa de 7 KB; mostra WhatsApp `+56974264799` contra `+56 9 8604 6376` em todos os CTAs; diz “PACK CORPORATIVO · 6 PRENDAS” contra 5 itens em `.parts`; exibe selos OEKO-TEX, SGS, ISO 9001 e ChileCompra sem explicação, com microtexto corrompido (“IDO STRNOATB”) e ilegível no tamanho renderizado.
Fix: substituir o pôster raster por uma ficha em HTML com fotos reais dos produtos ou corrigir a imagem: domínio e telefone certos, contagem igual à lista, remover selos sem contexto e microtexto; manter todas as alegações em texto acessível.
Where: `#pro360 .pro-img.im-pro360` (imagem 1300×1146 exibida a ~528 px no desktop / 350 px no celular).

### Vale corrigir (21)

**Catálogo vira um fluxo de até 14.172 px sem índice nem filtro**
São 14 cards em seis linhas, todos expandidos; a seção mede 9.044 px no desktop e 14.172 px no celular (57% da página de 24.967 px, ~17 telas). `.pgrid` fica em 2 colunas mesmo no desktop, então o primeiro nome de produto aparece ~1.000 px abaixo do topo depois de clicar em “Catálogo 2026”; não há âncoras, filtros nem índice, e a regra `.pgrid.three` (≥1000 px) existe sem uso.
Fix: usar `.pgrid.three` em ≥1000 px, limitar a altura da imagem (ex.: `max-height:280px` ou 4:3), adicionar índice sticky/inline com contagem e saltos, recolher especificações secundárias atrás de “Ver ficha técnica” e considerar linhas colapsáveis; alvo de catálogo ≤4.000 px no celular.
Where: `#catalogo`, `.pgrid`, os seis grupos `.line`.

**O título de seis linhas empurra os CTAs do herói para baixo da dobra**
Em 1280/1366 px o `h1` tem 80 px/86,4 px e quebra em 6 linhas (caixa 471×518 px, com “Cada” e “uniforme” sozinhos); `.hero-actions` fica em y=806, abaixo da dobra em 1366×768 e 1280×800. No celular (390×844) o `h1` mede 269 px de altura em 6 linhas, o herói mede 1.020 px, os fatos ficam em y=750–808 cortados pela barra fixa `.quick` que começa em y=767, e a foto só começa em y=842, fora da primeira tela; em 320×568 o herói tem 1.007 px.
Fix: no desktop, alargar o `h1` (`max-width:18–20ch`, reduzir o teto do `clamp`), usar `text-wrap:balance` e enxugar o padding do herói para os CTAs terminarem até y=700 em telas de 768 px de altura; no celular, reduzir o mínimo do `h1` para no máximo 5 linhas, reposicionar ou encurtar os fatos e garantir folga acima da barra `.quick` em 390×844 e 320×568.
Where: `.hero h1` (`clamp(2.6rem,9.5vw,5rem)`, `max-width:13ch`), `.hero-actions`, `.hero-facts`, `.hero-photo`; `.quick` no mobile.

**A barra flutuante cobre o texto dos cards no tablet**
Em 768×1024 a barra ocupa x=684–748, o conteúdo vai até x=736 e os cards da coluna direita terminam em x=718: a barra cobre 34 px de texto e cruza 6 cards de produto e 4 cards de área. A sobreposição acontece de 720 a 1223 px (52 px entre 720 e 1167 px).
Fix: manter a barra inferior horizontal até ≥1100–1224 px, reservar 84 px de folga à direita do `.wrap` nesse intervalo ou esconder a barra; validar em 768 e 1024.
Where: `.quick` em `@media (min-width:720px)` contra `.wrap`; `.pcard` e `.area` da coluna direita.

**As colunas da tabela de normas colapsam entre 720 e 899 px**
Em 768 px as colunas computadas são `240px 196px 220px` e `.ndesc` fica com 196 px de largura e 163 px de altura; em 720 px viram `240px 148px 220px`, com descrição de 148 px por 190 px de altura (~15 caracteres por linha).
Fix: manter as linhas empilhadas até ≥960 px ou usar `minmax(180px,240px) minmax(0,1fr) minmax(150px,220px)` e subir o breakpoint de 3 colunas para a descrição nunca ficar abaixo de ~320 px.
Where: `#normas .nrow` (`grid-template-columns:240px 1fr 220px` a partir de 720 px).

**O menu mobile esconde 4 de 7 destinos num scroll horizontal invisível**
Em 390×844 `.chips` tem clientWidth 350 e scrollWidth 734: só “Qué es un kit”, “Kit PRO360” e “Áreas” aparecem inteiros; “Beneficios” corta em x=330–431; “Catálogo 2026” (x=439), “Normas” (x=572) e “Contacto” (x=662) ficam fora da tela. Em 320 px só dois aparecem e o terceiro corta; em 768 px, clientWidth 704 contra 734, “Contacto” corta 30 px. Não há fade, seta, snap nem sombra, e a faixa nunca rola para mostrar o chip selecionado.
Fix: reduzir para ≤5 chips prioritários com um “Más” ou montar os chips em grade visível de 2 linhas no celular, garantindo Catálogo/Normas/Contacto sempre visíveis; se o scroll horizontal ficar, adicionar fade/seta, `scroll-snap` e rolagem automática ao mudar de seção.
Where: `.chips` em `header.top` (`overflow-x:auto`, scrollbar escondida).

**Os cards do catálogo usam esquemas diferentes e omitem cores e códigos**
Só 4 de 14 cards mostram cores (as duas poleras corporativas e as duas de manga longa refletivas); os outros 10 não mostram nenhuma, mesmo quando o título vende cor (três cortavientos azul/rojo/negro, parka azul marino, cargo bicolor). Três cards não têm `Código` (primeira polera, parka e pantalón Practical), e os rótulos variam (“Composición” vs “Material” vs “Descripción”, “Acabado” só no card 1, “Atributos y certificación” só no card 2).
Fix: impor um esquema único de card: código/SKU em todos, campo de cor em toda peça (ou “Color único” explícito), ordem e rótulos fixos de especificações e mesmas unidades; gerar os cards a partir de dados estruturados.
Where: `#catalogo .pcard` (`.code`, `.colors`, `.specs`).

**O produto “verde botella” mostra cinco cores que excluem o verde**
O card “Polera piqué / jersey manga corta verde botella” tem foto verde, mas as amostras são Blanco `#FFFFFF`, Azul marino `#0B1F6B`, Rojo `#D12F2F`, Azul `#4A78E0` e Negro `#111111` — sem verde; a mesma lista de cinco cores aparece colada no card seguinte.
Fix: mostrar as cores reais do produto (verde botella) ou remover as amostras se for cor única; gerar as amostras a partir das variantes reais.
Where: `#catalogo .line:nth-of-type(1) .pcard:nth-child(1) .colors`.

**O bordado é “incluido” no herói e “opção” nas calças**
A introdução diz “Todos los productos con servicio de bordado corporativo incluido”, o herói e o passo 3 repetem “incluido”, mas as três calças dizem “disponible en la solapa”, “Opción de logo” e “Incluye opción de logo bordado”. O comprador não sabe se o bordado está no preço, é opcional ou é extra.
Fix: definir uma política só: se incluído, escrever “incluido” e o local em todas as calças; se opcional, dizer isso uma vez na introdução e remover “incluido” do herói e do passo 3.
Where: `#catalogo .sec-lead`; `#catalogo .line:nth-of-type(5) .pcard .specs`; `.hero .hero-facts`.

**Os nomes de produtos e componentes não batem entre PRO360, áreas e catálogo**
O mesmo item aparece como “Polo azul marino” (PRO360), “polo reflectante” (Áreas/Mantenimiento), “Polera reflectante” (Áreas/Conductores) e “Polera manga larga con cinta reflectante (azul)” (catálogo). “Cortaviento navy” não existe no catálogo (só azul/rojo/negro); “Geólogo amarillo de alta visibilidad” aparece no PRO360 e nas normas, mas não no catálogo; a categoria “Poleras corporativas” mistura uma polo de 3 botões com “Polera piqué / jersey”; e “workwear”, “pack” e “navy” entram no meio do espanhol.
Fix: um nome canônico + código por SKU usado igual em PRO360, áreas, catálogo e normas; incluir o Chaleco geólogo (código 06-10-055) no catálogo; trocar “navy” por “azul marino”; remover ou explicar “workwear/pack”; separar polera e polo.
Where: `#pro360 .parts`, `#areas .area`, `#catalogo`, `#normas .nrow`.

**O kit de Guardias não tem calça**
O último card de `#areas` lista “Parka 3-en-1, polerón micropolar reflectante, polo premium y zapato S16”, sem pantalón; as quatro miniaturas também não mostram calça. Os outros oito kits incluem uma.
Fix: adicionar uma calça de trabalho (ex.: Pantalón cargo gabardina) ou dizer explicitamente que a calça é cotada à parte; reconciliar as nove listas com o catálogo.
Where: `#areas .area:last-child` (“Guardias”).

**Normas e designações técnicas têm erros**
Aparecem `AATC 125-2013` (o correto é AATCC, em 2 lugares), `UPF+ AS/NZ 4399:2017` (o correto é AS/NZS 4399:2017, em 2 lugares), `Aislante eléctrico ASTM 2413` (deveria ser ASTM F2413; o mesmo card traz F2413-24), `Norma 3254/2011` sem NCh 3254:2011 e mistura `CE ISO 20347` com `CE EN ISO 20345:2022+A1:2024`.
Fix: revisão contra as fichas técnicas: AATCC TM 125, AS/NZS 4399:2017, ASTM F2413-11 EH / F2413-24, NCh 3254:2011, ISO 20347 / ISO 20345:2022+A1:2024; incluir emissor e número/validade do certificado em cada linha onde houver alegação.
Where: `#catalogo .pcard .specs` (polo premium e AX2); `#normas .nrow` (linhas 2–4); `#pro360 .parts` (geólogo).

**Tamanhos de calçado aparecem como “rango en cm”**
Os cards S16 e AX2 escrevem “Tallas 34 a 47 (rango en cm)” e “Tallas 34 a 46 (rango en cm)”; 34–47 é a escala EU/chilena de calçado, não centímetros (EU 47 ≈ 31 cm de pé).
Fix: escrever “Tallas 34–47 (EU)” / “Tallas 34–46 (EU)”; se quiser comprimento de pé, mostrar uma equivalência separada num guia de tamanhos.
Where: `#catalogo .line:last-child .range` (cards S16 e AX2).

**As amostras de cor só aparecem no hover, não recebem foco e não fazem nada**
Os nomes das cores só aparecem visualmente no hover do mouse (`opacity:0` → `1`); o `<i>` não tem `tabindex`, regra de foco nem handler de toque, e clicar não faz nada. As bolinhas parecem seletores (e o primeiro conjunto está errado, ver acima), e teclado ou toque não conseguem revelar o nome.
Fix: mostrar cores como chips rotulados visíveis (bolinha + “Azul marino”) ou implementar swatches radio de verdade com rótulo visível, `:focus-visible`, estado selecionado e suporte a toque; alvos ≥44 px se forem interativos.
Where: `#catalogo .colors i`, `.colors em` (`.colors i:hover em{opacity:1}`, 22×22 px).

**Os alvos de toque do cabeçalho têm menos de 44 px**
O link da marca mede 206×38 px, o “Cotizar” do cabeçalho 82×40 px e os sete chips têm 40 px de altura — todos alvos primários de navegação mobile, abaixo do mínimo 44×44.
Fix: `min-height:44px` em `.btn-sm` e `.chips a` (aumentar padding de bloco em 11 px) e padding vertical ou pseudo-elemento de área de toque em `.brand`, mantendo o visual do pill com um span interno.
Where: `header.top .brand`, `header.top .btn-sm`, `.chips a` (medidos em 390×844 e 1280×800).

**Não há link para pular o cabeçalho; são 9 paradas antes do herói**
A ordem de tabulação confirmada é marca → Cotizar → 7 chips → CTA “Cotizar por WhatsApp” do herói (10ª parada) → “Ver catálogo 2026” → cards de contato → barra lateral. WhatsApp, telefone e e-mail aparecem duas vezes, totalizando 17 paradas, e não existe “Saltar al contenido”.
Fix: adicionar um skip link como primeiro elemento do DOM, escondido até receber foco, apontando para `<main id="inicio">` ou o título do herói; opcionalmente remover da ordem de tabulação os links duplicados da barra lateral quando a seção de contato estiver visível.
Where: primeiros focáveis do `body`; links de `header.top`.

**O anel de foco falha no contraste do tema claro**
`:focus-visible` usa `--gold2` `#E6C257` nos dois temas; no fundo claro `#F2F4F6` o contraste é 1,56:1 e em cards brancos 1,72:1, abaixo dos 3:1 da WCAG 2.2 SC 1.4.11 / 2.4.11 (no escuro passa). Com foco por teclado no card de WhatsApp no tema claro, o único sinal é um halo dourado fraco em volta de um card dourado.
Fix: token de foco dependente de tema — ex.: anel `#0B2038` no tema claro, ou anel duplo (`box-shadow:0 0 0 2px #fff, 0 0 0 5px #0B2038`) que passe 3:1 em qualquer superfície.
Where: `:focus-visible`; tema claro (`prefers-color-scheme:light` / `data-theme="light"`).

**A impressão/PDF sai quebrada, com herói em branco e sem imagens**
Chrome `Page.printToPDF` em A4 gerou 19 páginas; a página 1 tem só a linha do cabeçalho; o `h1`, o lead, o logo, a foto do herói e as faixas escuras desaparecem ou ficam brancos no branco; as fotos do catálogo, miniaturas e o pôster PRO360 somem; os cards mantêm a altura e geram páginas quase vazias.
Fix: usar `<img>` de verdade e adicionar `@media print`: texto preto no branco, remover preenchimentos escuros, esconder `.quick` e a navegação do cabeçalho, evitar quebra dentro dos cards, mostrar URLs dos links e limitar altura das imagens; revalidar o PDF.
Where: página inteira, sem `@media print`; `.hero-photo`, `.pimg`, `.pro-img`, `.thumb`, `.logo-s` são `background-image`.

**Não há identidade legal da empresa nem provas de confiança**
O rodapé tem só a marca e um texto de duas linhas: sem RUT/razão social, endereço/região, ano, telefone/e-mail, privacidade/termos ou copyright; a busca de texto não acha nenhuma menção a RUT, dirección, privacidad, términos ou garantía. Também não há clientes, setores atendidos, anos de operação, volume ou casos — apesar de “Atendemos empresas, licitaciones y pedidos al por mayor”.
Fix: rodapé completo com razão social, RUT, comuna/região, e-mail, telefone, ano, privacidade e termos; faixa de confiança com fatos verificáveis (anos de operação, setores, “Hecho en Chile”, ISO/SGS só com contexto) e 1–2 resultados curtos de clientes, com autorização.
Where: `footer .wrap`; sitewide; `#contacto`.

**Faltam condições comerciais: preço, mínimo, prazo, garantia e FAQ**
Zero ocorrências de precio/CLP/mínimo/plazo/días/semanas/garantía; “Cronograma de entrega acordado” não define nada; são 14 produtos sem faixa de preço, pedido mínimo ou disponibilidade; “Tu propuesta incluye” lista entregáveis, mas não prazos nem limites comerciais. Quem compara três fornecedores não consegue montar uma shortlist sem abrir conversa para o básico.
Fix: uma faixa compacta de “Condiciones” ou bloco de FAQ: faixas de preço (“desde $X por kit”), pedido mínimo, prazo padrão, prazo de amostra, requisitos do arquivo de bordado (vetor AI/PDF), faturamento/IVA, frete e devoluções; ou um PDF de orçamento-exemplo.
Where: `#catalogo .sec-lead`; `#contacto .inc`; `#kits .steps`; sitewide.

**Não há fichas técnicas nem certificados para baixar em licitações**
A própria página manda pedir fichas e certificados antes de adjudicar, mas não oferece nenhum documento baixável, número de certificado, validade ou emissor, nem link “solicitar ficha”; as linhas de normas nomeiam produtos de forma informal; o selo “ANSI Class 3” da parka não tem referência de certificado; o “catálogo oficial 2026” não tem catálogo para baixar.
Fix: adicionar “Descargar ficha técnica (PDF)” por produto e PDFs de certificados (registros ISP, relatórios CE/ASTM) com número e validade; ligar cada linha de normas ao card do produto; criar um “Solicitar ficha y certificados” que pré-preencha o código.
Where: `#normas .disc`, `.nrow`, `#catalogo .pcard`.

**A barra de contato no desktop usa só emoji, sem rótulo**
Em ≥720 px os links `.quick a` têm `font-size:0` e 64×60 px, mostrando só 💬 📞 ✉️; não há `title` nem rótulo no hover, apenas `aria-label`. Os emojis variam por sistema operacional e brigam com a marca industrial; uma pessoa que enxerga precisa adivinhar que o balãozinho é WhatsApp.
Fix: trocar emojis por um conjunto único de ícones SVG inline coerente com a marca; mostrar tooltip/rótulo no hover e no foco, ou manter rótulos curtos visíveis numa barra mais larga; usar os mesmos ícones nos cards de contato.
Where: `.quick a` em ≥720 px (`font-size:0`, 64×60 px); `#contacto .cm .em`.

### Polimento (9)
- **Faltam favicon e metadados sociais/de busca.** O `<head>` só tem charset, viewport, título, descrição, preconnects e Google Fonts; o pedido automático a `/favicon.ico` retorna 404 e não há `<link rel="icon">`, Open Graph, Twitter, canonical, `theme-color` nem JSON-LD. Adicionar ícone, tags OG/Twitter com imagem 1200×630, canonical, `theme-color` e JSON-LD de Organization/Product. Where: `<head>`; `/favicon.ico`.
- **O menu fixo não mostra a seção ativa.** Nenhum chip tem `aria-current` ou classe ativa, não há JS e a faixa mobile não rola para revelar o selecionado, embora as âncoras caiam certas com `scroll-padding-top: 112px`. Usar IntersectionObserver para marcar `aria-current="step"`/estado ativo e rolar o chip ativo para a vista, com fallback em `:target`. Where: `.chips a`.
- **O e-mail de contato quebra no meio da palavra no mobile.** Em 390×844 o endereço quebra como “ventascorporativo@confeccione” / “sdelrey.cl” numa caixa de 261 px. Ajustar o tamanho ou forçar quebra semântica com `<wbr>` depois de `@` mais `overflow-wrap:anywhere`. Where: `#contacto .cm[href^="mailto"] .v`.
- **“5XL” cai sozinho na segunda linha.** As oito pílulas de tamanho ficam 7 + 1 em 390 px. Usar grade 4×2 ou reduzir padding/gap em ≤420 px. Where: `#catalogo .sizes`.
- **O tema escuro mistura scrollbar claro e tags sem contraste.** `color-scheme` computa `normal` e não há `theme-color`, então a scrollbar aparece clara no escuro; `.tag` tem fundo `#0B2038` sobre card `#0F2236` (1,02:1) e some. Declarar `color-scheme: light dark` (ou por `data-theme`) com `theme-color` e dar superfície mais clara às `.tag` no escuro (`rgba(255,255,255,.08)` + borda ou contorno dourado). Where: `:root`, `.tag`; scrollbar nativa.
- **O bloco estático “Cobertura” reage como link.** É o único `.cm` que não é link e mesmo assim ganha borda dourada no hover. Restringir o hover a `a.cm:hover` e deixar blocos estáticos sem estado interativo. Where: `#contacto .cbox > div.cm`; `.cm:hover`.
- **As linhas do kit PRO360 têm uma barra lateral verde-limão.** O scan automático acusou `border-left:3px solid rgb(212,240,47)` com raio só à direita nas cinco linhas de `ul.parts > li`. Trocar por borda inteira, tint ou ícone/rótulo à esquerda. Where: `#pro360 ul.parts > li:nth-of-type(1–5)`.
- **Textos deixam palavras órfãs na última linha.** O scan mediu 20 ocorrências no desktop e 13 no celular, com exemplos como “empresa.”, “cuándo.”, “corporativo.”, “PA.”, “noche.”, “bolsillo.”, “velcro.”, “(P).”, “6016.”, “bodega.”, “S16.”, “impermeable”, “trabajo”, “porta-herramientas.” e “2646.”. Ajustar medida e `text-wrap: pretty`, encurtar ou alargar as linhas. Where: `#areas > .wrap > p.sec-lead`; `#beneficios .ben-item:nth-of-type(1,2) > p`; `p.lead` (390); `article.area:nth-of-type(5,9) > p.comp` (390); `#catalogo .pbody .specs li` e `#catalogo .pbody p.code` nas linhas 1–6.
- **Títulos de várias linhas ficam com uma segunda linha minúscula.** Foram 8 avisos no desktop e 4 no celular, com a última linha entre 10% e 35% da largura da anterior. Aplicar `text-wrap: balance` em `h3`/`h4` e ajustar largura ou texto. Where: `#beneficios .ben-item:nth-of-type(2,3) > h3`; `#catalogo .pbody h4` (linhas 1, 3, 4, 5, 6); `#catalogo .line:nth-of-type(4) > .line-head > h3` (390).

### Como visitantes diferentes se saem
- **Pessoa de RH/administração comprando kits para ~120 colaboradores.** Quer estimativa de orçamento, prazo, pedido mínimo e uma lista de vários produtos com quantidade por talla; encontra zero preços/MOQ/prazo, nenhum CTA por produto, um pré-preenchimento genérico de WhatsApp que só pergunta “Área / Cantidad de colaboradores” e a contradição “incluido vs opción” nas calças. Em notebook corporativo sem WhatsApp Web nem cliente de e-mail, “Cotizar” e “Envíanos un correo” não levam a lugar nenhum.
- **Prevencionista de riscos montando dossiê de licitação.** Precisa de certificados vigentes, designações corretas, mapeamento por SKU e identidade do fornecedor; encontra `AATC`, `AS/NZ`, `ASTM 2413`, nenhuma ficha/certificado baixável, nenhum número de certificado, “ANSI Class 3” sem referência, nomes informais nas normas, selos sem contexto num pôster que ainda traz telefone e domínio errados, e rodapé sem RUT/endereço.
- **Alguém que chega confuso e só quer um orçamento.** Clica em “Cotizar por WhatsApp” esperando um formulário e cai num chat que pede “Área:” e “Cantidad de colaboradores:” sem explicar preço, mínimo ou próximo passo; no catálogo, clica nas bolinhas de cor e nas pílulas de tamanho e nada acontece; vê “verde botella” com amostras sem verde; no celular, não acha “Catálogo 2026”, “Normas” nem “Contacto” na faixa de chips.
- **Pessoa apressada no celular, que pode ser interrompida.** Em Slow 4G encara 5,5 s de tela em branco e uma página de 24.967 px (~30 telas), com o catálogo sozinho ocupando 14.172 px; os fatos do herói ficam sob a barra fixa e a foto só aparece abaixo da dobra; só 3 dos 7 chips aparecem; e, no meio do catálogo, nenhum card tem CTA de orçamento.
- **Pessoa que depende de teclado ou leitor de tela.** Não há skip link e são 9 paradas de tabulação antes do primeiro CTA do herói (17 no total, com contatos duplicados); o anel de foco no tema claro fica em 1,56:1; nomes de cor só existem no hover e não recebem foco; a barra lateral do desktop é só emoji sem rótulo (resta o `aria-label`). Em compensação, contraste de texto passa em AA, headings estão em ordem, imagens têm `role="img"` com `aria-label` e `prefers-reduced-motion` é respeitado.
- **Alguém que testa casos-limite e imprime o catálogo.** Em 768×1024 vê a barra flutuante cobrindo texto de cards; entre 720 e 768 px vê a descrição das normas espremida em 148–196 px; cruzando seções acha o pôster PRO360 com telefone/domínio diferentes, “6 prendas” contra 5, bordado incluído contra opcional, Guardias sem calça e tamanho de sapato em “cm”; ao imprimir, a página 1 sai em branco e todas as fotos somem.

### Saúde do design: 20 de 36, aceitável
| | Nota | O que aumentaria |
|---|---|---|
| Dá para saber o que está acontecendo | 2 | **A página fica em branco até baixar um HTML de 1,03 MB**; **O menu fixo não mostra a seção ativa**; **O anel de foco falha no contraste do tema claro** |
| Fala a língua do visitante | 3 | **Os nomes de produtos e componentes não batem entre PRO360, áreas e catálogo**; **Normas e designações técnicas têm erros**; **Tamanhos de calçado aparecem como “rango en cm”**; **O produto “verde botella” mostra cinco cores que excluem o verde**; **O bordado é “incluido” no herói e “opção” nas calças**; **O kit de Guardias não tem calça** |
| Fácil de desfazer e sair | 3 | **Nenhum produto ou kit tem caminho de cotação próprio**; **O menu mobile esconde 4 de 7 destinos num scroll horizontal invisível** |
| Consistente | 2 | **O pôster PRO360 contradiz a página em contato, itens e certificações**; **Os cards do catálogo usam esquemas diferentes e omitem cores e códigos**; **O produto “verde botella” mostra cinco cores que excluem o verde**; **O bordado é “incluido” no herói e “opção” nas calças**; **Os nomes de produtos e componentes não batem entre PRO360, áreas e catálogo**; **Normas e designações técnicas têm erros**; **As amostras de cor só aparecem no hover, não recebem foco e não fazem nada**; **A barra de contato no desktop usa só emoji, sem rótulo**; **O bloco estático “Cobertura” reage como link** |
| Evita erros | 2 | **Nenhum produto ou kit tem caminho de cotação próprio**; **O pôster PRO360 contradiz a página em contato, itens e certificações**; **O bordado é “incluido” no herói e “opção” nas calças** |
| Nada para memorizar | 2 | **Nenhum produto ou kit tem caminho de cotação próprio**; **Catálogo vira um fluxo de até 14.172 px sem índice nem filtro**; **O menu mobile esconde 4 de 7 destinos num scroll horizontal invisível**; **Os cards do catálogo usam esquemas diferentes e omitem cores e códigos**; **As amostras de cor só aparecem no hover, não recebem foco e não fazem nada**; **A barra de contato no desktop usa só emoji, sem rótulo** |
| Rápido para quem volta | 2 | **Nenhum produto ou kit tem caminho de cotação próprio**; **Catálogo vira um fluxo de até 14.172 px sem índice nem filtro**; **O menu mobile esconde 4 de 7 destinos num scroll horizontal invisível**; **Os alvos de toque do cabeçalho têm menos de 44 px**; **Não há link para pular o cabeçalho; são 9 paradas antes do herói**; **Não há fichas técnicas nem certificados para baixar em licitações** |
| Nada desnecessário | 2 | **O título de seis linhas empurra os CTAs do herói para baixo da dobra**; **Catálogo vira um fluxo de até 14.172 px sem índice nem filtro**; **A barra flutuante cobre o texto dos cards no tablet**; **As colunas da tabela de normas colapsam entre 720 e 899 px**; **A impressão/PDF sai quebrada, com herói em branco e sem imagens**; **O e-mail de contato quebra no meio da palavra no mobile**; **“5XL” cai sozinho na segunda linha**; **O tema escuro mistura scrollbar claro e tags sem contraste**; **As linhas do kit PRO360 têm uma barra lateral verde-limão**; **Textos deixam palavras órfãs na última linha**; **Títulos de várias linhas ficam com uma segunda linha minúscula** |
| Ajuda a se recuperar de erros | n/a | Não se aplica: a página não tem formulários nem estados de aplicativo; os problemas de handoff externo aparecem em Evita erros e Nada para memorizar. |
| Ajuda na hora certa | 2 | **Faltam condições comerciais: preço, mínimo, prazo, garantia e FAQ**; **Não há fichas técnicas nem certificados para baixar em licitações**; **Não há identidade legal da empresa nem provas de confiança** |

### Vale pensar
- Para quem o catálogo é feito, de fato? O herói promete serviço de kits corporativos em caixa e o texto convida licitações, mas a compra termina num WhatsApp com mensagem genérica. Se o comprador é RH comparando propostas ou prevencionista montando evidências, por que não há preço, prazo, MOQ, fichas ou certificados baixáveis — e por que nenhum card tem “Cotizar”?
- Por que a seção mais sob medida é o ativo menos confiável? O pôster PRO360 mostra outro telefone, um domínio sem “es” que leva a outra página, “6 prendas” ao lado de 5 itens e selos sem contexto. Ele não deveria ser uma ficha em HTML montada com as fotos e códigos do próprio catálogo, para a página não se contradizer?
- O herói está vendendo a caixa ou vendendo o orçamento? “Cotizar por WhatsApp” aparece no cabeçalho, no herói, na barra flutuante, no card de contato e na barra mobile, mas 14 produtos e 9 kits não têm ação de orçamento. O que um caminho de três toques — adicionar produtos a um pedido com tallas e quantidades e enviar — faria com a qualidade do lead e com a rolagem de 25.000 px?
- Desalinhamento de tom: o navy/dourado, o verde-limão, as fitas refletivas e “Cada colaborador recibe su uniforme completo, en una caja” soam como fornecedor sério de faena; depois aparecem emojis 💬📞✉️🚚, “workwear”, “navy”, “pack premium” e um pôster com microtexto corrompido. Qual é a voz da marca: faena formal ou startup simpática? Escolher uma e alinhar iconografia, vocabulário e provas.

#### All Findings
| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F1 | P1 | H1, H8 | `<head><style>`; `.im-*`; documento inteiro | A página fica em branco até baixar um HTML de 1,03 MB — 1.439.802 B, 17 JPEGs base64 (1.044.506 B, 96,7%), 0 `<img>`, sem lazy, `max-age=0`; FCP 5.512 ms em Slow 4G | `<img>`/`<picture>` WebP/AVIF com `srcset`, dimensões e lazy; CSS separado e cacheado; alvo FCP <1,5 s e <400 KB |
| F2 | P1 | H5, H6, H7 | `#catalogo`, `#areas`, `#pro360`, `#beneficios`, `#kits`; `.btn`; `#contacto .cm`; `.quick a` | Nenhum produto ou kit tem caminho de cotação próprio — todos os links genéricos, prefill sem produto, sem formulário | "Cotizar este producto" por card com produto/código; formulário RFQ com itens/quantidades/fallback copiar; prefill completo; avisar link externo |
| F3 | P1 | H2, H4 | `#pro360 .pro-img.im-pro360` | O pôster PRO360 contradiz a página em contato, itens e certificações — domínio sem "es", outro WhatsApp, "6 prendas" vs 5, selos sem contexto e microtexto corrompido | Substituir por ficha HTML com fotos reais ou corrigir imagem; domínio/telefone certos, contagem igual, sem selos/microtexto; texto acessível |
| F4 | P2 | H6, H7, H8 | `#catalogo`, `.pgrid`, seis `.line` | Catálogo vira um fluxo de até 14.172 px sem índice nem filtro — 14 cards expandidos, 9.044 px desktop / 14.172 px mobile, `.pgrid.three` sem uso | Usar `.pgrid.three` ≥1000 px, limitar imagem, índice sticky com saltos, specs recolhíveis, linhas colapsáveis; alvo ≤4.000 px mobile |
| F5 | P2 | H8 | `.hero h1`, `.hero-actions`, `.hero-facts`, `.hero-photo`; `.quick` mobile | O título de seis linhas empurra os CTAs do herói para baixo da dobra — 80 px/86,4 px em 6 linhas, CTAs y=806; mobile h1 269 px, facts cortados em y=750–808, foto y=842 | Alargar h1 desktop, `text-wrap:balance`, reduzir padding; mobile h1 ≤5 linhas, fatos reposicionados, folga acima da `.quick` |
| F6 | P2 | H8 | `.quick` ≥720 px vs `.wrap`; `.pcard`, `.area` | A barra flutuante cobre o texto dos cards no tablet — 34 px cobertos a 768 px, 6 cards de produto e 4 de área, sobreposição de 720–1223 px | Manter barra inferior até ≥1100–1224 px, 84 px de folga no `.wrap` ou ocultar; validar 768/1024 |
| F7 | P2 | H8 | `#normas .nrow` | As colunas da tabela de normas colapsam entre 720 e 899 px — descrição com 196 px (768) e 148 px (720) de largura | Manter empilhado até ≥960 px ou `minmax(...)`; descrição ≥320 px |
| F8 | P2 | H3, H6, H7 | `.chips` em `header.top` | O menu mobile esconde 4 de 7 destinos num scroll horizontal invisível — clientWidth 350 vs scrollWidth 734; 3 visíveis, 4 escondidos/cortados; sem fade/seta/snap | ≤5 chips + "Más" ou grade de 2 linhas; se scroll, fade/seta, `scroll-snap`, auto-rolagem no ativo |
| F9 | P2 | H4, H6 | `#catalogo .pcard` (`.code`, `.colors`, `.specs`) | Os cards do catálogo usam esquemas diferentes e omitem cores e códigos — só 4/14 mostram cores, 3 sem código, rótulos variam | Esquema único: código em todos, cor em todos, ordem/rótulos fixos; gerar por dados estruturados |
| F10 | P2 | H2, H4 | `#catalogo .line:nth-of-type(1) .pcard:nth-child(1) .colors` | O produto “verde botella” mostra cinco cores que excluem o verde — swatches branco/azul marinho/vermelho/azul/preto, sem verde | Mostrar cores reais (verde botella) ou remover swatches; gerar de variantes reais |
| F11 | P2 | H2, H4, H5 | `#catalogo .sec-lead`; `.line:nth-of-type(5) .pcard .specs`; `.hero .hero-facts` | O bordado é “incluido” no herói e “opção” nas calças — contradição incluído vs disponível/opção | Uma política só; alinhar herói, intro, passo 3 e 3 calças |
| F12 | P2 | H2, H4 | `#pro360 .parts`, `#areas .area`, `#catalogo`, `#normas .nrow` | Os nomes de produtos e componentes não batem entre PRO360, áreas e catálogo — polo/polera, cortaviento navy, geólogo ausente, workwear/pack/navy | Nome canônico + código por SKU em todas as seções; incluir Chaleco geólogo; azul marino; remover/explicar estrangeirismos; separar polera/polo |
| F13 | P2 | H2 | `#areas .area:last-child` | O kit de Guardias não tem calça — parka, polerón, polo e sapato S16, sem pantalón | Adicionar calça ou declarar cotada à parte; reconciliar 9 kits com catálogo |
| F14 | P2 | H2, H4 | `#catalogo .pcard .specs`; `#normas .nrow` (linhas 2–4); `#pro360 .parts` | Normas e designações técnicas têm erros — AATC, AS/NZ, ASTM 2413, 3254/2011 sem NCh, CE ISO misturado | Revisar contra fichas: AATCC TM 125, AS/NZS 4399:2017, ASTM F2413-11 EH/F2413-24, NCh 3254:2011, ISO 20347/20345:2022+A1:2024; emissor/nº/validade |
| F15 | P2 | H2 | `#catalogo .line:last-child .range` | Tamanhos de calçado aparecem como “rango en cm” — 34–47 é escala EU/chilena, não cm | “Tallas 34–47 (EU)” / “34–46 (EU)”; equivalência de pé separada |
| F16 | P2 | H4, H6 | `#catalogo .colors i`, `.colors em` | As amostras de cor só aparecem no hover, não recebem foco e não fazem nada — nomes opacity 0→1, sem tabindex/foco/toque, 22×22 px | Chips rotulados visíveis ou swatches radio reais com foco/seleção/toque, ≥44 px se interativos |
| F17 | P2 | H7 | `header.top .brand`, `header.top .btn-sm`, `.chips a` | Os alvos de toque do cabeçalho têm menos de 44 px — 206×38, 82×40, chips 40 px | `min-height:44px`, padding em `.btn-sm`/`.chips a`, área de toque em `.brand`; preservar visual com span |
| F18 | P2 | H7 | primeiros focáveis do `body`; `header.top` | Não há link para pular o cabeçalho; são 9 paradas antes do herói — 17 paradas, contatos duplicados | Skip link primeiro no DOM, oculto até foco, apontando para `<main id="inicio">`/título; opcional remover duplicados da tab |
| F19 | P2 | H1 | `:focus-visible`; tema claro | O anel de foco falha no contraste do tema claro — dourado #E6C257 = 1,56:1 em #F2F4F6, 1,72:1 em branco, WCAG ≥3:1 | Token de foco por tema (ex.: #0B2038 claro) ou anel duplo #fff + #0B2038 |
| F20 | P2 | H8 | página inteira; sem `@media print`; `.hero-photo`, `.pimg`, `.pro-img`, `.thumb`, `.logo-s` | A impressão/PDF sai quebrada, com herói em branco e sem imagens — 19 páginas A4, p1 só cabeçalho, fotos somem | `<img>` reais + `@media print` (preto no branco, sem fundos escuros, ocultar `.quick`/nav, evitar quebras, mostrar URLs, limitar imagens); revalidar PDF |
| F21 | P2 | H10 | `footer .wrap`; sitewide; `#contacto` | Não há identidade legal da empresa nem provas de confiança — sem RUT, endereço, razão social, privacidade/termos, clientes, anos | Rodapé legal completo + faixa de confiança com fatos verificáveis e casos autorizados |
| F22 | P2 | H10 | `#catalogo .sec-lead`; `#contacto .inc`; `#kits .steps` | Faltam condições comerciais: preço, mínimo, prazo, garantia e FAQ — zero ocorrências de preço/CLP/mínimo/prazo/garantia | Faixa "Condiciones"/FAQ: faixas de preço, MOQ, prazo, amostra, arquivo de bordado, faturamento/IVA, frete, devoluções; ou orçamento-exemplo |
| F23 | P2 | H7, H10 | `#normas .disc`, `.nrow`, `#catalogo .pcard` | Não há fichas técnicas nem certificados para baixar em licitações — zero PDFs, nº/validade/emissor; linhas sem SKU | PDFs de ficha por produto e certificados com nº/validade; ligar normas ao card; "Solicitar ficha" com código |
| F24 | P2 | H4, H6 | `.quick a` ≥720 px; `#contacto .cm .em` | A barra de contato no desktop usa só emoji, sem rótulo — `font-size:0`, 64×60 px, sem title/tooltip | SVG inline da marca + tooltip/rótulo no hover/foco ou rótulos curtos visíveis; mesmos ícones nos cards |
| F25 | P3 | H4 | `<head>`; `/favicon.ico` (404) | Faltam favicon e metadados sociais/de busca — sem `<link rel="icon">`, OG/Twitter/canonical/theme-color/JSON-LD | Ícone + OG/Twitter 1200×630 + canonical + theme-color + JSON-LD Organization/Product |
| F26 | P3 | H1 | `.chips a` | O menu fixo não mostra a seção ativa — sem `aria-current`/classe ativa; faixa mobile não rola até o chip ativo | IntersectionObserver com `aria-current="step"`/ativo e auto-rolagem; fallback `:target` |
| F27 | P3 | H8 | `#contacto .cm[href^="mailto"] .v` 390×844 | O e-mail de contato quebra no meio da palavra no mobile — "ventascorporativo@confeccione"/"sdelrey.cl" em caixa 261 px | Ajustar tamanho ou `<wbr>` após `@` + `overflow-wrap:anywhere`; validar 320–390 |
| F28 | P3 | H8 | `#catalogo .sizes` 390 px | “5XL” cai sozinho na segunda linha — 8 pílulas em 7+1 | Grade 4×2 ou reduzir padding/gap em ≤420 px |
| F29 | P3 | H8 | `:root`, `.tag`; scrollbar nativa | O tema escuro mistura scrollbar claro e tags sem contraste — `color-scheme:normal`, sem theme-color; `.tag` #0B2038 sobre #0F2236 = 1,02:1 | `color-scheme: light dark` por tema + theme-color; `.tag` mais clara no escuro (rgba branco .08 + borda ou contorno dourado) |
| F30 | P3 | H4 | `#contacto .cbox > div.cm`; `.cm:hover` | O bloco estático “Cobertura” reage como link — único `.cm` não-link com hover dourado | Restringir hover a `a.cm:hover`; sem hover em blocos estáticos |
| F31 | P3 | H8 | `#pro360 ul.parts > li:nth-of-type(1–5)` | As linhas do kit PRO360 têm uma barra lateral verde-limão — detector: `border-left:3px solid rgb(212,240,47)`, raio só à direita nas 5 linhas | Borda inteira, tint ou ícone/rótulo à esquerda |
| F32 | P3 | H8 | `#areas > .wrap > p.sec-lead`; `#beneficios .ben-item:nth-of-type(1,2) > p`; `p.lead` (390); `article.area:nth-of-type(5,9) > p.comp` (390); `#catalogo .pbody .specs li`, `.pbody p.code` (linhas 1–6) | Textos deixam palavras órfãs na última linha — detector: 20 desktop + 13 mobile (ex.: "empresa.", "cuándo.", "corporativo.", "PA.", "noche.", "bolsillo.", "velcro.", "(P).", "6016.", "bodega.", "S16.", "porta-herramientas.") | Ajustar medida com `text-wrap: pretty`, encurtar/alargar linhas; revalidar 1280 e 390 |
| F33 | P3 | H8 | `#beneficios .ben-item:nth-of-type(2,3) > h3`; `#catalogo .pbody h4` (linhas 1,3,4,5,6); `#catalogo .line:nth-of-type(4) > .line-head > h3` (390) | Títulos de várias linhas ficam com uma segunda linha minúscula — detector: 8 desktop + 4 mobile, última linha 10–35% da anterior | `text-wrap: balance` em h3/h4 e ajustar largura/texto |

#### Heuristic Scores
1: 2, 2: 3, 3: 3, 4: 2, 5: 2, 6: 2, 7: 2, 8: 2, 9: n/a, 10: 2

#### Run Details
Method: dual-agent (A: ses_d3dc24acfffePYheZT6U2OWS3e · B: ses_d3dc24ac7ffeNKwnhqX2Vfl1I7)
Scanned: `https://confeccionesdelrey.cl/` at `1280x800` and `390x844` with `detect --json`, `measure align --json --overlay`, `measure optical --json --overlay`; browser window `1941x888`; screenshots at `390x844` and `1280x800`.
Skipped/failed browser overlay: `detect.js` from `http://localhost:8400` failed to load in the built-in browser (script `onerror`, fetch `TypeError: Failed to fetch`, `loopback-network` permission `denied`; no CSP header/meta; 0 `securitypolicyviolation` events). No `[impeccable]` console lines; remaining overlay steps skipped; server stopped with `live-server stop --keep-inject`; no HTML entry modified. Fallback: URL scans above plus Rune built-in browser evaluation/resource timing.
Browser console/network APIs unavailable in Assessment B's browser environment (Rune built-in browser exposes only evaluate/screenshot/close; `Log.enable`/`Network.enable` denied); page ships 0 `<script>` tags and 0 inline handlers.
False positive rejected: `measure align` `align.left` on `nav.chips > a:nth-of-type(1)` (15 px left, both viewports) — equals `padding-left:14px` + `border-left:1px`; chip outer edge aligns with `h1` anchor (crops inspected).
False positive rejected: `detect` `repeating-stripes-gradient` on `body` — computed `body` background-image is `none`; actual stripes are functional `.refl` reflective-tape bars and faint `.hero::before` diagonal pinstripe.
`measure optical`: 0 findings at both viewports (overlay PNG blank, 157 B).
Detector counts: `1280x800` = 35 findings (6 warning, 29 advisory; exit 2); `390x844` = 23 findings (5 warning, 18 advisory; exit 2). Rules: `oversized-h1` ×1 desktop (duplicate of hero headline finding), `side-tab` ×5 both (kept as F31), `straggler` ×20 desktop / ×13 mobile (grouped as F32), `unbalanced-heading` ×8 desktop / ×4 mobile (grouped as F33), `repeating-stripes-gradient` ×1 both (rejected).
No earlier snapshot existed; 0 prior findings to compare.
