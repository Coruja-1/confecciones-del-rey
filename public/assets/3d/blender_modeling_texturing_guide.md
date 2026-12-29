# Guia de Modelagem e Texturização PBR — Calçado de Segurança (Blender)

Este documento orienta a execução de modelagem 3D e criação de materiais/texturas no Blender com base nas referências anexadas (`image_3bd3a5.jpg` e `image_3bd0d6.jpg`), priorizando um fluxo determinístico para agentes/IAs (subdivisão limpa, separação modular e workflow PBR híbrido).

---

## 1. Análise das Referências Visuais

- **Silhueta geral:** Sapato/tênis de segurança baixo (CA/EPI), biqueira reforçada arredondada, colarinho acolchoado com forro cinza claro/médio, puxador em fita no calcanhar, cadarços escuros com detalhes reflexivos/claros e ilhoses metálicos cinzas.
- **Cabedal (Upper):** Malha/knit técnico preto fosco com padrão gráfico geométrico em "X" estilizado e faixas pontilhadas reflexivas/cinza-branco nas laterais e no peito do pé.
- **Entressola e Solado:** Entressola preta com transição suave, textura em losangos/diamantes em relevo na região traseira externa e faixa inferior clara/cinza visível na vista lateral. Solado inferior em borracha cinza-escuro com blocos de tração segmentados, sulcos transversais e detalhe oval central.

---

## 2. Convenções de Cena e Escala

- **Unidades:** Sistema Métrico (`1 BU = 1m`), escala real aproximada: comprimento `0.29 m`, largura `0.105 m`, altura `0.12 m`.
- **Origem:** Base inferior do solado em `Z = 0.0`, centralizado em `X = 0.0`, apontando para `-Y` (padrão frontal do Blender).
- **Hierarquia de Collections:**
  - `Shoe_Master`
    - `01_Upper_Mesh` (`Upper_Knit`, `Toe_Cap`, `Heel_Counter`, `Collar_Lining`, `Tongue`, `Pull_Tab`)
    - `02_Sole_Unit` (`Midsole`, `Outsole_Tread`, `Foxing_Rim`)
    - `03_Hardware_Laces` (`Eyelets`, `Laces_Curve`, `Lace_Tips`)
    - `04_Ref_Cameras` (`Ref_Side_L`, `Ref_Top`, `Ref_Bottom`)

---

## 3. Workflow Recomendado para Modelagem (Sub-D + Modular)

1. **Bloqueio (Blocking):** Importe `image_3bd0d6.jpg` como *Reference Images* (Lateral, Superior e Inferior) e `image_3bd3a5.jpg` para leitura de contraste e espessura do forro/grafismo.
2. **Entressola e Solado:**
   - Modele o perfil extrudado da entressola com *Bevel* controlado e *Subdivision Surface* (nível 2).
   - Gere a textura de diamantes do calcanhar via *Displacement*/*Normal* bakeado (ou malha/retopo leve se for close-up extremo).
   - Modele o solado inferior a partir do contorno *Top/Bottom* e extrude os blocos de tração com *Inset* + *Extrude* (evite booleanas destrutivas na malha final).
3. **Cabedal (Upper):**
   - Faça *Retopology* limpa em quads seguindo o fluxo do peito do pé e do calcanhar.
   - Separe `Toe_Cap` e `Heel_Counter` com *Solidify* leve e *Bevel* de borda.
   - Crie `Collar_Lining` e `Tongue` como peças independentes para evitar *interpenetration*.
4. **Cadarços e Ilhoses:**
   - Posicione os `Eyelets` ao longo da borda do cadarço (*Mirror* em `X`).
   - Use *Curve* com perfil circular/achatado para os `Laces_Curve` passando pelos ilhoses.

---

## 4. Melhor Workflow de Texturas (PBR Híbrido: UV + Procedural)

Para facilitar o trabalho da IA e manter nitidez em qualquer resolução:

1. **UV Unwrapping:**
   - `Upper_Knit`: *Seams* na linha inferior do cabedal e centro traseiro; *Project From View* auxiliar apenas para alinhar o gráfico em "X" da lateral.
   - `Outsole_Tread`: *Box/Smart UV* ou projeção planar em `Z` para evitar distorção nos blocos.
2. **Mapas Externos (Pintura/Geração 2D — 2K/4K):**
   - `Upper_Graphic_Albedo.png` (sRGB): base preta com o "X" e pontilhados cinza-claros.
   - `Upper_Graphic_Mask.png` (Non-Color): máscara para controlar *Metallic*/*Roughness* e *Emission* sutil (efeito reflexivo).
   - `Outsole_Height.png` (Non-Color): mapa de altura/cavidade dos blocos (opcional se já houver geometria).
3. **Camadas Procedurais no Shader (Blender):**
   - **Malha (Knit):** `Wave Texture` / `Brick Texture` em escala alta alimentando *Bump* (`strength` baixa, `0.15–0.25`) e variação de *Roughness*.
   - **Diamantes da Entressola:** `Mapping` + `Voronoi` / `Brick` rotacionado em `45°` (`0.785398 rad`) mascarado na região posterior.
   - **Desgaste de Bordas:** `Ambient Occlusion` / `Geometry -> Pointiness` para escurecer frestas e suavizar brilho em quinas.

---

## 5. Checklist de Validação (QA)

- [ ] `Ctrl+A` -> *Rotation & Scale* aplicados em todos os objetos.
- [ ] Normais consistentes (`Shift+N`), sem faces invertidas.
- [ ] Sem *N-gons* críticos em áreas de dobra (cabedal e peito do pé).
- [ ] *Roughness* dentro de faixas realistas: borracha (`0.55–0.80`), knit (`0.75–0.92`), ilhoses metálicos (`0.25–0.45`).
- [ ] Render de conferência em *Cycles* comparando silhueta lateral, superior e inferior com `image_3bd0d6.jpg`.