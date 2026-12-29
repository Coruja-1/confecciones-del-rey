# Gerador de calçado 3D em Blood

Gera um arquivo `.glb` (glTF 2.0 binário) do calçado de segurança **Zapato AX2 ActiveX** a partir de código paramétrico em **Blood 0.0.25**, sem bibliotecas externas de modelagem.

## Saída

Por padrão, o pacote escreve em `../../site/assets/3d/zapato-ax2-blood.glb` (ou no caminho passado como primeiro argumento após `--`). Texturas PBR (albedo do knit com gráfico em "X" e faixas reflexivas, ORM/AO, normal map do knit, normal map de losangos da entressola, grão do borracho, textura do cadarço e listras do puxador) são sintetizadas em Blood e codificadas como PNG usando `std.compress.deflate.deflate_zlib_level` e `std.hash.crc32`.

## Arquivos

| Arquivo | Papel |
|---|---|
| `package.blood` | Manifesto do pacote (`entry: "blood_shoe.main"`). |
| `main.blood` | Ponto de entrada: gera texturas, geometria e grava o `.glb` via `std.sys.Fs.write_atomic`. |
| `math3d.blood` | Vetores `V3`/`V2`, Bézier, Catmull-Rom, `smoothstep`, conversão sRGB→linear e ruído determinístico. |
| `pngtex.blood` | Encoder PNG próprio (chunks, CRC-32, zlib) e texturas PBR procedurais. |
| `meshbuf.blood` | Buffers de malha, índices CCW, normais por área/soldadas e geradores de tubos, toros e blocos biselados. |
| `last_shape.blood` | Forma (last) do sapato: planta `footprint_w(z)`, rocker `ground_y(z)` e superfície do cabedal `upper_pos(u, v)`. |
| `shoe_parts.blood` | Constrói as 17 peças modulares (cabedal, sobreposições, colarinho, lingueta, entressola, solado com lugs e detalhe oval, ilhoses, cadarços, piping). |
| `glb_writer.blood` | Monta JSON + buffer BIN com alinhamento de 4 bytes, acessores com `min`/`max` em `POSITION` e materiais PBR. |
| `shoe_tests.blood` | Testes unitários/de integração (`blood test`). |
| `render_preview.py` | Script opcional do Blender headless para inspeção visual em 6 vistas (`Cycles`). |
| `render_hero.py` | Render estático de estúdio (fallback WebP/PNG). |

## Como executar

No Windows, se `blood` não estiver no `PATH`, o binário instalado fica em `$env:LOCALAPPDATA\Programs\Blood\bin\blood.exe`:

```powershell
$B = "$env:LOCALAPPDATA\Programs\Blood\bin\blood.exe"
Set-Location scripts/blood-shoe

# Testes e portões de qualidade
& $B test --all-reaching
& $B check
& $B lint

# Compilar binário nativo e gerar o GLB
& $B build -o "$env:TEMP\blood_shoe_gen.exe"
& "$env:TEMP\blood_shoe_gen.exe" "D:\Projetos\AI\OpenCode\site-reform-confecciones\site\assets\3d\zapato-ax2-blood.glb"

# Alternativa sem build explícito (compila e executa via Blood):
& $B run --release -- "D:\Projetos\AI\OpenCode\site-reform-confecciones\site\assets\3d\zapato-ax2-blood.glb"
```

O gerador é determinístico (mesma entrada produz o mesmo SHA-256).

## Prévia no Blender (opcional, sem abrir a GUI)

```powershell
$glb = "D:\Projetos\AI\OpenCode\site-reform-confecciones\site\assets\3d\zapato-ax2-blood.glb"
& "C:\Program Files\Blender Foundation\Blender 5.0\blender.exe" -b --factory-startup -P scripts/blood-shoe/render_preview.py -- $glb "$env:TEMP\shoe_previews"
& "C:\Program Files\Blender Foundation\Blender 5.0\blender.exe" -b --factory-startup -P scripts/blood-shoe/render_hero.py -- $glb "$env:TEMP\shoe_hero.png"
```
