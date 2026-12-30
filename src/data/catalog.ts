import { catalogPt } from './catalog.pt';
import type { Lang } from '@/lib/i18n';

export interface ColorOption { hex: string; name: string }
export interface ProductTag { label: string; hv: boolean }
export interface ProductSpec { label: string; text: string }
export interface Product {
  id: string;
  line: string;
  title: string;
  code: string;
  img: string;
  tags: ProductTag[];
  specs: ProductSpec[];
  sizes: string[];
  range: string;
  colors: ColorOption[];
  demo3d?: boolean;
}
export interface CatalogGroup { id: string; title: string; description: string; products: Product[] }

export const catalogGroups: CatalogGroup[] = [
  {
    "id": "poleras",
    "title": "Poleras corporativas",
    "description": "Piqué de uso diario para equipos administrativos, de atención y de terreno.",
    "products": [
      {
        "id": "polera_verde",
        "title": "Polera piqué / jersey manga corta verde botella",
        "code": "Colección 2026 · Línea poleras manga corta",
        "img": "polera_verde",
        "tags": [
          {
            "label": "100% algodón",
            "hv": false
          },
          {
            "label": "Logo bordado en pecho izquierdo",
            "hv": false
          },
          {
            "label": "Antipilling",
            "hv": false
          }
        ],
        "specs": [
          {
            "label": "Gramaje:",
            "text": "180 g/m². Tejido suave, fresco y resistente."
          },
          {
            "label": "Acabado:",
            "text": "Anti-pilling: evita motas tras los lavados."
          },
          {
            "label": "Personalización:",
            "text": "Logo en el pecho izquierdo, diseño bordado corporativo."
          }
        ],
        "sizes": [
          "S",
          "M",
          "L",
          "XL",
          "XXL",
          "3XL",
          "4XL",
          "5XL"
        ],
        "range": "",
        "colors": [
          {
            "hex": "#1F5C45",
            "name": "Verde botella"
          }
        ],
        "line": "Poleras corporativas"
      },
      {
        "id": "polo_ml",
        "title": "Polera polo premium manga larga azul marino",
        "code": "Código 02146 · Línea polo premium",
        "img": "polo_ml",
        "tags": [
          {
            "label": "Protección UV UPF50+",
            "hv": false
          },
          {
            "label": "Logo bordado en pecho izquierdo",
            "hv": false
          },
          {
            "label": "Piqué 230 g",
            "hv": false
          }
        ],
        "specs": [
          {
            "label": "Descripción:",
            "text": "Polo manga larga que combina algodón y poliéster para dar comodidad, resistencia y durabilidad en el trabajo."
          },
          {
            "label": "Características:",
            "text": "Calce regular, cuello y puños con tela rib, escote delantero con tres botones, e interior de escote trasero y hombros con cinta cubre costuras."
          },
          {
            "label": "Composición:",
            "text": "Tela piqué 60% algodón / 40% poliéster, de alto gramaje (230 g)."
          },
          {
            "label": "Atributos y certificación:",
            "text": "Solidez de color AATCC TM 125, antipilling, durabilidad dimensional y certificación UPF50+ AS/NZS 4399:2017."
          },
          {
            "label": "Personalización:",
            "text": "Logo en el pecho izquierdo, diseño bordado corporativo."
          }
        ],
        "sizes": [
          "S",
          "M",
          "L",
          "XL",
          "XXL",
          "3XL",
          "4XL",
          "5XL"
        ],
        "range": "",
        "colors": [
          {
            "hex": "#FFFFFF",
            "name": "Blanco"
          },
          {
            "hex": "#0B1F6B",
            "name": "Azul marino"
          },
          {
            "hex": "#D12F2F",
            "name": "Rojo"
          },
          {
            "hex": "#4A78E0",
            "name": "Azul"
          },
          {
            "hex": "#111111",
            "name": "Negro"
          }
        ],
        "line": "Poleras corporativas"
      }
    ]
  },
  {
    "id": "reflectantes",
    "title": "Poleras manga larga reflectantes",
    "description": "Alta visibilidad de día y de noche, con el logo de tu empresa al pecho.",
    "products": [
      {
        "id": "ml_azul",
        "title": "Polera manga larga con cinta reflectante (azul)",
        "code": "Código 01341-AZ · Línea poleras",
        "img": "ml_azul",
        "tags": [
          {
            "label": "Alta visibilidad",
            "hv": true
          },
          {
            "label": "Logo bordado en pecho izquierdo",
            "hv": false
          },
          {
            "label": "Calce slim",
            "hv": false
          }
        ],
        "specs": [
          {
            "label": "Composición:",
            "text": "Tela híbrida 60% algodón / 40% poliéster (180 g)."
          },
          {
            "label": "Personalización:",
            "text": "Logo en el pecho izquierdo, diseño bordado corporativo."
          },
          {
            "label": "Seguridad:",
            "text": "Cinta reflectante día/noche de 5 cm, termofijada en torso y hombros."
          }
        ],
        "sizes": [
          "S",
          "M",
          "L",
          "XL",
          "XXL",
          "3XL",
          "4XL",
          "5XL"
        ],
        "range": "",
        "colors": [
          {
            "hex": "#FFFFFF",
            "name": "Blanco"
          },
          {
            "hex": "#0B1F6B",
            "name": "Azul marino"
          },
          {
            "hex": "#D12F2F",
            "name": "Rojo"
          },
          {
            "hex": "#4A78E0",
            "name": "Azul"
          },
          {
            "hex": "#111111",
            "name": "Negro"
          }
        ],
        "line": "Poleras manga larga reflectantes"
      },
      {
        "id": "ml_roja",
        "title": "Polera manga larga con cinta reflectante (roja)",
        "code": "Código 01341-RJ · Línea poleras",
        "img": "ml_roja",
        "tags": [
          {
            "label": "Alta visibilidad",
            "hv": true
          },
          {
            "label": "Logo bordado en pecho izquierdo",
            "hv": false
          },
          {
            "label": "Calce slim",
            "hv": false
          }
        ],
        "specs": [
          {
            "label": "Composición:",
            "text": "Tela híbrida 60% algodón / 40% poliéster (180 g)."
          },
          {
            "label": "Personalización:",
            "text": "Logo en el pecho izquierdo, diseño bordado corporativo."
          },
          {
            "label": "Seguridad:",
            "text": "Cinta reflectante día/noche de 5 cm, termofijada en torso y hombros. Cuello y puños rib."
          }
        ],
        "sizes": [
          "S",
          "M",
          "L",
          "XL",
          "XXL",
          "3XL",
          "4XL",
          "5XL"
        ],
        "range": "",
        "colors": [
          {
            "hex": "#FFFFFF",
            "name": "Blanco"
          },
          {
            "hex": "#0B1F6B",
            "name": "Azul marino"
          },
          {
            "hex": "#D12F2F",
            "name": "Rojo"
          },
          {
            "hex": "#4A78E0",
            "name": "Azul"
          },
          {
            "hex": "#111111",
            "name": "Negro"
          }
        ],
        "line": "Poleras manga larga reflectantes"
      }
    ]
  },
  {
    "id": "termica",
    "title": "Línea térmica",
    "description": "Abrigo para faenas de frío, con cinta reflectante y bordado corporativo.",
    "products": [
      {
        "id": "micropolar",
        "title": "Polerón micropolar azul con cinta reflectante amarillo y gris",
        "code": "Código 03219 · Línea térmica y seguridad",
        "img": "micropolar",
        "tags": [
          {
            "label": "Reflectante bicolor amarillo/gris",
            "hv": true
          },
          {
            "label": "Logo bordado en pecho izquierdo",
            "hv": false
          },
          {
            "label": "Térmico 300 g",
            "hv": false
          }
        ],
        "specs": [
          {
            "label": "Descripción:",
            "text": "Micropolar manga larga liviano, resistente y térmico, con tratamiento antipilling."
          },
          {
            "label": "Cintas reflectantes:",
            "text": "Cinta de alta visibilidad de 5 cm (amarillo con gris) en torso y mangas."
          },
          {
            "label": "Composición:",
            "text": "Tela micropolar 100% poliéster de 300 g."
          },
          {
            "label": "Personalización:",
            "text": "Logo en el pecho izquierdo, diseño bordado corporativo."
          }
        ],
        "sizes": [
          "S",
          "M",
          "L",
          "XL",
          "XXL",
          "3XL",
          "4XL",
          "5XL"
        ],
        "range": "",
        "colors": [],
        "line": "Línea térmica"
      },
      {
        "id": "parka",
        "title": "Chaqueta térmica / parka 3-en-1 azul marino",
        "code": "Línea Performance Specs · Térmica e impermeable",
        "img": "parka",
        "tags": [
          {
            "label": "ANSI Class 3",
            "hv": true
          },
          {
            "label": "Logo bordado en pecho izquierdo",
            "hv": false
          },
          {
            "label": "Waterproof",
            "hv": false
          }
        ],
        "specs": [
          {
            "label": "Color y diseño:",
            "text": "Azul marino corporativo con diseño versátil 3-en-1."
          },
          {
            "label": "Interior:",
            "text": "Liner polar térmico desmontable, para usarla en toda estación."
          },
          {
            "label": "Personalización:",
            "text": "Logo en el pecho izquierdo, diseño bordado corporativo."
          },
          {
            "label": "Visibilidad:",
            "text": "Cintas reflectantes bajo norma ANSI Class 3."
          }
        ],
        "sizes": [
          "S",
          "M",
          "L",
          "XL",
          "XXL",
          "3XL",
          "4XL",
          "5XL"
        ],
        "range": "",
        "colors": [],
        "line": "Línea térmica"
      }
    ]
  },
  {
    "id": "cortavientos",
    "title": "Cortavientos ultralivianos ActiveX",
    "description": "Impermeables, livianos y con cinta reflectante bicolor gris/amarillo.",
    "products": [
      {
        "id": "cw_azul",
        "title": "Cortaviento ActiveX azul con cinta reflectante gris/amarillo",
        "code": "Código 12-06-320 · Línea cortaviento ActiveX",
        "img": "cw_azul",
        "tags": [
          {
            "label": "Reflectante bicolor gris/amarillo",
            "hv": true
          },
          {
            "label": "Logo bordado en pecho izquierdo",
            "hv": false
          },
          {
            "label": "Impermeable PA",
            "hv": false
          }
        ],
        "specs": [
          {
            "label": "Cinta reflectante:",
            "text": "Cinta bicolor gris/amarillo flúor en la zona media del torso."
          },
          {
            "label": "Personalización:",
            "text": "Logo en el pecho izquierdo, diseño bordado corporativo."
          },
          {
            "label": "Material:",
            "text": "Tela taslán 85 g/m², 100% poliéster, con revestimiento impermeable PA."
          }
        ],
        "sizes": [
          "S",
          "M",
          "L",
          "XL",
          "XXL",
          "3XL",
          "4XL",
          "5XL"
        ],
        "range": "",
        "colors": [],
        "line": "Cortavientos ultralivianos ActiveX"
      },
      {
        "id": "cw_rojo",
        "title": "Cortaviento ActiveX rojo con cinta reflectante gris/amarillo",
        "code": "Código 12-06-321 · Línea cortaviento ActiveX",
        "img": "cw_rojo",
        "tags": [
          {
            "label": "Reflectante bicolor gris/amarillo",
            "hv": true
          },
          {
            "label": "Logo bordado en pecho izquierdo",
            "hv": false
          },
          {
            "label": "Impermeable PA",
            "hv": false
          }
        ],
        "specs": [
          {
            "label": "Cinta reflectante:",
            "text": "Banda de seguridad bicolor (gris con bordes amarillo flúor) en el torso medio."
          },
          {
            "label": "Personalización:",
            "text": "Logo en el pecho izquierdo, diseño bordado corporativo."
          },
          {
            "label": "Composición:",
            "text": "Tela taslán 85 g/m² con revestimiento impermeable de PA."
          }
        ],
        "sizes": [
          "S",
          "M",
          "L",
          "XL",
          "XXL",
          "3XL",
          "4XL",
          "5XL"
        ],
        "range": "",
        "colors": [],
        "line": "Cortavientos ultralivianos ActiveX"
      },
      {
        "id": "cw_negro",
        "title": "Cortaviento ActiveX negro con cinta reflectante gris/amarillo",
        "code": "Código 12-06-322 · Línea cortaviento ActiveX",
        "img": "cw_negro",
        "tags": [
          {
            "label": "Reflectante bicolor gris/amarillo",
            "hv": true
          },
          {
            "label": "Logo bordado en pecho izquierdo",
            "hv": false
          },
          {
            "label": "Bolsa de autoguardado",
            "hv": false
          }
        ],
        "specs": [
          {
            "label": "Diseño guardable:",
            "text": "Ultraliviano, con ajuste elasticado en gorro y bastilla. Cierre doble carro; se guarda en su bolsa interior."
          },
          {
            "label": "Ventilación y gorro:",
            "text": "Ventilación en la espalda con malla interior. Gorro plegable en el cuello."
          },
          {
            "label": "Seguridad:",
            "text": "Cinta reflectante bicolor (gris/amarillo) de 5 cm, de día y de noche."
          },
          {
            "label": "Composición:",
            "text": "Tela taslán 85 g/m², 100% poliéster, impermeable PA."
          },
          {
            "label": "Personalización:",
            "text": "Logo en el pecho izquierdo, diseño bordado corporativo."
          }
        ],
        "sizes": [
          "S",
          "M",
          "L",
          "XL",
          "XXL",
          "3XL",
          "4XL",
          "5XL"
        ],
        "range": "",
        "colors": [],
        "line": "Cortavientos ultralivianos ActiveX"
      }
    ]
  },
  {
    "id": "pantalones",
    "title": "Pantalones de trabajo",
    "description": "Gabardina resistente, de uso diario o con cinta reflectante.",
    "products": [
      {
        "id": "cargo_gab",
        "title": "Pantalón cargo gabardina clásico multi-bolsillos",
        "code": "Código JNDT20062N · Línea pantalones de trabajo",
        "img": "cargo_gab",
        "tags": [
          {
            "label": "6 bolsillos",
            "hv": false
          },
          {
            "label": "Logo bordado corporativo",
            "hv": false
          },
          {
            "label": "Gabardina 200 g",
            "hv": false
          }
        ],
        "specs": [
          {
            "label": "Material:",
            "text": "Gabardina 100% poliéster de alto gramaje (200 g)."
          },
          {
            "label": "Personalización:",
            "text": "Logo bordado en el pecho izquierdo, incluido en el servicio."
          },
          {
            "label": "Distribución:",
            "text": "6 bolsillos multifuncionales, incluido un cargo con pinza y velcro."
          }
        ],
        "sizes": [
          "S",
          "M",
          "L",
          "XL",
          "XXL",
          "3XL",
          "4XL",
          "5XL"
        ],
        "range": "",
        "colors": [],
        "line": "Pantalones de trabajo"
      },
      {
        "id": "cargo_bicolor",
        "title": "Pantalón cargo gabardina bicolor día/noche reflectante",
        "code": "Código 10641 · Línea bicolor alta visibilidad",
        "img": "cargo_bicolor",
        "tags": [
          {
            "label": "Doble cinta reflectante",
            "hv": true
          },
          {
            "label": "Logo bordado corporativo",
            "hv": false
          },
          {
            "label": "Gabardina 180 g",
            "hv": false
          }
        ],
        "specs": [
          {
            "label": "Diseño:",
            "text": "Bicolor (azul / amarillo) con doble costura reforzada."
          },
          {
            "label": "Personalización:",
            "text": "Logo bordado en el pecho izquierdo, incluido en el servicio."
          },
          {
            "label": "Visibilidad:",
            "text": "Dos cintas reflectantes día/noche de 5 cm en las piernas."
          }
        ],
        "sizes": [
          "S",
          "M",
          "L",
          "XL",
          "XXL",
          "3XL",
          "4XL",
          "5XL"
        ],
        "range": "",
        "colors": [],
        "line": "Pantalones de trabajo"
      },
      {
        "id": "practical",
        "title": "Pantalón cargo gabardina bicolor Practical Line (reflectante)",
        "code": "Línea Practical · Línea especializada",
        "img": "practical",
        "tags": [
          {
            "label": "Cinta reflectante y porta-herramientas",
            "hv": true
          },
          {
            "label": "Logo bordado corporativo",
            "hv": false
          }
        ],
        "specs": [
          {
            "label": "Diseño operativo:",
            "text": "Azul marino con detalles contrastantes en rojo, en solapas y cintas de seguridad."
          },
          {
            "label": "Personalización:",
            "text": "Logo bordado en el pecho izquierdo, incluido en el servicio."
          },
          {
            "label": "Ergonomía y seguridad:",
            "text": "Cintas reflectantes integradas y bolsillos flotantes porta-herramientas."
          }
        ],
        "sizes": [
          "S",
          "M",
          "L",
          "XL",
          "XXL",
          "3XL",
          "4XL",
          "5XL"
        ],
        "range": "",
        "colors": [],
        "line": "Pantalones de trabajo"
      }
    ]
  },
  {
    "id": "calzado",
    "title": "Calzado de seguridad y ocupacional",
    "description": "Marca ActiveX. Suela antideslizante y aislante eléctrico.",
    "products": [
      {
        "id": "zap_s16",
        "title": "Zapato ocupacional S16 ActiveX",
        "code": "Código 07-01-097 · Marca ActiveX",
        "img": "zap_s16",
        "tags": [
          {
            "label": "Cuero plena flor",
            "hv": false
          },
          {
            "label": "Dieléctrico ASTM EH",
            "hv": false
          },
          {
            "label": "Certificación ISP",
            "hv": false
          }
        ],
        "specs": [
          {
            "label": "Aparado:",
            "text": "Cuero plena flor de 1,8 a 2,2 mm de espesor. Altura de caña: 100 mm."
          },
          {
            "label": "Suela:",
            "text": "Planta PU bidensidad antideslizante y antihidrocarburos."
          },
          {
            "label": "Protección y certificaciones:",
            "text": "Aislante eléctrico ASTM F2413-11 EH | ISO 20347 | ISP 2646."
          }
        ],
        "sizes": [],
        "range": "Tallas 34 a 47 (EU)",
        "colors": [],
        "line": "Calzado de seguridad y ocupacional"
      },
      {
        "id": "zap_ax2",
        "title": "Zapato AX2 ActiveX (calzado de seguridad)",
        "code": "Código 104-20-017 · Marca ActiveX",
        "img": "zap_ax2",
        "tags": [
          {
            "label": "Puntera y plantilla de acero",
            "hv": false
          },
          {
            "label": "Tejido Flyknit",
            "hv": false
          },
          {
            "label": "Aislante eléctrico",
            "hv": false
          },
          {
            "label": "Certificación ISP 6016",
            "hv": false
          }
        ],
        "specs": [
          {
            "label": "Descripción:",
            "text": "Calzado de seguridad de alto rendimiento, diseñado para dar protección, confort y durabilidad en ambientes exigentes."
          },
          {
            "label": "Materiales:",
            "text": "Parte superior en tejido Flyknit respirable (altura de caña: 80 mm) y forro textil tipo malla (mesh)."
          },
          {
            "label": "Protección:",
            "text": "Puntera de acero (SB) y plantilla antiperforación metálica (P)."
          },
          {
            "label": "Suela y dieléctrico:",
            "text": "Suela PU/PU bidensidad antideslizante y antihidrocarburos (FO). Aislante eléctrico ASTM F2413."
          },
          {
            "label": "Normativas:",
            "text": "CE EN ISO 20345:2022+A1:2024, ASTM F2413-24 e ISP EPP 6016."
          }
        ],
        "sizes": [],
        "range": "Tallas 34 a 46 (EU)",
        "colors": [],
        "demo3d": true,
        "line": "Calzado de seguridad y ocupacional"
      }
    ]
  }
];

export const allProducts: Product[] = catalogGroups.flatMap((g) => g.products);

export interface ProductTranslation {
  title: string;
  code: string;
  line: string;
  tags: string[];
  specs: Array<{ label: string; text: string }>;
  range: string;
  colors?: string[];
}

export interface CatalogOverlay {
  groups: Record<string, { title: string; description: string }>;
  products: Record<string, ProductTranslation>;
}

export function localizeCatalog(overlay: CatalogOverlay): CatalogGroup[] {
  return catalogGroups.map((group) => {
    const translatedGroup = overlay.groups[group.id];
    return {
      ...group,
      title: translatedGroup?.title ?? group.title,
      description: translatedGroup?.description ?? group.description,
      products: group.products.map((product) => {
        const translated = overlay.products[product.id];
        if (!translated) return product;
        return {
          ...product,
          title: translated.title,
          code: translated.code,
          line: translated.line,
          range: translated.range,
          tags: product.tags.map((tag, index) => ({
            ...tag,
            label: translated.tags[index] ?? tag.label,
          })),
          specs: product.specs.map((spec, index) => ({
            label: translated.specs[index]?.label ?? spec.label,
            text: translated.specs[index]?.text ?? spec.text,
          })),
          colors: product.colors.map((color, index) => ({
            ...color,
            name: translated.colors?.[index] ?? color.name,
          })),
        };
      }),
    };
  });
}

const CATALOG_BY_LANG: Record<Lang, CatalogGroup[]> = {
  es: catalogGroups,
  pt: localizeCatalog(catalogPt),
};

export function getCatalogGroups(lang: Lang): CatalogGroup[] {
  return CATALOG_BY_LANG[lang];
}
