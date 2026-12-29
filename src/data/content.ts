export const CONTACT = {
  phoneDisplay: '+56 9 8604 6376',
  phoneRaw: '56986046376',
  email: 'ventascorporativo@confeccionesdelrey.cl',
  domain: 'confeccionesdelrey.cl',
};

export const NAV_LINKS = [
  { label: 'Kits', href: '#kits' },
  { label: 'Catálogo 2026', href: '#catalogo' },
  { label: 'Normas', href: '#normas' },
  { label: 'Contacto', href: '#contacto' },
];

export const HERO_FACTS = [
  'Logo bordado incluido',
  'Tallas S a 5XL',
  'Calzado 34 a 47',
  'Despacho a todo Chile',
];

export const FEATURED_IDS = ['zap_ax2', 'parka', 'ml_azul', 'cargo_bicolor'];

export const STEPS = [
  {
    title: 'Definimos el cargo y el área',
    text: 'Qué prendas, qué normas y qué clima enfrenta cada equipo.',
  },
  {
    title: 'Armamos el kit por talla',
    text: 'Ropa de S a 5XL y calzado del 34 al 47.',
  },
  {
    title: 'Bordamos el logo',
    text: 'Logo en el pecho izquierdo, incluido en el servicio.',
  },
  {
    title: 'Entregamos en caja, con fechas',
    text: 'Cronograma de entrega acordado y cajas listas para repartir.',
  },
];

export const PRO360_ITEMS = [
  { img: 'cargo_bicolor-304.webp', label: 'Pantalón cargo bicolor' },
  { img: 'ml_azul-304.webp', label: 'Polo azul marino' },
  { img: 'zap_s16-304.webp', label: 'Zapato de seguridad' },
  { img: 'cw_azul-304.webp', label: 'Cortaviento navy' },
  { img: 'geologo-268.webp', label: 'Geólogo alta visibilidad' },
  { img: 'logo-152.webp', label: '1 logo bordado incluido' },
];

export const PRO360_PARTS = [
  {
    name: 'Pantalón cargo bicolor',
    text: 'Azul marino con bolsillos amarillos ripstop. Cintas reflectantes plateadas dobles.',
  },
  {
    name: 'Polo azul marino',
    text: 'Manga larga con reflectante amarillo/plateado en la cara frontal.',
  },
  { name: 'Zapato de seguridad', text: 'Punta reforzada.' },
  { name: 'Cortaviento navy', text: '1 unidad.' },
  {
    name: 'Geólogo amarillo de alta visibilidad',
    text: 'Código 06-10-055, norma NCh 3254:2011. Cinta reflectante de 2 pulgadas a 360 grados, solo 1 cara.',
  },
];

export const AREAS = [
  {
    title: 'Zonas pagas',
    desc: 'Equipos en zonas de cobro y control de acceso, visibles frente al tránsito.',
    kit: 'Polera manga larga reflectante, cortaviento ActiveX, pantalón cargo gabardina y zapato S16.',
    imgs: ['ml_azul', 'cw_azul', 'cargo_gab', 'zap_s16'],
  },
  {
    title: 'Mantenimiento',
    desc: 'Técnicos y operarios que trabajan en terreno, con herramientas y poca luz.',
    kit: 'Es el Kit Mantenimiento PRO360: pantalón bicolor, polo reflectante, cortaviento, geólogo y zapato de seguridad.',
    imgs: ['cargo_bicolor', 'ml_azul', 'cw_azul', 'geologo'],
  },
  {
    title: 'Conductores',
    desc: 'Choferes y operadores que se bajan del vehículo a cargar, revisar y entregar.',
    kit: 'Polera reflectante, cortaviento guardable, pantalón cargo gabardina y zapato S16.',
    imgs: ['ml_azul', 'cw_negro', 'cargo_gab', 'zap_s16'],
  },
  {
    title: 'Hospitales',
    desc: 'Auxiliares, personal de apoyo y servicios generales de centros de salud.',
    kit: 'Polo premium manga larga, cortaviento, pantalón cargo gabardina y zapato ocupacional.',
    imgs: ['polo_ml', 'cw_azul', 'cargo_gab', 'zap_s16'],
  },
  {
    title: 'Colegios',
    desc: 'Auxiliares, inspectores y personal de mantención de establecimientos.',
    kit: 'Polera piqué, polerón micropolar, pantalón cargo gabardina y zapato S16.',
    imgs: ['polera_verde', 'micropolar', 'cargo_gab', 'zap_s16'],
  },
  {
    title: 'Clubes deportivos',
    desc: 'Equipos de cancha, mantención de recintos y atención de público.',
    kit: 'Polera piqué, cortaviento ActiveX, polerón micropolar y pantalón cargo.',
    imgs: ['polera_verde', 'cw_rojo', 'micropolar', 'cargo_gab'],
  },
  {
    title: 'Construcción',
    desc: 'Obras con maquinaria, tránsito de vehículos y trabajo en altura o al aire libre.',
    kit: 'Pantalón bicolor reflectante, polera reflectante, parka 3-en-1 y zapato AX2 con puntera de acero.',
    imgs: ['cargo_bicolor', 'ml_azul', 'parka', 'zap_ax2'],
  },
  {
    title: 'Aseo en general',
    desc: 'Equipos de limpieza en edificios, oficinas, centros comerciales y recintos públicos.',
    kit: 'Polera piqué, cortaviento, pantalón cargo gabardina y zapato S16.',
    imgs: ['polera_verde', 'cw_azul', 'cargo_gab', 'zap_s16'],
  },
  {
    title: 'Guardias',
    desc: 'Seguridad en portería, rondas nocturnas y control de acceso.',
    kit: 'Parka 3-en-1, polerón micropolar reflectante, polo premium, pantalón cargo gabardina y zapato S16.',
    imgs: ['parka', 'micropolar', 'polo_ml', 'cargo_gab'],
  },
] as const;

export const BENEFITS = [
  {
    icon: 'package',
    title: 'Una autorización, un kit por colaborador',
    text: 'Aprobar un kit completo una vez es más simple que autorizar prenda por prenda. Cada colaborador recibe lo que su cargo requiere, sin compras repetidas ni excedentes, y el gasto queda claro desde la propuesta.',
  },
  {
    icon: 'timer',
    title: 'Tiempo y orden en cada entrega',
    text: 'Las cajas salen identificadas por cargo y talla, con un cronograma de entrega definido. Tu equipo reparte cajas en vez de armar pedidos, y sabes quién recibió qué y cuándo.',
  },
  {
    icon: 'layers',
    title: 'Menos pérdidas y desgaste en bodega',
    text: 'Las prendas sueltas y sin orden se extravían, se arrugan y se gastan guardadas. Un kit cerrado se guarda, se cuenta y se entrega como una sola unidad, cuando corresponde.',
  },
] as const;

export const NORMS = [
  {
    group: 'visibilidad',
    name: 'ANSI Class 3',
    desc: 'Nivel de alta visibilidad para quienes trabajan cerca de tránsito o maquinaria: cintas reflectantes en torso y mangas.',
    links: [{ label: 'Parka 3-en-1', href: '#product-parka' }],
  },
  {
    group: 'visibilidad',
    name: 'NCh 3254:2011',
    desc: 'Referencia indicada en el geólogo amarillo de alta visibilidad (cód. 06-10-055): cinta reflectante de 2 pulgadas a 360 grados, solo 1 cara.',
    links: [{ label: 'Geólogo del Kit PRO360', href: '#pro360' }],
  },
  {
    group: 'tela',
    name: 'AATCC TM 125',
    desc: 'Solidez del color: la prenda mantiene su tono tras el uso y los lavados.',
    links: [{ label: 'Polera polo premium manga larga', href: '#product-polo_ml' }],
  },
  {
    group: 'tela',
    name: 'AS/NZS 4399:2017',
    desc: 'Protección contra radiación UV (UPF50+) para trabajo al aire libre.',
    links: [{ label: 'Polera polo premium manga larga', href: '#product-polo_ml' }],
  },
  {
    group: 'calzado',
    name: 'ISO 20347',
    desc: 'Calzado ocupacional: requisitos de seguridad y comodidad para uso laboral.',
    links: [{ label: 'Zapato ocupacional S16', href: '#product-zap_s16' }],
  },
  {
    group: 'calzado',
    name: 'ISO 20345:2022+A1:2024',
    desc: 'Calzado de seguridad: puntera de acero (SB), plantilla antiperforación (P) y suela antihidrocarburos (FO).',
    links: [{ label: 'Zapato AX2', href: '#product-zap_ax2' }],
  },
  {
    group: 'certificacion',
    name: 'ASTM F2413',
    desc: 'Norma de calzado de protección. Incluye el aislante eléctrico (EH): protege del paso de corriente en suelos energizados.',
    links: [
      { label: 'S16 (F2413-11 EH)', href: '#product-zap_s16' },
      { label: 'AX2 (F2413-24)', href: '#product-zap_ax2' },
    ],
  },
  {
    group: 'certificacion',
    name: 'ISP 2646 · ISP EPP 6016',
    desc: 'Certificación del Instituto de Salud Pública de Chile para elementos de protección personal.',
    links: [
      { label: 'S16 (2646)', href: '#product-zap_s16' },
      { label: 'AX2 (6016)', href: '#product-zap_ax2' },
    ],
  },
];

export const QUOTE_INCLUDES = [
  'Kit armado por cargo y por talla.',
  'Ficha técnica de materiales y normas.',
  'Muestra del bordado de tu logo.',
  'Cronograma de entrega.',
];

export const RFQ_AREAS = [
  'Zonas pagas',
  'Mantenimiento',
  'Conductores',
  'Hospitales',
  'Colegios',
  'Clubes deportivos',
  'Construcción',
  'Aseo en general',
  'Guardias',
  'Otra',
];

export const AREA_IMG: Record<string, string> = {
  ml_azul: 'ml_azul-304.webp',
  cw_azul: 'cw_azul-304.webp',
  cargo_gab: 'cargo_gab-304.webp',
  zap_s16: 'zap_s16-304.webp',
  cargo_bicolor: 'cargo_bicolor-304.webp',
  geologo: 'geologo-268.webp',
  cw_negro: 'cw_negro-304.webp',
  polo_ml: 'polo_ml-304.webp',
  polera_verde: 'polera_verde-304.webp',
  micropolar: 'micropolar-304.webp',
  cw_rojo: 'cw_rojo-304.webp',
  parka: 'parka-304.webp',
  zap_ax2: 'zap_ax2-304.webp',
};

export const AREA_LABEL: Record<string, string> = {
  ml_azul: 'Polera manga larga reflectante',
  cw_azul: 'Cortaviento ActiveX azul',
  cargo_gab: 'Pantalón cargo gabardina',
  zap_s16: 'Zapato ocupacional S16',
  cargo_bicolor: 'Pantalón cargo bicolor',
  geologo: 'Geólogo alta visibilidad',
  cw_negro: 'Cortaviento guardable negro',
  polo_ml: 'Polo premium manga larga',
  polera_verde: 'Polera piqué verde',
  micropolar: 'Polerón micropolar',
  cw_rojo: 'Cortaviento ActiveX rojo',
  parka: 'Parka 3-en-1',
  zap_ax2: 'Zapato AX2 con puntera de acero',
};
