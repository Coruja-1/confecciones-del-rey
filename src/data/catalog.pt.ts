import type { CatalogOverlay } from './catalog';

export const catalogPt: CatalogOverlay = {
  groups: {
    poleras: {
      title: 'Camisetas corporativas',
      description: 'Piquê de uso diário para equipes administrativas, de atendimento e de campo.',
    },
    reflectantes: {
      title: 'Camisetas de manga longa refletivas',
      description: 'Alta visibilidade de dia e à noite, com o logotipo da sua empresa no peito.',
    },
    termica: {
      title: 'Linha térmica',
      description: 'Aquecimento para operações no frio, com faixa refletiva e bordado corporativo.',
    },
    cortavientos: {
      title: 'Corta-ventos ultraleves ActiveX',
      description: 'Impermeáveis, leves e com faixa refletiva bicolor cinza/amarela.',
    },
    pantalones: {
      title: 'Calças de trabalho',
      description: 'Gabardina resistente, para uso diário ou com faixa refletiva.',
    },
    calzado: {
      title: 'Calçados de segurança e ocupacional',
      description: 'Marca ActiveX. Solado antiderrapante e isolamento elétrico.',
    },
  },
  products: {
    polera_verde: {
      title: 'Camiseta piquê / malha de manga curta verde-garrafa',
      code: 'Coleção 2026 · Linha camisetas de manga curta',
      line: 'Camisetas corporativas',
      tags: ['100% algodão', 'Logotipo bordado no peito esquerdo', 'Antipilling'],
      specs: [
        { label: 'Gramatura:', text: '180 g/m². Tecido macio, fresco e resistente.' },
        { label: 'Acabamento:', text: 'Antipilling: evita bolinhas após as lavagens.' },
        {
          label: 'Personalização:',
          text: 'Logotipo no peito esquerdo, design bordado corporativo.',
        },
      ],
      range: '',
      colors: ['Verde-garrafa'],
    },
    polo_ml: {
      title: 'Camisa polo premium de manga longa azul-marinho',
      code: 'Código 02146 · Linha camisa polo premium',
      line: 'Camisetas corporativas',
      tags: ['Proteção UV UPF50+', 'Logotipo bordado no peito esquerdo', 'Piquê 230 g'],
      specs: [
        {
          label: 'Descrição:',
          text: 'Camisa polo de manga longa que combina algodão e poliéster para oferecer conforto, resistência e durabilidade no trabalho.',
        },
        {
          label: 'Características:',
          text: 'Modelagem regular, gola e punhos em tecido rib, abertura frontal com três botões e interior da gola traseira e dos ombros com fita cobrindo as costuras.',
        },
        {
          label: 'Composição:',
          text: 'Tecido piquê 60% algodão / 40% poliéster, de alta gramatura (230 g).',
        },
        {
          label: 'Atributos e certificação:',
          text: 'Solidez da cor AATCC TM 125, antipilling, durabilidade dimensional e certificação UPF50+ AS/NZS 4399:2017.',
        },
        {
          label: 'Personalização:',
          text: 'Logotipo no peito esquerdo, design bordado corporativo.',
        },
      ],
      range: '',
      colors: ['Branco', 'Azul-marinho', 'Vermelho', 'Azul', 'Preto'],
    },
    ml_azul: {
      title: 'Camiseta de manga longa com faixa refletiva (azul)',
      code: 'Código 01341-AZ · Linha camisetas',
      line: 'Camisetas de manga longa refletivas',
      tags: ['Alta visibilidade', 'Logotipo bordado no peito esquerdo', 'Modelagem slim'],
      specs: [
        { label: 'Composição:', text: 'Tecido híbrido 60% algodão / 40% poliéster (180 g).' },
        {
          label: 'Personalização:',
          text: 'Logotipo no peito esquerdo, design bordado corporativo.',
        },
        {
          label: 'Segurança:',
          text: 'Faixa refletiva dia/noite de 5 cm, termofixada no tronco e nos ombros.',
        },
      ],
      range: '',
      colors: ['Branco', 'Azul-marinho', 'Vermelho', 'Azul', 'Preto'],
    },
    ml_roja: {
      title: 'Camiseta de manga longa com faixa refletiva (vermelha)',
      code: 'Código 01341-RJ · Linha camisetas',
      line: 'Camisetas de manga longa refletivas',
      tags: ['Alta visibilidade', 'Logotipo bordado no peito esquerdo', 'Modelagem slim'],
      specs: [
        { label: 'Composição:', text: 'Tecido híbrido 60% algodão / 40% poliéster (180 g).' },
        {
          label: 'Personalização:',
          text: 'Logotipo no peito esquerdo, design bordado corporativo.',
        },
        {
          label: 'Segurança:',
          text: 'Faixa refletiva dia/noite de 5 cm, termofixada no tronco e nos ombros. Gola e punhos em rib.',
        },
      ],
      range: '',
      colors: ['Branco', 'Azul-marinho', 'Vermelho', 'Azul', 'Preto'],
    },
    micropolar: {
      title: 'Moletom micropolar azul com faixa refletiva amarela e cinza',
      code: 'Código 03219 · Linha térmica e segurança',
      line: 'Linha térmica',
      tags: ['Refletivo bicolor amarelo/cinza', 'Logotipo bordado no peito esquerdo', 'Térmico 300 g'],
      specs: [
        {
          label: 'Descrição:',
          text: 'Moletom micropolar de manga longa, leve, resistente e térmico, com tratamento antipilling.',
        },
        {
          label: 'Faixas refletivas:',
          text: 'Faixa de alta visibilidade de 5 cm (amarela com cinza) no tronco e nas mangas.',
        },
        { label: 'Composição:', text: 'Tecido micropolar 100% poliéster de 300 g.' },
        {
          label: 'Personalização:',
          text: 'Logotipo no peito esquerdo, design bordado corporativo.',
        },
      ],
      range: '',
    },
    parka: {
      title: 'Jaqueta térmica / parka 3 em 1 azul-marinho',
      code: 'Linha Performance Specs · Térmica e impermeável',
      line: 'Linha térmica',
      tags: ['ANSI Class 3', 'Logotipo bordado no peito esquerdo', 'Impermeável'],
      specs: [
        {
          label: 'Cor e design:',
          text: 'Azul-marinho corporativo com design versátil 3 em 1.',
        },
        {
          label: 'Forro:',
          text: 'Forro polar térmico removível, para usar em todas as estações.',
        },
        {
          label: 'Personalização:',
          text: 'Logotipo no peito esquerdo, design bordado corporativo.',
        },
        { label: 'Visibilidade:', text: 'Faixas refletivas conforme a norma ANSI Class 3.' },
      ],
      range: '',
    },
    cw_azul: {
      title: 'Corta-vento ActiveX azul com faixa refletiva cinza/amarela',
      code: 'Código 12-06-320 · Linha corta-vento ActiveX',
      line: 'Corta-ventos ultraleves ActiveX',
      tags: ['Refletivo bicolor cinza/amarelo', 'Logotipo bordado no peito esquerdo', 'Impermeável PA'],
      specs: [
        {
          label: 'Faixa refletiva:',
          text: 'Faixa bicolor cinza/amarelo fluorescente na parte central do tronco.',
        },
        {
          label: 'Personalização:',
          text: 'Logotipo no peito esquerdo, design bordado corporativo.',
        },
        {
          label: 'Material:',
          text: 'Tecido taslan 85 g/m², 100% poliéster, com revestimento impermeável PA.',
        },
      ],
      range: '',
    },
    cw_rojo: {
      title: 'Corta-vento ActiveX vermelho com faixa refletiva cinza/amarela',
      code: 'Código 12-06-321 · Linha corta-vento ActiveX',
      line: 'Corta-ventos ultraleves ActiveX',
      tags: ['Refletivo bicolor cinza/amarelo', 'Logotipo bordado no peito esquerdo', 'Impermeável PA'],
      specs: [
        {
          label: 'Faixa refletiva:',
          text: 'Faixa de segurança bicolor (cinza com bordas amarelo fluorescente) no tronco.',
        },
        {
          label: 'Personalização:',
          text: 'Logotipo no peito esquerdo, design bordado corporativo.',
        },
        {
          label: 'Composição:',
          text: 'Tecido taslan 85 g/m² com revestimento impermeável de PA.',
        },
      ],
      range: '',
    },
    cw_negro: {
      title: 'Corta-vento ActiveX preto com faixa refletiva cinza/amarela',
      code: 'Código 12-06-322 · Linha corta-vento ActiveX',
      line: 'Corta-ventos ultraleves ActiveX',
      tags: ['Refletivo bicolor cinza/amarelo', 'Logotipo bordado no peito esquerdo', 'Bolsa de armazenamento próprio'],
      specs: [
        {
          label: 'Design dobrável:',
          text: 'Ultraleve, com ajuste elástico no capuz e na bainha. Zíper com dois cursores; guarda-se na bolsa interna.',
        },
        {
          label: 'Ventilação e capuz:',
          text: 'Ventilação nas costas com malha interna. Capuz dobrável no pescoço.',
        },
        {
          label: 'Segurança:',
          text: 'Faixa refletiva bicolor (cinza/amarelo) de 5 cm, de dia e de noite.',
        },
        {
          label: 'Composição:',
          text: 'Tecido taslan 85 g/m², 100% poliéster, impermeável PA.',
        },
        {
          label: 'Personalização:',
          text: 'Logotipo no peito esquerdo, design bordado corporativo.',
        },
      ],
      range: '',
    },
    cargo_gab: {
      title: 'Calça cargo em gabardina clássica multibolsos',
      code: 'Código JNDT20062N · Linha calças de trabalho',
      line: 'Calças de trabalho',
      tags: ['6 bolsos', 'Logotipo bordado corporativo', 'Gabardina 200 g'],
      specs: [
        { label: 'Material:', text: 'Gabardina 100% poliéster de alta gramatura (200 g).' },
        {
          label: 'Personalização:',
          text: 'Logotipo bordado no peito esquerdo, incluído no serviço.',
        },
        {
          label: 'Disposição:',
          text: '6 bolsos multifuncionais, incluindo um cargo com prega e velcro.',
        },
      ],
      range: '',
    },
    cargo_bicolor: {
      title: 'Calça cargo em gabardina bicolor dia/noite refletiva',
      code: 'Código 10641 · Linha bicolor alta visibilidade',
      line: 'Calças de trabalho',
      tags: ['Faixa refletiva dupla', 'Logotipo bordado corporativo', 'Gabardina 180 g'],
      specs: [
        {
          label: 'Design:',
          text: 'Bicolor (azul / amarelo) com costura dupla reforçada.',
        },
        {
          label: 'Personalização:',
          text: 'Logotipo bordado no peito esquerdo, incluído no serviço.',
        },
        {
          label: 'Visibilidade:',
          text: 'Duas faixas refletivas dia/noite de 5 cm nas pernas.',
        },
      ],
      range: '',
    },
    practical: {
      title: 'Calça cargo em gabardina bicolor Practical Line (refletiva)',
      code: 'Linha Practical · Linha especializada',
      line: 'Calças de trabalho',
      tags: ['Faixa refletiva e porta-ferramentas', 'Logotipo bordado corporativo'],
      specs: [
        {
          label: 'Design operacional:',
          text: 'Azul-marinho com detalhes contrastantes em vermelho, nas abas e faixas de segurança.',
        },
        {
          label: 'Personalização:',
          text: 'Logotipo bordado no peito esquerdo, incluído no serviço.',
        },
        {
          label: 'Ergonomia e segurança:',
          text: 'Faixas refletivas integradas e bolsos flutuantes porta-ferramentas.',
        },
      ],
      range: '',
    },
    zap_s16: {
      title: 'Calçado ocupacional S16 ActiveX',
      code: 'Código 07-01-097 · Marca ActiveX',
      line: 'Calçados de segurança e ocupacional',
      tags: ['Couro plena-flor', 'Dielétrico ASTM EH', 'Certificação ISP'],
      specs: [
        {
          label: 'Cabedal:',
          text: 'Couro plena-flor de 1,8 a 2,2 mm de espessura. Altura da caneleira: 100 mm.',
        },
        {
          label: 'Solado:',
          text: 'Solado PU bidensidade antiderrapante e resistente a hidrocarbonetos.',
        },
        {
          label: 'Proteção e certificações:',
          text: 'Isolante elétrico ASTM F2413-11 EH | ISO 20347 | ISP 2646.',
        },
      ],
      range: 'Tamanhos 34 a 47 (EU)',
    },
    zap_ax2: {
      title: 'Calçado AX2 ActiveX (calçado de segurança)',
      code: 'Código 104-20-017 · Marca ActiveX',
      line: 'Calçados de segurança e ocupacional',
      tags: ['Biqueira e palmilha de aço', 'Tecido Flyknit', 'Isolante elétrico', 'Certificação ISP 6016'],
      specs: [
        {
          label: 'Descrição:',
          text: 'Calçado de segurança de alto desempenho, projetado para oferecer proteção, conforto e durabilidade em ambientes exigentes.',
        },
        {
          label: 'Materiais:',
          text: 'Cabedal em tecido Flyknit respirável (altura da caneleira: 80 mm) e forro têxtil tipo malha (mesh).',
        },
        {
          label: 'Proteção:',
          text: 'Biqueira de aço (SB) e palmilha antiperfuração metálica (P).',
        },
        {
          label: 'Solado e dielétrico:',
          text: 'Solado PU/PU bidensidade antiderrapante e resistente a hidrocarbonetos (FO). Isolante elétrico ASTM F2413.',
        },
        {
          label: 'Normas:',
          text: 'CE EN ISO 20345:2022+A1:2024, ASTM F2413-24 e ISP EPP 6016.',
        },
      ],
      range: 'Tamanhos 34 a 46 (EU)',
    },
  },
};
