# Objetos 3D

Pasta para os arquivos de modelos 3D do site.

## Uso atual

- **Zapato AX2 ActiveX (calzado de seguridad)** — demo de visualização 3D com rotação no hover.
- Cole o arquivo nesta pasta: `site/assets/3d/`.

## Novo modelo gerado em Blood

- **`zapato-ax2-blood.glb`** — novo GLB do calçado de segurança AX2 ActiveX, gerado proceduralmente **100% pela linguagem Blood** (geometria, normais, UVs, texturas PBR PNG com deflate/CRC32 nativos do Blood e empacotamento glTF 2.0 binário, incluindo `KHR_materials_specular`). Não substitui `zapato-ax2-activex.glb`.
- **`zapato-ax2-blood-preview.webp`** — prévia estática renderizada no Blender Cycles (pode servir de fallback estático).
- Referências usadas desta pasta: `Gemini_Generated_Image_d967cad2ef84ac34.jpeg` (silhueta, gráfico em "X", pontilhados reflexivos, colarinho, losangos da entressola e blocos do solado), `blender_modeling_texturing_guide.md` (partes modulares, escala ~`0.29 m` e faixas PBR) e convenções deste README (eixo **Y para cima**, frente em **+Z**, origem centralizada em X/Z, base do solado em `Y = 0`).
- Especificações: 17 nós/peças modulares (`Upper_Knit`, `Toe_Cap`, `Heel_Counter`, `Eyestay_Rim`, `Collar_Lining`, `Tongue`, `Pull_Tab`, `Insole_Base`, `Midsole`, `Foxing_Rim`, `Outsole_Base`, `Midsole_Wave_Ridge`, `Outsole_Tread`, `Accent_Piping`, `Eyelets`, `Laces_Curve`, `Lace_Tips`), ~121,6 mil triângulos, 7 texturas PNG embutidas, ~4,63 MB (dentro da meta de 5 MB).
- Código-fonte e instruções de regeneração: [`scripts/blood-shoe/README.md`](../../../scripts/blood-shoe/README.md).

## Formatos aceitos

| Formato | Observação |
|---|---|
| `.glb` (preferido) | Arquivo único, com malha, materiais e texturas embutidos. Melhor opção para web. |
| `.gltf` + `.bin` + texturas | Coloque todos os arquivos juntos nesta pasta ou em subpasta própria. |
| `.obj` + `.mtl` + texturas | Aceito, mas preferir `.glb` se houver como exportar. |
| `.fbx` / `.blend` / `.usdz` | Evitar; converter para `.glb` antes. |

## Convenção de nome

```
zapato-ax2-activex.glb
```

## Requisitos técnicos recomendados

- Eixo **Y para cima**, frente do calçado apontando para **+Z**.
- Modelo centralizado na origem; escala real ou normalizada para caber em ~1 unidade.
- Tamanho ideal: **até 5 MB** (aceitável até ~10 MB; acima disso otimizar com Draco/meshopt e texturas WebP/JPEG em 1K–2K).
- Se as texturas forem separadas, manter os caminhos relativos corretos dentro do `.gltf`.
- Uma malha por material já é suficiente; não é necessário rig, animação ou armature.

## Próximo passo

Com o arquivo nesta pasta, a demo será construída em página própria (canvas Three.js) com:

1. Carregamento sob demanda do `.glb`.
2. Rotação suave em torno do eixo Y enquanto o ponteiro está sobre o modelo.
3. Retorno à pose inicial ao sair do hover.
4. Arrastar para girar no toque (mobile).
5. Luz de estúdio, sombra de contato e fallback estático para `prefers-reduced-motion`/falha de carregamento.
