import { Product } from '../models/product.model';

export const MOCK_PRODUCTS: Product[] = [
  {
<<<<<<< HEAD
    id: 1,
=======
    id: 135,
    code: "18189",
    name: "BLUSA HELENA",
    slug: "blusa-helena-18189",
    brand: "cashier",
    catalog: "Golden Hours",
    category: "Blusa",
    price: 238.00,
    description: "BLUSA HELENA do catálogo Golden Hours.",
    composition: "100% POLIÉSTER",
    images: [
      "assets/cashier/golden-hours/18189-1.jpg",
      "assets/cashier/golden-hours/18189-2.jpg",
      "assets/cashier/golden-hours/18189-3.jpg",
      "assets/cashier/golden-hours/18189-peca.jpg",
    ],
    colors: [
      { name: "Branco", hex: "#F8F8F4" },
      { name: "Preto", hex: "#111111" }
    ],
    sizes: ["PP", "P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 136,
    code: "18164",
    name: "SAIA TALITA",
    slug: "saia-talita-18164",
    brand: "cashier",
    catalog: "Golden Hours",
    category: "Saia",
    price: 296.00,
    description: "SAIA TALITA do catálogo Golden Hours.",
    composition: "100% POLIÉSTER",
    images: [
      "assets/cashier/golden-hours/18164-1.jpg",
      "assets/cashier/golden-hours/18164-2.jpg",
      "assets/cashier/golden-hours/18164-peca.jpg",
    ],
    colors: [
      { name: "Branco", hex: "#F8F8F4" },
      { name: "Preto", hex: "#111111" }
    ],
    sizes: ["PP", "P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 137,
    code: "18178",
    name: "CHAMISE RENATA",
    slug: "chamise-renata-18178",
    brand: "cashier",
    catalog: "Golden Hours",
    category: "Chemise",
    price: 356.00,
    description: "CHAMISE RENATA do catálogo Golden Hours.",
    composition: "64% VISCOSE 36% POLIÉSTER",
    images: [
      "assets/cashier/golden-hours/18178-1.jpg",
      "assets/cashier/golden-hours/18178-2.jpg",
      "assets/cashier/golden-hours/18178-peca.jpg",
    ],
    colors: [
      { name: "Vermelho", hex: "#C62828" },
      { name: "Preto", hex: "#111111" },
      { name: "Bege", hex: "#D9C8AD" },
      { name: "Azul", hex: "#7FA8D8" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 138,
    code: "18184",
    name: "VESTIDO NOEMI",
    slug: "vestido-noemi-18184",
    brand: "cashier",
    catalog: "Golden Hours",
    category: "Vestido",
    price: 296.00,
    description: "VESTIDO NOEMI do catálogo Golden Hours.",
    composition: "100% POLIÉSTER",
    images: [
      "assets/cashier/golden-hours/18184-2.jpg",
      "assets/cashier/golden-hours/18184-1.jpg",
      "assets/cashier/golden-hours/18184-3.jpg",
      "assets/cashier/golden-hours/18184-peca.jpg",
    ],
    colors: [
      { name: "Off White", hex: "#F8F3EA" },
      { name: "Champagne", hex: "#E8D7B7" }
    ],
    sizes: ["PP", "P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 139,
    code: "18184",
    name: "BLUSA BRUNA",
    slug: "blusa-bruna-18184-blusa-bruna",
    brand: "cashier",
    catalog: "Golden Hours",
    category: "Blusa",
    price: 156.00,
    description: "BLUSA BRUNA do catálogo Golden Hours.",
    composition: "100% POLIÉSTER",
    images: [
      "assets/cashier/golden-hours/18184-1.jpg",
      "assets/cashier/golden-hours/18184-2.jpg",
      "assets/cashier/golden-hours/18184-3.jpg",
    ],
    colors: [
      { name: "Off White", hex: "#F8F3EA" },
      { name: "Champagne", hex: "#E8D7B7" }
    ],
    sizes: ["PP", "P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 140,
    code: "18191",
    name: "BLUSA LAUREN",
    slug: "blusa-lauren-18191",
    brand: "cashier",
    catalog: "Golden Hours",
    category: "Blusa",
    price: 156.00,
    description: "BLUSA LAUREN do catálogo Golden Hours.",
    composition: "92% POLIAMIDA 08% ELASTANO",
    images: [
      "assets/cashier/golden-hours/18184-blusa-bruna-peca.jpg",
    ],
    colors: [
      { name: "Off White", hex: "#F8F3EA" },
      { name: "Turquesa", hex: "#55C8C2" },
      { name: "Black", hex: "#111111" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 141,
    code: "18149",
    name: "BODY LIAH",
    slug: "body-liah-18149",
    brand: "cashier",
    catalog: "Golden Hours",
    category: "Body",
    price: 238.00,
    description: "BODY LIAH do catálogo Golden Hours.",
    composition: "92% POLIAMIDA 08% ELASTANO",
    images: [
      "assets/cashier/golden-hours/18191-peca.jpg",
    ],
    colors: [
      { name: "Marinho", hex: "#0B1F3A" },
      { name: "Marrom", hex: "#6B3F2A" },
      { name: "Preto", hex: "#111111" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 142,
    code: "18029",
    name: "T-SHIRT AMANDA",
    slug: "t-shirt-amanda-18029",
    brand: "cashier",
    catalog: "Golden Hours",
    category: "Camiseta",
    price: 156.00,
    description: "T-SHIRT AMANDA do catálogo Golden Hours.",
    composition: "100% ALGODÃO",
    images: [
      "assets/cashier/golden-hours/18149-peca.jpg",
    ],
    colors: [
      { name: "Marrom", hex: "#6B3F2A" },
      { name: "Branco", hex: "#F8F8F4" },
      { name: "Preto", hex: "#111111" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 194,
    code: "90001",
    name: "Regata com alças",
    slug: "regata-com-al-as-90001",
    brand: "kesses",
    catalog: "Catálogo 1",
    category: "Regata",
    price: 199.90,
    description: "Regata com alças. Código provisório para identificação da mídia.",
    composition: "Não informada",
    images: [
      "assets/kesses/catalogo-1/90001-2.jpg",
      "assets/kesses/catalogo-1/90001-1.jpg",
    ],
    colors: [{ name: "Azul", hex: "#89B8DE" }, { name: "Marinho", hex: "#17284D" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-08"
  },
  {
    id: 195,
    code: "90002",
    name: "Shorts listrado",
    slug: "shorts-listrado-90002",
    brand: "kesses",
    catalog: "Catálogo 1",
    category: "Shorts",
    price: 259.90,
    description: "Shorts listrado. Código provisório para identificação da mídia.",
    composition: "Não informada",
    images: [
      "assets/kesses/catalogo-1/90002-2.jpg",
      "assets/kesses/catalogo-1/90002-1.jpg",
    ],
    colors: [{ name: "Amarelo", hex: "#E8D29A" }, { name: "Marrom", hex: "#705340" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-08"
  },
  {
    id: 196,
    code: "90003",
    name: "Blusa fluida marinho",
    slug: "blusa-fluida-marinho-90003",
    brand: "kesses",
    catalog: "Catálogo 1",
    category: "Blusa",
    price: 239.90,
    description: "Blusa fluida marinho. Código provisório para identificação da mídia.",
    composition: "Não informada",
    images: [
      "assets/kesses/catalogo-1/90003-2.jpg",
      "assets/kesses/catalogo-1/90003-1.jpg",
    ],
    colors: [{ name: "Marinho", hex: "#17284D" }, { name: "Off", hex: "#F7F1E8" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-08"
  },
  {
    id: 197,
    code: "90004",
    name: "Calça fluida",
    slug: "cal-a-fluida-90004",
    brand: "kesses",
    catalog: "Catálogo 1",
    category: "Calça",
    price: 299.90,
    description: "Calça fluida. Código provisório para identificação da mídia.",
    composition: "Não informada",
    images: [
      "assets/kesses/catalogo-1/90004-2.jpg",
      "assets/kesses/catalogo-1/90004-1.jpg",
    ],
    colors: [{ name: "Marinho", hex: "#17284D" }, { name: "Off", hex: "#F7F1E8" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-08"
  },
  {
    id: 198,
    code: "90005",
    name: "Blusa conjunto azul",
    slug: "blusa-conjunto-azul-90005",
    brand: "kesses",
    catalog: "Catálogo 1",
    category: "Blusa",
    price: 219.90,
    description: "Blusa conjunto azul. Código provisório para identificação da mídia.",
    composition: "Não informada",
    images: [
      "assets/kesses/catalogo-1/90005-2.jpg",
      "assets/kesses/catalogo-1/90005-1.jpg",
    ],
    colors: [{ name: "Azul", hex: "#89B8DE" }, { name: "Marinho", hex: "#17284D" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-08"
  },
  {
    id: 199,
    code: "90006",
    name: "Shorts conjunto azul",
    slug: "shorts-conjunto-azul-90006",
    brand: "kesses",
    catalog: "Catálogo 1",
    category: "Shorts",
    price: 239.90,
    description: "Shorts conjunto azul. Código provisório para identificação da mídia.",
    composition: "Não informada",
    images: [
      "assets/kesses/catalogo-1/90006-2.jpg",
      "assets/kesses/catalogo-1/90006-1.jpg",
    ],
    colors: [{ name: "Azul", hex: "#89B8DE" }, { name: "Marinho", hex: "#17284D" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-08"
  },
  {
    id: 200,
    code: "90007",
    name: "Top listrado",
    slug: "top-listrado-90007",
    brand: "kesses",
    catalog: "Catálogo 1",
    category: "Top",
    price: 319.90,
    description: "Top listrado. Código provisório para identificação da mídia.",
    composition: "Não informada",
    images: [
      "assets/kesses/catalogo-1/90007-2.jpg",
      "assets/kesses/catalogo-1/90007-1.jpg",
    ],
    colors: [{ name: "Azul", hex: "#89B8DE" }, { name: "Vermelho", hex: "#C95757" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-08"
  },
  {
    id: 201,
    code: "90008",
    name: "Shorts listrado conjunto",
    slug: "shorts-listrado-conjunto-90008",
    brand: "kesses",
    catalog: "Catálogo 1",
    category: "Shorts",
    price: 279.90,
    description: "Shorts listrado conjunto. Código provisório para identificação da mídia.",
    composition: "Não informada",
    images: [
      "assets/kesses/catalogo-1/90008-2.jpg",
      "assets/kesses/catalogo-1/90008-1.jpg",
    ],
    colors: [{ name: "Azul", hex: "#89B8DE" }, { name: "Vermelho", hex: "#C95757" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-08"
  },
  {
    id: 202,
    code: "90009",
    name: "Vestido longo laço",
    slug: "vestido-longo-la-o-90009",
    brand: "kesses",
    catalog: "Catálogo 1",
    category: "Vestido",
    price: 499.90,
    description: "Vestido longo laço. Código provisório para identificação da mídia.",
    composition: "Não informada",
    images: [
      "assets/kesses/catalogo-1/90009-2.jpg",
      "assets/kesses/catalogo-1/90009-1.jpg",
    ],
    colors: [{ name: "Rosa", hex: "#E8BBC9" }, { name: "Azul", hex: "#89B8DE" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-08"
  },
  {
    id: 203,
    code: "90010",
    name: "Blusa listrada",
    slug: "blusa-listrada-90010",
    brand: "kesses",
    catalog: "Catálogo 1",
    category: "Blusa",
    price: 299.90,
    description: "Blusa listrada. Código provisório para identificação da mídia.",
    composition: "Não informada",
    images: [
      "assets/kesses/catalogo-1/90010-2.jpg",
      "assets/kesses/catalogo-1/90010-1.jpg",
    ],
    colors: [{ name: "Rosa", hex: "#E8BBC9" }, { name: "Azul", hex: "#89B8DE" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-08"
  },
  {
    id: 204,
    code: "90011",
    name: "Vestido longo fluido",
    slug: "vestido-longo-fluido-90011",
    brand: "kesses",
    catalog: "Catálogo 1",
    category: "Vestido",
    price: 419.90,
    description: "Vestido longo fluido. Código provisório para identificação da mídia.",
    composition: "Não informada",
    images: [
      "assets/kesses/catalogo-1/90011-2.jpg",
      "assets/kesses/catalogo-1/90011-1.jpg",
    ],
    colors: [{ name: "Azul", hex: "#89B8DE" }, { name: "Amarelo", hex: "#E8D29A" }, { name: "Marrom", hex: "#705340" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-08"
  },
  {
    id: 205,
    code: "90012",
    name: "Blusa roxa",
    slug: "blusa-roxa-90012",
    brand: "kesses",
    catalog: "Catálogo 1",
    category: "Blusa",
    price: 199.90,
    description: "Blusa roxa. Código provisório para identificação da mídia.",
    composition: "Não informada",
    images: [
      "assets/kesses/catalogo-1/90012-2.jpg",
      "assets/kesses/catalogo-1/90012-1.jpg",
    ],
    colors: [{ name: "Roxo", hex: "#493267" }, { name: "Off", hex: "#F7F1E8" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-08"
  },
  {
    id: 206,
    code: "90013",
    name: "Shorts roxo",
    slug: "shorts-roxo-90013",
    brand: "kesses",
    catalog: "Catálogo 1",
    category: "Shorts",
    price: 259.90,
    description: "Shorts roxo. Código provisório para identificação da mídia.",
    composition: "Não informada",
    images: [
      "assets/kesses/catalogo-1/90013-2.jpg",
      "assets/kesses/catalogo-1/90013-1.jpg",
    ],
    colors: [{ name: "Roxo", hex: "#493267" }, { name: "Off", hex: "#F7F1E8" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-08"
  },
  {
    id: 207,
    code: "90014",
    name: "Blusa botões",
    slug: "blusa-bot-es-90014",
    brand: "kesses",
    catalog: "Catálogo 1",
    category: "Blusa",
    price: 279.90,
    description: "Blusa botões. Código provisório para identificação da mídia.",
    composition: "Não informada",
    images: [
      "assets/kesses/catalogo-1/90014-2.jpg",
      "assets/kesses/catalogo-1/90014-1.jpg",
    ],
    colors: [{ name: "Azul", hex: "#89B8DE" }, { name: "Rosa", hex: "#E8BBC9" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-08"
  },
  {
    id: 10000,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8330",
    name: "Vestido Lorena",
    slug: "vestido-lorena-8330",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Vestido",
    price: 579.90,
    description: "Vestido Lorena — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8330-modelo-1.jpg",
      "assets/kaele/26-10-26/8330-peca.jpg"
    ],
    colors: [{ name: "Onça", hex: "#94725D" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 2,
=======
    id: 10001,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8332",
    name: "Regata Frente-Única Lorena",
    slug: "regata-frente-unica-lorena-8332",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Regata",
    price: 219.90,
    description: "Regata Frente-Única Lorena — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8332-modelo-1.jpg",
      "assets/kaele/26-10-26/8332-peca.jpg"
    ],
    colors: [{ name: "Onça", hex: "#D9D3CB" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 3,
=======
    id: 10002,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8507",
    name: "Calça Cós Virado Juli",
    slug: "calca-cos-virado-juli-8507",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Calça",
    price: 399.90,
    description: "Calça Cós Virado Juli — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8507-modelo-1.jpg",
      "assets/kaele/26-10-26/8507-peca.jpg"
    ],
    colors: [{ name: "Azul", hex: "#7296C5" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 4,
=======
    id: 10003,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8310",
    name: "Blusa Maya",
    slug: "blusa-maya-8310",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Blusa",
    price: 153.90,
    description: "Blusa Maya — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8310-modelo-1.jpg",
      "assets/kaele/26-10-26/8310-peca.jpg"
    ],
    colors: [{ name: "Branco", hex: "#fff" }, { name: "Bege", hex: "#D9D3CB" }, { name: "Rosa", hex: "#f7a1dd" } ],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 5,
=======
    id: 10004,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8308",
    name: "Regata Maya",
    slug: "regata-maya-8308",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Regata",
    price: 193.90,
    description: "Regata Maya — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8308-modelo-1.jpg",
      "assets/kaele/26-10-26/8308-modelo-2.jpg",
      "assets/kaele/26-10-26/8308-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Aveia", hex: "#D6C2A7" }, { name: "Rosa", hex: "#EAB6C5" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 6,
=======
    id: 10005,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8309",
    name: "Saia Maya",
    slug: "saia-maya-8309",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Saia",
    price: 359.90,
    description: "Saia Maya — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8309-modelo-1.jpg",
      "assets/kaele/26-10-26/8309-modelo-2.jpg",
      "assets/kaele/26-10-26/8309-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Aveia", hex: "#D6C2A7" }, { name: "Rosa", hex: "#EAB6C5" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 7,
=======
    id: 10006,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8338",
    name: "Regata Tatá",
    slug: "regata-tata-8338",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Regata",
    price: 359.90,
    description: "Regata Tatá — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8338-modelo-1.jpg",
      "assets/kaele/26-10-26/8338-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 8,
=======
    id: 10007,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8339",
    name: "Calça Tatá",
    slug: "calca-tata-8339",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Calça",
    price: 519.90,
    description: "Calça Tatá — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8339-modelo-1.jpg",
      "assets/kaele/26-10-26/8339-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 9,
=======
    id: 10008,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8326",
    name: "Vestido Joana",
    slug: "vestido-joana-8326",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Vestido",
    price: 439.90,
    description: "Vestido Joana — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8326-modelo-1.jpg",
      "assets/kaele/26-10-26/8326-modelo-2.jpg",
      "assets/kaele/26-10-26/8326-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Preto", hex: "#161616" }, { name: "Azul", hex: "#7296C5" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 10,
=======
    id: 10009,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8333",
    name: "Vestido Mara",
    slug: "vestido-mara-8333",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Vestido",
    price: 459.90,
    description: "Vestido Mara — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8333-modelo-1.jpg",
      "assets/kaele/26-10-26/8333-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Preto", hex: "#161616" }, { name: "Azul", hex: "#7296C5" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 11,
=======
    id: 10010,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8336",
    name: "Blusa Fefê",
    slug: "blusa-fefe-8336",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Blusa",
    price: 359.90,
    description: "Blusa Fefê — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8336-modelo-1.jpg",
      "assets/kaele/26-10-26/8336-modelo-2.jpg",
      "assets/kaele/26-10-26/8336-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Azul", hex: "#7296C5" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 12,
=======
    id: 10011,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8337",
    name: "Calça Fefê",
    slug: "calca-fefe-8337",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Calça",
    price: 439.90,
    description: "Calça Fefê — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8337-modelo-1.jpg",
      "assets/kaele/26-10-26/8337-modelo-2.jpg",
      "assets/kaele/26-10-26/8337-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Azul", hex: "#7296C5" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 13,
=======
    id: 10012,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8311",
    name: "Camisa Natália",
    slug: "camisa-natalia-8311",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Camisa",
    price: 359.90,
    description: "Camisa Natália — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8311-modelo-1.jpg",
      "assets/kaele/26-10-26/8311-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 14,
=======
    id: 10013,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8519",
    name: "Bermuda Aurora",
    slug: "bermuda-aurora-8519",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Bermuda",
    price: 339.90,
    description: "Bermuda Aurora — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8519-modelo-1.jpg",
      "assets/kaele/26-10-26/8519-peca.jpg"
    ],
    colors: [{ name: "Azul", hex: "#7296C5" }, { name: "Azul Claro", hex: "#AFC9DF" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 15,
=======
    id: 10014,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8346",
    name: "Top Ângela",
    slug: "top-angela-8346",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Top",
    price: 299.90,
    description: "Top Ângela — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8346-modelo-1.jpg",
      "assets/kaele/26-10-26/8346-peca.jpg"
    ],
    colors: [{ name: "Conforme catálogo", hex: "#D9D3CB" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 16,
=======
    id: 10015,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8347",
    name: "Saia Ângela",
    slug: "saia-angela-8347",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Saia",
    price: 299.90,
    description: "Saia Ângela — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8347-modelo-1.jpg",
      "assets/kaele/26-10-26/8347-peca.jpg"
    ],
    colors: [{ name: "Conforme catálogo", hex: "#D9D3CB" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 17,
=======
    id: 10016,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8501",
    name: "Calça Baloon Darla",
    slug: "calca-baloon-darla-8501",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Calça",
    price: 399.90,
    description: "Calça Baloon Darla — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8501-modelo-1.jpg",
      "assets/kaele/26-10-26/8501-peca.jpg"
    ],
    colors: [{ name: "Azul", hex: "#7296C5" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 18,
=======
    id: 10017,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8325",
    name: "Blusa Joana",
    slug: "blusa-joana-8325",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Blusa",
    price: 279.90,
    description: "Blusa Joana — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8325-modelo-1.jpg",
      "assets/kaele/26-10-26/8325-peca.jpg"
    ],
    colors: [{ name: "Preto", hex: "#161616" }, { name: "Azul", hex: "#7296C5" }, { name: "Creme", hex: "#EFE3D1" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 19,
=======
    id: 10018,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8352",
    name: "Vestido Suzana",
    slug: "vestido-suzana-8352",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Vestido",
    price: 559.90,
    description: "Vestido Suzana — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8352-modelo-1.jpg",
      "assets/kaele/26-10-26/8352-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Aveia", hex: "#D6C2A7" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 20,
=======
    id: 10019,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8354",
    name: "Top Celina",
    slug: "top-celina-8354",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Top",
    price: 339.90,
    description: "Top Celina — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8354-modelo-1.jpg",
      "assets/kaele/26-10-26/8354-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 21,
=======
    id: 10020,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8355",
    name: "Saia Celina",
    slug: "saia-celina-8355",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Saia",
    price: 339.90,
    description: "Saia Celina — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8355-modelo-1.jpg",
      "assets/kaele/26-10-26/8355-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 22,
=======
    id: 10021,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8323",
    name: "Top Vitória",
    slug: "top-vitoria-8323",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Top",
    price: 259.90,
    description: "Top Vitória — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8323-modelo-1.jpg",
      "assets/kaele/26-10-26/8323-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Preto", hex: "#161616" }, { name: "Creme", hex: "#EFE3D1" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 23,
=======
    id: 10022,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8324",
    name: "Calça Vitória",
    slug: "calca-vitoria-8324",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Calça",
    price: 539.90,
    description: "Calça Vitória — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8324-modelo-1.jpg",
      "assets/kaele/26-10-26/8324-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Preto", hex: "#161616" }, { name: "Creme", hex: "#EFE3D1" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 24,
=======
    id: 10023,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "5336",
    name: "Regata Liz",
    slug: "regata-liz-5336",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Regata",
    price: 199.90,
    description: "Regata Liz — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/5336-modelo-1.jpg",
      "assets/kaele/26-10-26/5336-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Aveia", hex: "#D6C2A7" }, { name: "Rosè", hex: "#DFA4AC" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 25,
=======
    id: 10024,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "5337",
    name: "Saia Liz",
    slug: "saia-liz-5337",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Saia",
    price: 239.90,
    description: "Saia Liz — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/5337-modelo-1.jpg",
      "assets/kaele/26-10-26/5337-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Aveia", hex: "#D6C2A7" }, { name: "Rosè", hex: "#DFA4AC" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 26,
=======
    id: 10025,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8125",
    name: "Rt-Shirt Belle",
    slug: "rt-shirt-belle-8125",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "T-Shirt",
    price: 239.90,
    description: "Rt-Shirt Belle — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8125-modelo-1.jpg",
      "assets/kaele/26-10-26/8125-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Preto", hex: "#161616" }, { name: "Choco", hex: "#604032" }, { name: "Creme", hex: "#EFE3D1" }, { name: "Rosê", hex: "#DFA4AC" }, { name: "Rosinha", hex: "#F2CAD2" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 27,
=======
    id: 10026,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8327",
    name: "Regata Taylor",
    slug: "regata-taylor-8327",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Regata",
    price: 159.90,
    description: "Regata Taylor — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8327-modelo-1.jpg",
      "assets/kaele/26-10-26/8327-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Marinho", hex: "#263A5D" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 28,
=======
    id: 10027,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "5270",
    name: "Regata Daisy",
    slug: "regata-daisy-5270",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Regata",
    price: 299.90,
    description: "Regata Daisy — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/5270-modelo-1.jpg",
      "assets/kaele/26-10-26/5270-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 29,
=======
    id: 10028,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8342",
    name: "Short Eliza",
    slug: "short-eliza-8342",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Short",
    price: 319.90,
    description: "Short Eliza — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8342-modelo-1.jpg",
      "assets/kaele/26-10-26/8342-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Azul", hex: "#7296C5" }, { name: "Choco", hex: "#604032" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 30,
=======
    id: 10029,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8356",
    name: "Vestido Débora",
    slug: "vestido-debora-8356",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Vestido",
    price: 659.90,
    description: "Vestido Débora — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8356-modelo-1.jpg",
      "assets/kaele/26-10-26/8356-peca.jpg"
    ],
    colors: [{ name: "Preto", hex: "#161616" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 31,
=======
    id: 10030,
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    code: "8253",
    name: "Regata Marina",
    slug: "regata-marina-8253",
    brand: "kaele",
    catalog: "Catálogo 1",
    category: "Regata",
    price: 99.90,
    description: "Regata Marina — coleção Catálogo 1 (KAELE).",
    composition: "Conforme catálogo",
    images: [
      "assets/kaele/26-10-26/8253-modelo-1.jpg",
      "assets/kaele/26-10-26/8253-peca.jpg"
    ],
    colors: [{ name: "Preto", hex: "#161616" }, { name: "Choco", hex: "#604032" }, { name: "Creme", hex: "#EFE3D1" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
<<<<<<< HEAD
    id: 32,
    code: "38766",
    name: "Blusa frente única algodão",
    slug: "blusa-frente-unica-algodao-38766",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Blusa",
    price: 199.80,
    description: "Blusa frente única algodão — tecido: algodão maquinetado. Coleção The Holiday Closet (ESMERAL).",
    composition: "55% ALGODÃO 35% VISCOSE 10% LINHO",
    images: ["assets/esmeral/the-holiday-closet/38766-modelo-2.jpg", 
      "assets/esmeral/the-holiday-closet/38766-modelo-1.jpg", 
      "assets/esmeral/the-holiday-closet/38766-peca.jpg"
    ],
    colors: [{"name": "Azul", "hex": "#A4C4DF"}, {"name": "Rosa", "hex": "#E5A9BE"}, {"name": "Branco", "hex": "#FFFFFF"}],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    id: 33,
    code: "38767",
    name: "Shorts algodão maquinetado",
    slug: "shorts-algodao-maquinetado-38767",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Short",
    price: 259.80,
    description: "Shorts algodão maquinetado — tecido: algodão maquinetado. Coleção The Holiday Closet (ESMERAL).",
    composition: "55% ALGODÃO 35% VISCOSE 10% LINHO",
    images: ["assets/esmeral/the-holiday-closet/38767-modelo-1.jpg", "assets/esmeral/the-holiday-closet/38767-modelo-2.jpg", "assets/esmeral/the-holiday-closet/38767-peca.jpg"],
    colors: [{"name": "Azul", "hex": "#A4C4DF"}, {"name": "Rosa", "hex": "#E5A9BE"}, {"name": "Branco", "hex": "#FFFFFF"}],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    id: 34,
    code: "39846",
    name: "Calça pantalona rayon",
    slug: "calca-pantalona-rayon-39846",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Calça",
    price: 539.80,
    description: "Calça pantalona rayon — tecido: viscose. Coleção The Holiday Closet (ESMERAL).",
    composition: "70% VISCOSE 30% POLIAMIDA",
    images: ["assets/esmeral/the-holiday-closet/39846-peca.jpg"],
    colors: [{"name": "Off White", "hex": "#F5F2E9"}, {"name": "Azul", "hex": "#A4C4DF"}, {"name": "Amarelo", "hex": "#F3E2A3"}],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    id: 35,
    code: "39809",
    name: "Blusa alça jacquard",
    slug: "blusa-alca-jacquard-39809",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Blusa",
    price: 239.80,
    description: "Blusa alça jacquard — tecido: viscose. Coleção The Holiday Closet (ESMERAL).",
    composition: "80% VISCOSE 20% POLIAMIDA",
    images: ["assets/esmeral/the-holiday-closet/39809-modelo-1.jpg", "assets/esmeral/the-holiday-closet/39809-peca.jpg"],
    colors: [{"name": "Marrom", "hex": "#52362C"}, {"name": "Amarelo", "hex": "#F3E2A3"}, {"name": "Vermelho", "hex": "#B51F2D"}],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    id: 36,
    code: "39825",
    name: "Calça jacquard",
    slug: "calca-jacquard-39825",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Calça",
    price: 439.80,
    description: "Calça jacquard — tecido: viscose. Coleção The Holiday Closet (ESMERAL).",
    composition: "80% VISCOSE 20% POLIAMIDA",
    images: ["assets/esmeral/the-holiday-closet/39825-modelo-1.jpg", "assets/esmeral/the-holiday-closet/39825-peca.jpg"],
    colors: [{"name": "Marrom", "hex": "#52362C"}, {"name": "Amarelo", "hex": "#F3E2A3"}, {"name": "Vermelho", "hex": "#B51F2D"}],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    id: 37,
    code: "39869",
    name: "Saia assimétrica cetim",
    slug: "saia-assimetrica-cetim-39869",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Saia",
    price: 319.80,
    description: "Saia assimétrica cetim — tecido: cetim. Coleção The Holiday Closet (ESMERAL).",
    composition: "95% POLIÉSTER 5% ELASTANO",
    images: ["assets/esmeral/the-holiday-closet/39869-peca.jpg"],
    colors: [{"name": "Amarelo", "hex": "#F3E2A3"}, {"name": "Marrom", "hex": "#52362C"}, {"name": "Vermelho", "hex": "#B51F2D"}],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    id: 38,
    code: "39879",
    name: "Blusa peplum tricoline",
    slug: "blusa-peplum-tricoline-39879",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Blusa",
    price: 219.80,
    description: "Blusa peplum tricoline — tecido: tricoline. Coleção The Holiday Closet (ESMERAL).",
    composition: "100% ALGODÃO",
    images: ["assets/esmeral/the-holiday-closet/39879-modelo-1.jpg", "assets/esmeral/the-holiday-closet/39879-peca.jpg", "assets/esmeral/the-holiday-closet/39879-peca-2.jpg"],
    colors: [{"name": "Amarelo", "hex": "#F3E2A3"}, {"name": "Vermelho", "hex": "#B51F2D"}, {"name": "Marrom", "hex": "#52362C"}],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    id: 39,
    code: "39608",
    name: "Bermuda jeans",
    slug: "bermuda-jeans-39608",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Bermuda",
    price: 459.80,
    description: "Bermuda jeans — tecido: jeans. Coleção The Holiday Closet (ESMERAL).",
    composition: "100% ALGODÃO",
    images: ["assets/esmeral/the-holiday-closet/39608-modelo-1.jpg", "assets/esmeral/the-holiday-closet/39608-peca.jpg"],
    colors: [{"name": "Azul Escuro", "hex": "#263E59"}],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    id: 40,
    code: "39873",
    name: "Camisa peplum",
    slug: "camisa-peplum-39873",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Camisa",
    price: 319.80,
    description: "Camisa peplum — tecido: tricoline. Coleção The Holiday Closet (ESMERAL).",
    composition: "100% ALGODÃO",
    images: ["assets/esmeral/the-holiday-closet/39873-modelo-1.jpg", "assets/esmeral/the-holiday-closet/39873-peca.jpg"],
    colors: [{"name": "Amarelo", "hex": "#F3E2A3"}, {"name": "Vermelho", "hex": "#B51F2D"}, {"name": "Marrom", "hex": "#52362C"}],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    id: 41,
    code: "39875",
    name: "Vestido crochet + chiffon",
    slug: "vestido-crochet-chiffon-39875",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Vestido",
    price: 479.80,
    description: "Vestido crochet + chiffon — tecido: crochet. Coleção The Holiday Closet (ESMERAL).",
    composition: "89% ALGODÃO 11% POLIAMIDA  | CHIFFON E FORRO: 100% POLIÉSTER",
    images: ["assets/esmeral/the-holiday-closet/39875-modelo-1.jpg", "assets/esmeral/the-holiday-closet/39875-peca.jpg"],
    colors: [{"name": "Bege", "hex": "#D8C7B1"}, {"name": "Marrom", "hex": "#52362C"}],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    id: 42,
    code: "39877",
    name: "Peplum renda crochet",
    slug: "peplum-renda-crochet-39877",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Blusa",
    price: 339.80,
    description: "Peplum renda crochet — tecido: crochet. Coleção The Holiday Closet (ESMERAL).",
    composition: "89% ALGODÃO 11% POLIAMIDA",
    images: ["assets/esmeral/the-holiday-closet/39877-modelo-1.jpg", "assets/esmeral/the-holiday-closet/39877-peca.jpg"],
    colors: [{"name": "Bege", "hex": "#D8C7B1"}, {"name": "Marrom", "hex": "#52362C"}],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    id: 43,
    code: "39880",
    name: "Saia midi renda crochet",
    slug: "saia-midi-renda-crochet-39880",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Saia",
    price: 459.80,
    description: "Saia midi renda crochet — tecido: crochet. Coleção The Holiday Closet (ESMERAL).",
    composition: "89% ALGODÃO 11% POLIAMIDA",
    images: ["assets/esmeral/the-holiday-closet/39880-modelo-1.jpg", "assets/esmeral/the-holiday-closet/39880-peca.jpg", "assets/esmeral/the-holiday-closet/39880-peca-2.jpg"],
    colors: [{"name": "Bege", "hex": "#D8C7B1"}, {"name": "Marrom", "hex": "#52362C"}],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    id: 44,
    code: "39874",
    name: "Blusa renda crochet",
    slug: "blusa-renda-crochet-39874",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Blusa",
    price: 259.80,
    description: "Blusa renda crochet — tecido: crochet. Coleção The Holiday Closet (ESMERAL).",
    composition: "89% ALGODÃO 11% POLIAMIDA",
    images: ["assets/esmeral/the-holiday-closet/39874-modelo-1.jpg", "assets/esmeral/the-holiday-closet/39874-peca.jpg"],
    colors: [{"name": "Bege", "hex": "#D8C7B1"}, {"name": "Marrom", "hex": "#52362C"}],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    id: 45,
    code: "39784",
    name: "Calça jeans boot cut",
    slug: "calca-jeans-boot-cut-39784",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Calça",
    price: 499.80,
    description: "Calça jeans boot cut — tecido: jeans. Coleção The Holiday Closet (ESMERAL).",
    composition: "100% ALGODÃO",
    images: ["assets/esmeral/the-holiday-closet/39784-modelo-1.jpg", "assets/esmeral/the-holiday-closet/39784-peca.jpg"],
    colors: [{"name": "Azul Médio", "hex": "#527BA9"}],
    sizes: ["34", "36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    id: 46,
    code: "39803",
    name: "Vestido longo sem alças",
    slug: "vestido-longo-sem-alcas-39803",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Vestido",
    price: 519.80,
    description: "Vestido longo sem alças — tecido: malha. Coleção The Holiday Closet (ESMERAL).",
    composition: "96% POLIÉSTER 4% ELASTANO",
    images: ["assets/esmeral/the-holiday-closet/39803-modelo-1.jpg", "assets/esmeral/the-holiday-closet/39803-peca.jpg"],
    colors: [{"name": "Terracota", "hex": "#B45136"}, {"name": "Preto", "hex": "#161616"}, {"name": "Verde", "hex": "#586B50"}, {"name": "Bege", "hex": "#D8C7B1"}],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    id: 47,
    code: "39835",
    name: "Vestido curto balonê",
    slug: "vestido-curto-balone-39835",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Vestido",
    price: 379.80,
    description: "Vestido curto balonê — tecido: malha. Coleção The Holiday Closet (ESMERAL).",
    composition: "87% POLIAMIDA 13% ELASTANO",
    images: ["assets/esmeral/the-holiday-closet/39835-peca.jpg"],
    colors: [{"name": "Marrom", "hex": "#52362C"}],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    id: 48,
    code: "39789",
    name: "Tee com faixa na cintura",
    slug: "tee-com-faixa-na-cintura-39789",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "T-Shirt",
    price: 339.80,
    description: "Tee com faixa na cintura — tecido: canelado. Coleção The Holiday Closet (ESMERAL).",
    composition: "91% VISCOSE 9% ELASTANO",
    images: ["assets/esmeral/the-holiday-closet/39789-modelo-1.jpg", "assets/esmeral/the-holiday-closet/39789-peca.jpg"],
    colors: [{"name": "Preto", "hex": "#161616"}, {"name": "Vermelho", "hex": "#B51F2D"}, {"name": "Marrom", "hex": "#52362C"}],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    id: 49,
    code: "39822",
    name: "Calça de renda",
    slug: "calca-de-renda-39822",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Calça",
    price: 339.80,
    description: "Calça de renda — tecido: renda. Coleção The Holiday Closet (ESMERAL).",
    composition: "45% POLIAMIDA 35% ALGODÃO 20% VISCOSE",
    images: ["assets/esmeral/the-holiday-closet/39822-modelo-1.jpg", "assets/esmeral/the-holiday-closet/39822-peca.jpg"],
    colors: [{"name": "Off White", "hex": "#F5F2E9"}, {"name": "Vermelho", "hex": "#B51F2D"}, {"name": "Marrom", "hex": "#52362C"}],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    id: 50,
    code: "39836",
    name: "Saia evasê acetinada",
    slug: "saia-evase-acetinada-39836",
    brand: "esmeral",
    catalog: "The Holiday Closet",
    category: "Saia",
    price: 279.80,
    description: "Saia evasê acetinada — tecido: cetim. Coleção The Holiday Closet (ESMERAL).",
    composition: "97% POLIÉSTER 3% ELASTANO",
    images: ["assets/esmeral/the-holiday-closet/39836-peca.jpg"],
    colors: [{"name": "Vermelho", "hex": "#B51F2D"}],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-11-25"
  },
  {
    "id": 51,
    "code": "11301",
    "name": "Vestido Juliana",
    "slug": "vestido-juliana-11301",
    "brand": "mysk",
    "catalog": "Summer 27",
    "category": "Vestido",
    "price": 639.8,
    "description": "Vestido Juliana — tecido: Chiffon. Coleção Summer 27 (MYSK).",
    "composition": "100% Poliéster",
    "images": [
      "assets/mysk/summer-27/11301-modelo-1.jpg",
      "assets/mysk/summer-27/11301-modelo-2.jpg",
      "assets/mysk/summer-27/11301-modelo-3.jpg",
      "assets/mysk/summer-27/11301-modelo-4.jpg",
      "assets/mysk/summer-27/11301-modelo-5.jpg",
      "assets/mysk/summer-27/11301-modelo-6.jpg",
      "assets/mysk/summer-27/11301-modelo-7.jpg",
      "assets/mysk/summer-27/11301-peca.jpg"
    ],
    "colors": [
      {
        "name": "Aveia",
        "hex": "#D6C2A7"
      },
      {
        "name": "Amarelo",
        "hex": "#F4DE87"
      },
      {
        "name": "Acqua",
        "hex": "#A8DDE1"
      },
      {
        "name": "Rosa",
        "hex": "#EAB6C5"
      }
    ],
    "sizes": [
      "36",
      "38",
      "40",
      "42"
    ],
    "stock": 5,
    "isActive": true,
    "createdAt": "2026-11-25"
  },
  {
    "id": 52,
    "code": "11317",
    "name": "Vestido Beth",
    "slug": "vestido-beth-11317",
    "brand": "mysk",
    "catalog": "Summer 27",
    "category": "Vestido",
    "price": 579.8,
    "description": "Vestido Beth — tecido: Paetê. Coleção Summer 27 (MYSK).",
    "composition": "95% Poliéster; 5% Elastano",
    "images": [
      "assets/mysk/summer-27/11317-modelo-1.jpg",
      "assets/mysk/summer-27/11317-modelo-2.jpg",
      "assets/mysk/summer-27/11317-peca.jpg"
    ],
    "colors": [
      {
        "name": "Prata",
        "hex": "#BFC0C2"
      }
    ],
    "sizes": [
      "36",
      "38",
      "40",
      "42"
    ],
    "stock": 5,
    "isActive": true,
    "createdAt": "2026-11-25"
  },
  {
    "id": 53,
    "code": "11324",
    "name": "Vestido Mariana",
    "slug": "vestido-mariana-11324",
    "brand": "mysk",
    "catalog": "Summer 27",
    "category": "Vestido",
    "price": 419.8,
    "description": "Vestido Mariana — tecido: Tule. Coleção Summer 27 (MYSK).",
    "composition": "96% Poliéster; 4% Elastano",
    "images": [
      "assets/mysk/summer-27/11324-modelo-1.jpg",
      "assets/mysk/summer-27/11324-modelo-2.jpg",
      "assets/mysk/summer-27/11324-modelo-3.jpg",
      "assets/mysk/summer-27/11324-modelo-4.jpg",
      "assets/mysk/summer-27/11324-modelo-5.jpg",
      "assets/mysk/summer-27/11324-modelo-6.jpg",
      "assets/mysk/summer-27/11324-modelo-7.jpg",
      "assets/mysk/summer-27/11324-modelo-8.jpg",
      "assets/mysk/summer-27/11324-peca.jpg"
    ],
    "colors": [
      {
        "name": "Preto",
        "hex": "#161616"
      },
      {
        "name": "Off",
        "hex": "#F8F5EF"
      }
    ],
    "sizes": [
      "36",
      "38",
      "40",
      "42"
    ],
    "stock": 5,
    "isActive": true,
    "createdAt": "2026-11-25"
  },
  {
    "id": 54,
    "code": "11323",
    "name": "Vestido Gabriela",
    "slug": "vestido-gabriela-11323",
    "brand": "mysk",
    "catalog": "Summer 27",
    "category": "Vestido",
    "price": 439.8,
    "description": "Vestido Gabriela — tecido: Tule. Coleção Summer 27 (MYSK).",
    "composition": "96% Poliéster; 4% Elastano",
    "images": [
      "assets/mysk/summer-27/11323-modelo-1.jpg",
      "assets/mysk/summer-27/11323-modelo-2.jpg",
      "assets/mysk/summer-27/11323-modelo-3.jpg",
      "assets/mysk/summer-27/11323-modelo-4.jpg",
      "assets/mysk/summer-27/11323-modelo-5.jpg",
      "assets/mysk/summer-27/11323-modelo-6.jpg",
      "assets/mysk/summer-27/11323-peca.jpg"
    ],
    "colors": [
      {
        "name": "Preto",
        "hex": "#161616"
      },
      {
        "name": "Off",
        "hex": "#F8F5EF"
      }
    ],
    "sizes": [
      "36",
      "38",
      "40",
      "42"
    ],
    "stock": 5,
    "isActive": true,
    "createdAt": "2026-11-25"
  },
  {
    "id": 55,
    "code": "11329",
    "name": "Regata Angelina",
    "slug": "regata-angelina-11329",
    "brand": "mysk",
    "catalog": "Summer 27",
    "category": "Regata",
    "price": 299.8,
    "description": "Regata Angelina — tecido: Cetim. Coleção Summer 27 (MYSK).",
    "composition": "96% Poliéster; 4% Elastano",
    "images": [
      "assets/mysk/summer-27/11329-modelo-1.jpg",
      "assets/mysk/summer-27/11329-modelo-2.jpg",
      "assets/mysk/summer-27/11329-modelo-3.jpg",
      "assets/mysk/summer-27/11329-modelo-4.jpg",
      "assets/mysk/summer-27/11329-modelo-5.jpg",
      "assets/mysk/summer-27/11329-modelo-6.jpg",
      "assets/mysk/summer-27/11329-modelo-7.jpg",
      "assets/mysk/summer-27/11329-modelo-8.jpg",
      "assets/mysk/summer-27/11329-peca.jpg"
    ],
    "colors": [
      {
        "name": "Aveia",
        "hex": "#D6C2A7"
      },
      {
        "name": "Choco",
        "hex": "#604032"
      }
    ],
    "sizes": [
      "36",
      "38",
      "40",
      "42"
    ],
    "stock": 5,
    "isActive": true,
    "createdAt": "2026-11-25"
  },
  {
    "id": 56,
    "code": "11327",
    "name": "Saia Angelina",
    "slug": "saia-angelina-11327",
    "brand": "mysk",
    "catalog": "Summer 27",
    "category": "Saia",
    "price": 379.8,
    "description": "Saia Angelina — tecido: Cetim. Coleção Summer 27 (MYSK).",
    "composition": "96% Poliéster; 4% Elastano",
    "images": [
      "assets/mysk/summer-27/11327-modelo-1.jpg",
      "assets/mysk/summer-27/11327-modelo-2.jpg",
      "assets/mysk/summer-27/11327-modelo-3.jpg",
      "assets/mysk/summer-27/11327-modelo-4.jpg",
      "assets/mysk/summer-27/11327-modelo-5.jpg",
      "assets/mysk/summer-27/11327-modelo-6.jpg",
      "assets/mysk/summer-27/11327-modelo-7.jpg",
      "assets/mysk/summer-27/11327-modelo-8.jpg",
      "assets/mysk/summer-27/11327-peca.jpg"
    ],
    "colors": [
      {
        "name": "Aveia",
        "hex": "#D6C2A7"
      },
      {
        "name": "Choco",
        "hex": "#604032"
      }
    ],
    "sizes": [
      "36",
      "38",
      "40",
      "42"
    ],
    "stock": 5,
    "isActive": true,
    "createdAt": "2026-11-25"
  },
  {
    "id": 57,
    "code": "11328",
    "name": "Vestido Angelina",
    "slug": "vestido-angelina-11328",
    "brand": "mysk",
    "catalog": "Summer 27",
    "category": "Vestido",
    "price": 599.8,
    "description": "Vestido Angelina — tecido: Cetim. Coleção Summer 27 (MYSK).",
    "composition": "96% Poliéster; 4% Elastano",
    "images": [
      "assets/mysk/summer-27/11328-modelo-1.jpg",
      "assets/mysk/summer-27/11328-modelo-2.jpg",
      "assets/mysk/summer-27/11328-modelo-3.jpg",
      "assets/mysk/summer-27/11328-modelo-4.jpg",
      "assets/mysk/summer-27/11328-peca.jpg"
    ],
    "colors": [
      {
        "name": "Aveia",
        "hex": "#D6C2A7"
      },
      {
        "name": "Choco",
        "hex": "#604032"
      }
    ],
    "sizes": [
      "36",
      "38",
      "40",
      "42"
    ],
    "stock": 5,
    "isActive": true,
    "createdAt": "2026-11-25"
  },
  {
    "id": 58,
    "code": "11330",
    "name": "Vestido Katy",
    "slug": "vestido-katy-11330",
    "brand": "mysk",
    "catalog": "Summer 27",
    "category": "Vestido",
    "price": 399.8,
    "description": "Vestido Katy — tecido: Tricoline. Coleção Summer 27 (MYSK).",
    "composition": "100% Algodão",
    "images": [
      "assets/mysk/summer-27/11330-modelo-1.jpg",
      "assets/mysk/summer-27/11330-modelo-2.jpg",
      "assets/mysk/summer-27/11330-modelo-3.jpg",
      "assets/mysk/summer-27/11330-modelo-4.jpg",
      "assets/mysk/summer-27/11330-modelo-5.jpg",
      "assets/mysk/summer-27/11330-peca.jpg"
    ],
    "colors": [
      {
        "name": "Off",
        "hex": "#F8F5EF"
      },
      {
        "name": "Vermelho",
        "hex": "#B51F2D"
      }
    ],
    "sizes": [
      "36",
      "38",
      "40",
      "42"
    ],
    "stock": 5,
    "isActive": true,
    "createdAt": "2026-11-25"
  },
  {
    "id": 59,
    "code": "11315",
    "name": "Vestido Marisa",
    "slug": "vestido-marisa-11315",
    "brand": "mysk",
    "catalog": "Summer 27",
    "category": "Vestido",
    "price": 479.8,
    "description": "Vestido Marisa — tecido: Tricoline. Coleção Summer 27 (MYSK).",
    "composition": "100% Algodão",
    "images": [
      "assets/mysk/summer-27/11315-modelo-1.jpg",
      "assets/mysk/summer-27/11315-modelo-2.jpg",
      "assets/mysk/summer-27/11315-modelo-3.jpg",
      "assets/mysk/summer-27/11315-modelo-4.jpg",
      "assets/mysk/summer-27/11315-peca.jpg"
    ],
    "colors": [
      {
        "name": "Off",
        "hex": "#F8F5EF"
      },
      {
        "name": "Vermelho",
        "hex": "#B51F2D"
      }
    ],
    "sizes": [
      "36",
      "38",
      "40",
      "42"
    ],
    "stock": 5,
    "isActive": true,
    "createdAt": "2026-11-25"
  },
  {
    "id": 60,
    "code": "11313",
    "name": "Top Marisa",
    "slug": "top-marisa-11313",
    "brand": "mysk",
    "catalog": "Summer 27",
    "category": "Top",
    "price": 319.8,
    "description": "Top Marisa — tecido: Tricoline. Coleção Summer 27 (MYSK).",
    "composition": "100% Algodão",
    "images": [
      "assets/mysk/summer-27/11313-modelo-1.jpg",
      "assets/mysk/summer-27/11313-modelo-2.jpg",
      "assets/mysk/summer-27/11313-modelo-3.jpg",
      "assets/mysk/summer-27/11313-modelo-4.jpg",
      "assets/mysk/summer-27/11313-modelo-5.jpg",
      "assets/mysk/summer-27/11313-peca.jpg"
    ],
    "colors": [
      {
        "name": "Off",
        "hex": "#F8F5EF"
      },
      {
        "name": "Vermelho",
        "hex": "#B51F2D"
      }
    ],
    "sizes": [
      "36",
      "38",
      "40",
      "42"
    ],
    "stock": 5,
    "isActive": true,
    "createdAt": "2026-11-25"
  },
  {
    "id": 61,
    "code": "11312",
    "name": "Saia Marisa",
    "slug": "saia-marisa-11312",
    "brand": "mysk",
    "catalog": "Summer 27",
    "category": "Saia",
    "price": 379.8,
    "description": "Saia Marisa — tecido: Tricoline. Coleção Summer 27 (MYSK).",
    "composition": "100% Algodão",
    "images": [
      "assets/mysk/summer-27/11312-modelo-1.jpg",
      "assets/mysk/summer-27/11312-modelo-2.jpg",
      "assets/mysk/summer-27/11312-modelo-3.jpg",
      "assets/mysk/summer-27/11312-modelo-4.jpg",
      "assets/mysk/summer-27/11312-modelo-5.jpg",
      "assets/mysk/summer-27/11312-peca.jpg"
    ],
    "colors": [
      {
        "name": "Off",
        "hex": "#F8F5EF"
      },
      {
        "name": "Vermelho",
        "hex": "#B51F2D"
      }
    ],
    "sizes": [
      "36",
      "38",
      "40",
      "42"
    ],
    "stock": 5,
    "isActive": true,
    "createdAt": "2026-11-25"
  },
  {
    "id": 62,
    "code": "11314",
    "name": "Blusa Marisa",
    "slug": "blusa-marisa-11314",
    "brand": "mysk",
    "catalog": "Summer 27",
    "category": "Blusa",
    "price": 339.8,
    "description": "Blusa Marisa — tecido: Tricoline. Coleção Summer 27 (MYSK).",
    "composition": "100% Algodão",
    "images": [
      "assets/mysk/summer-27/11314-peca.jpg"
    ],
    "colors": [
      {
        "name": "Off",
        "hex": "#F8F5EF"
      },
      {
        "name": "Vermelho",
        "hex": "#B51F2D"
      }
    ],
    "sizes": [
      "36",
      "38",
      "40",
      "42"
    ],
    "stock": 5,
    "isActive": true,
    "createdAt": "2026-11-25"
  },
  {
    "id": 63,
    "code": "11320",
    "name": "Top Milena",
    "slug": "top-milena-11320",
    "brand": "mysk",
    "catalog": "Summer 27",
    "category": "Top",
    "price": 339.8,
    "description": "Top Milena — tecido: Tecido 1: Tricoline. Coleção Summer 27 (MYSK).",
    "composition": "100% Algodão; Tecido 2: Renda; 45% Poliamida; 35% Algodão; 20% Viscose",
    "images": [
      "assets/mysk/summer-27/11320-modelo-1.jpg",
      "assets/mysk/summer-27/11320-modelo-2.jpg",
      "assets/mysk/summer-27/11320-modelo-3.jpg",
      "assets/mysk/summer-27/11320-modelo-4.jpg",
      "assets/mysk/summer-27/11320-peca.jpg"
    ],
    "colors": [
      {
        "name": "Preto",
        "hex": "#161616"
      },
      {
        "name": "Off",
        "hex": "#F8F5EF"
      }
    ],
    "sizes": [
      "36",
      "38",
      "40",
      "42"
    ],
    "stock": 5,
    "isActive": true,
    "createdAt": "2026-11-25"
  },
  {
    "id": 64,
    "code": "11321",
    "name": "Calça Milena",
    "slug": "calca-milena-11321",
    "brand": "mysk",
    "catalog": "Summer 27",
    "category": "Calça",
    "price": 379.8,
    "description": "Calça Milena — tecido: Tricoline. Coleção Summer 27 (MYSK).",
    "composition": "100% Algodão",
    "images": [
      "assets/mysk/summer-27/11321-modelo-1.jpg",
      "assets/mysk/summer-27/11321-modelo-2.jpg",
      "assets/mysk/summer-27/11321-modelo-3.jpg",
      "assets/mysk/summer-27/11321-modelo-4.jpg",
      "assets/mysk/summer-27/11321-peca.jpg"
    ],
    "colors": [
      {
        "name": "Preto",
        "hex": "#161616"
      },
      {
        "name": "Off",
        "hex": "#F8F5EF"
      }
    ],
    "sizes": [
      "36",
      "38",
      "40",
      "42"
    ],
    "stock": 5,
    "isActive": true,
    "createdAt": "2026-11-25"
  },
  {
    "id": 65,
    "code": "11325",
    "name": "Vestido Priscila",
    "slug": "vestido-priscila-11325",
    "brand": "mysk",
    "catalog": "Summer 27",
    "category": "Vestido",
    "price": 339.8,
    "description": "Vestido Priscila — tecido: Tule. Coleção Summer 27 (MYSK).",
    "composition": "96% Poliéster; 4% Elastano",
    "images": [
      "assets/mysk/summer-27/11325-modelo-1.jpg",
      "assets/mysk/summer-27/11325-modelo-2.jpg",
      "assets/mysk/summer-27/11325-modelo-3.jpg",
      "assets/mysk/summer-27/11325-modelo-4.jpg",
      "assets/mysk/summer-27/11325-peca.jpg"
    ],
    "colors": [
      {
        "name": "Preto",
        "hex": "#161616"
      },
      {
        "name": "Off",
        "hex": "#F8F5EF"
      }
    ],
    "sizes": [
      "36",
      "38",
      "40",
      "42"
    ],
    "stock": 5,
    "isActive": true,
    "createdAt": "2026-11-25"
  },
  {
    "id": 66,
    "code": "11300",
    "name": "Vestido Katarina",
    "slug": "vestido-katarina-11300",
    "brand": "mysk",
    "catalog": "Summer 27",
    "category": "Vestido",
    "price": 399.8,
    "description": "Vestido Katarina — tecido: Cetim. Coleção Summer 27 (MYSK).",
    "composition": "100% Poliéster",
    "images": [
      "assets/mysk/summer-27/11300-modelo-1.jpg",
      "assets/mysk/summer-27/11300-modelo-2.jpg",
      "assets/mysk/summer-27/11300-modelo-3.jpg",
      "assets/mysk/summer-27/11300-modelo-4.jpg",
      "assets/mysk/summer-27/11300-modelo-5.jpg",
      "assets/mysk/summer-27/11300-modelo-6.jpg",
      "assets/mysk/summer-27/11300-peca.jpg"
    ],
    "colors": [
      {
        "name": "Preto",
        "hex": "#161616"
      },
      {
        "name": "Vermelho",
        "hex": "#B51F2D"
      },
      {
        "name": "Camel",
        "hex": "#B88B54"
      }
    ],
    "sizes": [
      "36",
      "38",
      "40",
      "42"
    ],
    "stock": 5,
    "isActive": true,
    "createdAt": "2026-11-25"
  },
  {
    "id": 67,
    "code": "11296",
    "name": "Regata Katarina",
    "slug": "regata-katarina-11296",
    "brand": "mysk",
    "catalog": "Summer 27",
    "category": "Regata",
    "price": 279.8,
    "description": "Regata Katarina — tecido: Cetim. Coleção Summer 27 (MYSK).",
    "composition": "100% Poliéster",
    "images": [
      "assets/mysk/summer-27/11296-modelo-1.jpg",
      "assets/mysk/summer-27/11296-modelo-2.jpg",
      "assets/mysk/summer-27/11296-modelo-3.jpg",
      "assets/mysk/summer-27/11296-peca.jpg"
    ],
    "colors": [
      {
        "name": "Preto",
        "hex": "#161616"
      },
      {
        "name": "Vermelho",
        "hex": "#B51F2D"
      },
      {
        "name": "Camel",
        "hex": "#B88B54"
      }
    ],
    "sizes": [
      "36",
      "38",
      "40",
      "42"
    ],
    "stock": 5,
    "isActive": true,
    "createdAt": "2026-11-25"
  },
  {
    "id": 68,
    "code": "11297",
    "name": "Calça Katarina",
    "slug": "calca-katarina-11297",
    "brand": "mysk",
    "catalog": "Summer 27",
    "category": "Calça",
    "price": 399.8,
    "description": "Calça Katarina — tecido: Cetim. Coleção Summer 27 (MYSK).",
    "composition": "100% Poliéster",
    "images": [
      "assets/mysk/summer-27/11297-modelo-1.jpg",
      "assets/mysk/summer-27/11297-modelo-2.jpg",
      "assets/mysk/summer-27/11297-modelo-3.jpg",
      "assets/mysk/summer-27/11297-peca.jpg"
    ],
    "colors": [
      {
        "name": "Camel",
        "hex": "#B88B54"
      },
      {
        "name": "Vermelho",
        "hex": "#B51F2D"
      },
      {
        "name": "Preto",
        "hex": "#161616"
      }
    ],
    "sizes": [
      "36",
      "38",
      "40",
      "42"
    ],
    "stock": 5,
    "isActive": true,
    "createdAt": "2026-11-25"
=======
    id: 10031,
    code: "39855",
    name: "Vestido Longo",
    slug: "vestido-longo-39855",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Vestido",
    price: 459.90,
    description: "Vestido Longo — coleção Night Edition (ESMERAL).",
    composition: "95% POLIAMIDA 5% ELASTANO ",
    images: [
      "assets/esmeral/night-edition-26-10/39855-modelo-2.jpg",
      "assets/esmeral/night-edition-26-10/39855-peca.jpg"
    ],
    colors: [{ name: "Marrom", hex: "#704B37" }, { name: "Vermelho", hex: "#B72D34" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10032,
    code: "39804",
    name: "Peplum Balonê Alfaiataria",
    slug: "peplum-balone-alfaiataria-39804",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Peplum",
    price: 259.90,
    description: "Peplum Balonê Alfaiataria — coleção Night Edition (ESMERAL).",
    composition: "100% POLIÉSTER ",
    images: [
      "assets/esmeral/night-edition-26-10/39804-modelo-2.jpg",
      "assets/esmeral/night-edition-26-10/39804-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Off White", hex: "#F8F5EF" }, { name: "Preto", hex: "#161616" }, { name: "Vermelho", hex: "#B72D34" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10033,
    code: "39805",
    name: "Calça Reta Alfaiataria",
    slug: "calca-reta-alfaiataria-39805",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Calça",
    price: 439.90,
    description: "Calça Reta Alfaiataria — coleção Night Edition (ESMERAL).",
    composition: "100% POLIÉSTER ",
    images: [
      "assets/esmeral/night-edition-26-10/39804-modelo-2.jpg",
      "assets/esmeral/night-edition-26-10/39805-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Off White", hex: "#F8F5EF" }, { name: "Preto", hex: "#161616" }, { name: "Vermelho", hex: "#B72D34" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10034,
    code: "39839",
    name: "Top Sem Alças Assimétrico",
    slug: "top-sem-alcas-assimetrico-39839",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Top",
    price: 259.90,
    description: "Top Sem Alças Assimétrico — coleção Night Edition (ESMERAL).",
    composition: "100% POLIÉSTER ",
    images: [
      "assets/esmeral/night-edition-26-10/39839-modelo-1.jpg",
      "assets/esmeral/night-edition-26-10/39839-peca.jpg"
    ],
    colors: [{ name: "Marrom", hex: "#704B37" }, { name: "Vermelho", hex: "#B72D34" }, { name: "Bege", hex: "#DCC5AE" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10035,
    code: "39850",
    name: "Calça Harém",
    slug: "calca-harem-39850",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Calça",
    price: 699.90,
    description: "Calça Harém — coleção Night Edition (ESMERAL).",
    composition: "100% POLIÉSTER ",
    images: [
      "assets/esmeral/night-edition-26-10/39850-modelo-1.jpg",
      "assets/esmeral/night-edition-26-10/39850-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Off White", hex: "#F8F5EF" }, { name: "Dourado", hex: "#BCA36C" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10036,
    code: "39795",
    name: "Vestido Peplum",
    slug: "vestido-peplum-39795",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Vestido",
    price: 399.90,
    description: "Vestido Peplum — coleção Night Edition (ESMERAL).",
    composition: "45% POLIAMIDA 35% ALGODÃO 20% VISCOSE ",
    images: [
      "assets/esmeral/night-edition-26-10/39795-modelo-1.jpg",
      "assets/esmeral/night-edition-26-10/39795-peca.jpg"
    ],
    colors: [{ name: "Preto", hex: "#161616" }, { name: "Azul", hex: "#7296C5" }, { name: "Marrom", hex: "#704B37" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10037,
    code: "39778",
    name: "Body Transpassado",
    slug: "body-transpassado-39778",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Body",
    price: 259.90,
    description: "Body Transpassado — coleção Night Edition (ESMERAL).",
    composition: "95% POLIAMIDA 5% ELASTANO ",
    images: [
      "assets/esmeral/night-edition-26-10/39778-modelo-1.jpg",
      "assets/esmeral/night-edition-26-10/39778-peca.jpg"
    ],
    colors: [{ name: "Marrom", hex: "#704B37" }, { name: "Vermelho", hex: "#B72D34" }, { name: "Amarelo", hex: "#E9C45B" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10038,
    code: "39727",
    name: "Saia Shorts",
    slug: "saia-shorts-39727",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Saia",
    price: 359.90,
    description: "Saia Shorts — coleção Night Edition (ESMERAL).",
    composition: "100% POLIÉSTER ",
    images: [
      "assets/esmeral/night-edition-26-10/39727-modelo-1.jpg",
      "assets/esmeral/night-edition-26-10/39727-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Off White", hex: "#F8F5EF" }, { name: "Dourado", hex: "#BCA36C" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10039,
    code: "39828",
    name: "Top Lenço Com Franja",
    slug: "top-lenco-com-franja-39828",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Top",
    price: 149.90,
    description: "Top Lenço Com Franja — coleção Night Edition (ESMERAL).",
    composition: "97% POLIÉSTER 3% ELASTANO ",
    images: [
      "assets/esmeral/night-edition-26-10/39828-modelo-1.jpg",
      "assets/esmeral/night-edition-26-10/39828-peca.jpg"
    ],
    colors: [{ name: "Marrom", hex: "#704B37" }, { name: "Vermelho", hex: "#B72D34" }, { name: "Bege", hex: "#DCC5AE" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10040,
    code: "39836",
    name: "Saia Evasê Acetinada",
    slug: "saia-evase-acetinada-39836",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Saia",
    price: 279.90,
    description: "Saia Evasê Acetinada — coleção Night Edition (ESMERAL).",
    composition: "97% POLIÉSTER 3% ELASTANO ",
    images: [
      "assets/esmeral/night-edition-26-10/39828-modelo-1.jpg",
      "assets/esmeral/night-edition-26-10/39836-peca.jpg"
    ],
    colors: [{ name: "Marrom", hex: "#704B37" }, { name: "Vermelho", hex: "#B72D34" }, { name: "Bege", hex: "#DCC5AE" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10041,
    code: "39837",
    name: "Vestido Chiffon +",
    slug: "vestido-chiffon-+-39837",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Vestido",
    price: 451.90,
    description: "Vestido Chiffon + — coleção Night Edition (ESMERAL).",
    composition: "100% POLIÉSTER ",
    images: [
      "assets/esmeral/night-edition-26-10/39837-modelo-1.jpg",
      "assets/esmeral/night-edition-26-10/39837-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Off White", hex: "#F8F5EF" }, { name: "Bege", hex: "#DCC5AE" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10042,
    code: "39856",
    name: "Vestido Longo 1 Ombro Alfaiataria",
    slug: "vestido-longo-1-ombro-alfaiataria-39856",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Vestido",
    price: 559.90,
    description: "Vestido Longo 1 Ombro Alfaiataria — coleção Night Edition (ESMERAL).",
    composition: "100% POLIÉSTER ",
    images: [
      "assets/esmeral/night-edition-26-10/39856-modelo-1.jpg",
      "assets/esmeral/night-edition-26-10/39856-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Off White", hex: "#F8F5EF" }, { name: "Oliva", hex: "#777B4C" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10043,
    code: "39868",
    name: "Vestido Curto Satin",
    slug: "vestido-curto-satin-39868",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Vestido",
    price: 479.90,
    description: "Vestido Curto Satin — coleção Night Edition (ESMERAL).",
    composition: "95% POLIÉSTER 5% ELASTANO ",
    images: [
      "assets/esmeral/night-edition-26-10/39868-modelo-1.jpg",
      "assets/esmeral/night-edition-26-10/39868-peca.jpg"
    ],
    colors: [{ name: "Marrom", hex: "#704B37" }, { name: "Vermelho", hex: "#B72D34" }, { name: "Amarelo", hex: "#E9C45B" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10044,
    code: "39851",
    name: "Body 1 Ombro",
    slug: "body-1-ombro-39851",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Body",
    price: 211.90,
    description: "Body 1 Ombro — coleção Night Edition (ESMERAL).",
    composition: "87% POLIAMIDA 13% ELASTANO ",
    images: [
      "assets/esmeral/night-edition-26-10/39851-modelo-1.jpg",
      "assets/esmeral/night-edition-26-10/39851-peca.jpg"
    ],
    colors: [{ name: "Marrom", hex: "#704B37" }, { name: "Vermelho", hex: "#B72D34" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10045,
    code: "39788",
    name: "Calça Harem Glam",
    slug: "calca-harem-glam-39788",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Calça",
    price: 459.90,
    description: "Calça Harem Glam — coleção Night Edition (ESMERAL).",
    composition: "73% VISCOSE 27% POLIÉSTER ",
    images: [
      "assets/esmeral/night-edition-26-10/39788-modelo-1.jpg",
      "assets/esmeral/night-edition-26-10/39788-peca.jpg"
    ],
    colors: [{ name: "Preto", hex: "#161616" }, { name: "Bege", hex: "#DCC5AE" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10046,
    code: "39858",
    name: "Vestido Tubo Alfaiataria",
    slug: "vestido-tubo-alfaiataria-39858",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Vestido",
    price: 559.90,
    description: "Vestido Tubo Alfaiataria — coleção Night Edition (ESMERAL).",
    composition: "97% POLIÉSTER 3% ELASTANO ",
    images: [
      "assets/esmeral/night-edition-26-10/39858-modelo-1.jpg",
      "assets/esmeral/night-edition-26-10/39858-peca.jpg"
    ],
    colors: [{ name: "Marrom", hex: "#704B37" }, { name: "Vermelho", hex: "#B72D34" }, { name: "Bege", hex: "#DCC5AE" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10047,
    code: "39835",
    name: "Vestido Curto Balonê",
    slug: "vestido-curto-balone-39835",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Vestido",
    price: 379.90,
    description: "Vestido Curto Balonê — coleção Night Edition (ESMERAL).",
    composition: "87% POLIAMIDA 13% ELASTANO ",
    images: [
      "assets/esmeral/night-edition-26-10/39835-modelo-1.jpg",
      "assets/esmeral/night-edition-26-10/39835-peca.jpg"
    ],
    colors: [{ name: "Marrom", hex: "#704B37" }, { name: "Vermelho", hex: "#B72D34" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10048,
    code: "39660",
    name: "Vestido Curto",
    slug: "vestido-curto-39660",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Vestido",
    price: 459.90,
    description: "Vestido Curto — coleção Night Edition (ESMERAL).",
    composition: "95% POLIAMIDA 5% ELASTANO ",
    images: [
      "assets/esmeral/night-edition-26-10/39660-modelo-1.jpg",
      "assets/esmeral/night-edition-26-10/39660-peca.jpg"
    ],
    colors: [{ name: "Marrom", hex: "#704B37" }, { name: "Vermelho", hex: "#B72D34" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10049,
    code: "39736",
    name: "Vestido 1 Ombro",
    slug: "vestido-1-ombro-39736",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Vestido",
    price: 539.90,
    description: "Vestido 1 Ombro — coleção Night Edition (ESMERAL).",
    composition: "95% POLIÉSTER 5% ELASTANO ",
    images: [
      "assets/esmeral/night-edition-26-10/39736-modelo-1.jpg",
      "assets/esmeral/night-edition-26-10/39736-peca.jpg"
    ],
    colors: [{ name: "Preto", hex: "#161616" }, { name: "Marrom", hex: "#704B37" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10050,
    code: "39777",
    name: "Vestido Curto Alfaiataria",
    slug: "vestido-curto-alfaiataria-39777",
    brand: "esmeral",
    catalog: "Night Edition",
    category: "Vestido",
    price: 319.90,
    description: "Vestido Curto Alfaiataria — coleção Night Edition (ESMERAL).",
    composition: "97% POLIÉSTER 3% ELASTANO ",
    images: [
      "assets/esmeral/night-edition-26-10/39777-modelo-1.jpg",
      "assets/esmeral/night-edition-26-10/39777-peca.jpg"
    ],
    colors: [{ name: "Marrom", hex: "#704B37" }, { name: "Vermelho", hex: "#B72D34" }, { name: "Bege", hex: "#DCC5AE" }],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10051,
    code: "11214",
    name: "Regata Carolina",
    slug: "regata-carolina-11214",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Regata",
    price: 339.90,
    description: "Regata Carolina — coleção summer-26-10-26 (MYSK).",
    composition: " Laise 100% Algodão 36 38 40 42 off e preto",
    images: [
      "assets/mysk/summer-26-10-26/11214-modelo-1.jpg",
      "assets/mysk/summer-26-10-26/11214-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Preto", hex: "#161616" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10052,
    code: "11215",
    name: "Calça Carolina",
    slug: "calca-carolina-11215",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Calça",
    price: 479.90,
    description: "Calça Carolina — coleção summer-26-10-26 (MYSK).",
    composition: " Laise 100% Algodão 36 38 40 42 off e preto",
    images: [
      "assets/mysk/summer-26-10-26/11215-modelo-1.jpg",
      "assets/mysk/summer-26-10-26/11215-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Preto", hex: "#161616" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10053,
    code: "11232",
    name: "Vestido Helana",
    slug: "vestido-helana-11232",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Vestido",
    price: 439.90,
    description: "Vestido Helana — coleção summer-26-10-26 (MYSK).",
    composition: " Laise 100% Algodão 36 38 40 42 off e preto",
    images: [
      "assets/mysk/summer-26-10-26/11232-modelo-1.jpg",
      "assets/mysk/summer-26-10-26/11232-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Preto", hex: "#161616" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10054,
    code: "11268",
    name: "Vestido Irene",
    slug: "vestido-irene-11268",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Vestido",
    price: 479.90,
    description: "Vestido Irene — coleção summer-26-10-26 (MYSK).",
    composition: " Jersey 96% Poliéster 4% Elastano 36 38 40 42 off e azul",
    images: [
      "assets/mysk/summer-26-10-26/11268-modelo-1.jpg",
      "assets/mysk/summer-26-10-26/11268-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Azul", hex: "#7296C5" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10055,
    code: "11212",
    name: "Frente Única Dina",
    slug: "frente-unica-dina-11212",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Frente",
    price: 359.90,
    description: "Frente Única Dina — coleção summer-26-10-26 (MYSK).",
    composition: " Alfaiataria 92% Viscose 8% Poliéster 36 38 40 42 menta, off, rosa e azul",
    images: [
      "assets/mysk/summer-26-10-26/11212-modelo-1.jpg",
      "assets/mysk/summer-26-10-26/11212-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Azul", hex: "#7296C5" }, { name: "Rosa", hex: "#EAB6C5" }, { name: "Menta", hex: "#B7D9C8" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10056,
    code: "11213",
    name: "Calça Dina",
    slug: "calca-dina-11213",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Calça",
    price: 419.90,
    description: "Calça Dina — coleção summer-26-10-26 (MYSK).",
    composition: " Alfaiataria 92% Viscose 8% Poliéster 36 38 40 42 menta, off, rosa e azul",
    images: [
      "assets/mysk/summer-26-10-26/11213-modelo-1.jpg",
      "assets/mysk/summer-26-10-26/11213-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Azul", hex: "#7296C5" }, { name: "Rosa", hex: "#EAB6C5" }, { name: "Menta", hex: "#B7D9C8" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10057,
    code: "11241",
    name: "Vestido Enola",
    slug: "vestido-enola-11241",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Vestido",
    price: 379.90,
    description: "Vestido Enola — coleção summer-26-10-26 (MYSK).",
    composition: " Paetê 100% Poliéster 36 38 40 42 off e verde",
    images: [
      "assets/mysk/summer-26-10-26/11241-modelo-1.jpg",
      "assets/mysk/summer-26-10-26/11241-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Verde", hex: "#7F9A72" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10058,
    code: "11282",
    name: "Regata Com Cinto Joana",
    slug: "regata-com-cinto-joana-11282",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Regata",
    price: 319.90,
    description: "Regata Com Cinto Joana — coleção summer-26-10-26 (MYSK).",
    composition: " Mescla Rustic 100% Poliéster 36 38 40 42 camel e verde",
    images: [
      "assets/mysk/summer-26-10-26/11282-modelo-1.jpg",
      "assets/mysk/summer-26-10-26/11282-peca.jpg"
    ],
    colors: [{ name: "Verde", hex: "#7F9A72" }, { name: "Camel", hex: "#BE9472" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10059,
    code: "11283",
    name: "Calça Joana",
    slug: "calca-joana-11283",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Calça",
    price: 399.90,
    description: "Calça Joana — coleção summer-26-10-26 (MYSK).",
    composition: " Mescla Rustic 100% Poliéster 36 38 40 42 camel e verde",
    images: [
      "assets/mysk/summer-26-10-26/11283-modelo-1.jpg",
      "assets/mysk/summer-26-10-26/11283-peca.jpg"
    ],
    colors: [{ name: "Verde", hex: "#7F9A72" }, { name: "Camel", hex: "#BE9472" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10060,
    code: "11289",
    name: "Vestido Laura",
    slug: "vestido-laura-11289",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Vestido",
    price: 719.90,
    description: "Vestido Laura — coleção summer-26-10-26 (MYSK).",
    composition: " Renda 96% Poliamida 4% Elastano 36 38 40 42 aveia e choco",
    images: [
      "assets/mysk/summer-26-10-26/11289-modelo-1.jpg",
      "assets/mysk/summer-26-10-26/11289-peca.jpg"
    ],
    colors: [{ name: "Choco", hex: "#604032" }, { name: "Aveia", hex: "#D6C2A7" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10061,
    code: "11273",
    name: "Top Suzy",
    slug: "top-suzy-11273",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Top",
    price: 299.90,
    description: "Top Suzy — coleção summer-26-10-26 (MYSK).",
    composition: " Renda 96% Poliamida 4% Elastano 36 38 40 42 creme e choco",
    images: [
      "assets/mysk/summer-26-10-26/11273-modelo-1.jpg",
      "assets/mysk/summer-26-10-26/11273-peca.jpg"
    ],
    colors: [{ name: "Choco", hex: "#604032" }, { name: "Creme", hex: "#EFE3D1" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10062,
    code: "11274",
    name: "Saia Midi Suzy",
    slug: "saia-midi-suzy-11274",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Saia",
    price: 439.90,
    description: "Saia Midi Suzy — coleção summer-26-10-26 (MYSK).",
    composition: " Renda 96% Poliamida 4% Elastano 36 38 40 42 creme e choco",
    images: [
      "assets/mysk/summer-26-10-26/11274-modelo-1.jpg",
      "assets/mysk/summer-26-10-26/11274-peca.jpg"
    ],
    colors: [{ name: "Choco", hex: "#604032" }, { name: "Creme", hex: "#EFE3D1" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10063,
    code: "11236",
    name: "Vestido Bianca",
    slug: "vestido-bianca-11236",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Vestido",
    price: 559.90,
    description: "Vestido Bianca — coleção summer-26-10-26 (MYSK).",
    composition: " Chiffon 100% Poliéster 34 36 38 40 tangerina e camel",
    images: [
      "assets/mysk/summer-26-10-26/11236-modelo-1.jpg",
      "assets/mysk/summer-26-10-26/11236-peca.jpg"
    ],
    colors: [{ name: "Conforme catálogo", hex: "#D9D3CB" }],
    sizes: ["34", "36", "38", "40"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10064,
    code: "11272",
    name: "Vestido Carla",
    slug: "vestido-carla-11272",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Vestido",
    price: 479.90,
    description: "Vestido Carla — coleção summer-26-10-26 (MYSK).",
    composition: " Chiffon 100% Poliéster 34 36 38 40 tangerina e camel",
    images: [
      "assets/mysk/summer-26-10-26/11272-modelo-1.jpg",
      "assets/mysk/summer-26-10-26/11272-peca.jpg"
    ],
    colors: [{ name: "Conforme catálogo", hex: "#D9D3CB" }],
    sizes: ["34", "36", "38", "40"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10065,
    code: "11199",
    name: "Vestido Dalila",
    slug: "vestido-dalila-11199",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Vestido",
    price: 439.90,
    description: "Vestido Dalila — coleção summer-26-10-26 (MYSK).",
    composition: " Alfaiataria 90% Póliéster 10% Elastano 36 38 40 42 off, marrom e preto",
    images: [
      "assets/mysk/summer-26-10-26/11199-modelo-1.jpg",
      "assets/mysk/summer-26-10-26/11199-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Preto", hex: "#161616" }, { name: "Marrom", hex: "#704B37" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10066,
    code: "11525",
    name: "Blusa Ombro A Ombro Estela",
    slug: "blusa-ombro-a-ombro-estela-11525",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Blusa",
    price: 279.90,
    description: "Blusa Ombro A Ombro Estela — coleção summer-26-10-26 (MYSK).",
    composition: " 36 38 40 42 Tricot 48% Viscose 48% Acrílico 4% Elastano off e preto",
    images: [
      "assets/mysk/summer-26-10-26/11533-modelo-1.jpg",
      "assets/mysk/summer-26-10-26/11525-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Preto", hex: "#161616" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10067,
    code: "11533",
    name: "Calça Alexandra",
    slug: "calca-alexandra-11533",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Calça",
    price: 379.90,
    description: "Calça Alexandra — coleção summer-26-10-26 (MYSK).",
    composition: " Jeans 100% Algodão 34 36 38 40 jeans claro e jeans escuro",
    images: [
      "assets/mysk/summer-26-10-26/11533-peca.jpg"
    ],
    colors: [{ name: "Conforme catálogo", hex: "#D9D3CB" }],
    sizes: ["34", "36", "38", "40"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10068,
    code: "11222",
    name: "Vestido Lidia",
    slug: "vestido-lidia-11222",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Vestido",
    price: 599.90,
    description: "Vestido Lidia — coleção summer-26-10-26 (MYSK).",
    composition: " 36 38 40 42 Linho 68% Viscose 28% Linho 4% Fibras diversas preto, vermelho, off e azul",
    images: [
      "assets/mysk/summer-26-10-26/11222-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Preto", hex: "#161616" }, { name: "Azul", hex: "#7296C5" }, { name: "Vermelho", hex: "#B72D34" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10069,
    code: "11082",
    name: "Regata Agatha",
    slug: "regata-agatha-11082",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Regata",
    price: 179.90,
    description: "Regata Agatha — coleção summer-26-10-26 (MYSK).",
    composition: " Malha Canelada 97% Algodão 3% Elastano 36 38 40 42 azul, preto, off e marrom",
    images: [
      "assets/mysk/summer-26-10-26/11082-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Preto", hex: "#161616" }, { name: "Azul", hex: "#7296C5" }, { name: "Marrom", hex: "#704B37" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 10070,
    code: "11083",
    name: "Regata Lina",
    slug: "regata-lina-11083",
    brand: "mysk",
    catalog: "Summer 26",
    category: "Regata",
    price: 159.90,
    description: "Regata Lina — coleção summer-26-10-26 (MYSK).",
    composition: " Malha Canelada 97% Algodão 3% Elastano 36 38 40 42 azul, preto, off e marrom",
    images: [
      "assets/mysk/summer-26-10-26/11083-peca.jpg"
    ],
    colors: [{ name: "Off", hex: "#F8F5EF" }, { name: "Preto", hex: "#161616" }, { name: "Azul", hex: "#7296C5" }, { name: "Marrom", hex: "#704B37" }],
    sizes: ["36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-23"
  },
  {
    id: 143,
    code: "39792",
    name: "Blusa Paetê",
    slug: "blusa-paete-39792",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Blusa",
    price: 479.80,
    description: "Blusa Paetê do catálogo Alto Verão 27.",
    composition: "Paetê - 85% POLIÉSTER 15% POLIAMIDA",
    images: [
      "assets/esmeral/alto-verao-27/39792-1.jpg",
      "assets/esmeral/alto-verao-27/39792-peca.jpg",
    ],
    colors: [
      { name: "Bege", hex: "#D9C8AD" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 144,
    code: "39793",
    name: "Mini Saia Paetê",
    slug: "mini-saia-paete-39793",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Saia",
    price: 319.80,
    description: "Mini Saia Paetê do catálogo Alto Verão 27.",
    composition: "Paetê - 85% POLIÉSTER 15% POLIAMIDA",
    images: [
      "assets/esmeral/alto-verao-27/39793-1.jpg",
      "assets/esmeral/alto-verao-27/39793-peca.jpg",
    ],
    colors: [
      { name: "Bege", hex: "#D9C8AD" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 145,
    code: "39820",
    name: "Body Com Detalhe Nas Alças",
    slug: "body-com-detalhe-nas-alcas-39820",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Body",
    price: 299.80,
    description: "Body Com Detalhe Nas Alças do catálogo Alto Verão 27.",
    composition: "Malha - 95% POLIAMIDA 5% ELASTANO",
    images: [
      "assets/esmeral/alto-verao-27/39820-1.jpg",
      "assets/esmeral/alto-verao-27/39820-2.jpg",
      "assets/esmeral/alto-verao-27/39820-3.jpg",
      "assets/esmeral/alto-verao-27/39820-peca.jpg",
    ],
    colors: [
      { name: "Off White", hex: "#F8F3EA" },
      { name: "Preto", hex: "#111111" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 146,
    code: "39765",
    name: "Calça Harém Chiffon",
    slug: "calca-harem-chiffon-39765",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Calça",
    price: 397.80,
    description: "Calça Harém Chiffon do catálogo Alto Verão 27.",
    composition: "Chiffon - 100% POLIÉSTER",
    images: [
      "assets/esmeral/alto-verao-27/39765-2.jpg",
      "assets/esmeral/alto-verao-27/39765-1.jpg",
      "assets/esmeral/alto-verao-27/39765-3.jpg",
      "assets/esmeral/alto-verao-27/39765-peca.jpg",
    ],
    colors: [
      { name: "Preto", hex: "#111111" },
      { name: "Rose", hex: "#D9A0A6" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 147,
    code: "39807",
    name: "Blusa Degagê Alfaiataria",
    slug: "blusa-degage-alfaiataria-39807",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Blusa",
    price: 257.80,
    description: "Blusa Degagê Alfaiataria do catálogo Alto Verão 27.",
    composition: "Alfaiataria - 95% POLIÉSTER 5% ELASTANO",
    images: [
      "assets/esmeral/alto-verao-27/39807-3.jpg",
      "assets/esmeral/alto-verao-27/39807-1.jpg",
      "assets/esmeral/alto-verao-27/39807-2.jpg",
      "assets/esmeral/alto-verao-27/39807-4.jpg",
      "assets/esmeral/alto-verao-27/39807-peca.jpg",
    ],
    colors: [
      { name: "Off White", hex: "#F8F3EA" },
      { name: "Bege", hex: "#D9C8AD" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 148,
    code: "39810",
    name: "Calça Básica Alfaiataria",
    slug: "calca-basica-alfaiataria-39810",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Calça",
    price: 359.80,
    description: "Calça Básica Alfaiataria do catálogo Alto Verão 27.",
    composition: "Alfaiataria - 95% POLIÉSTER 5% ELASTANO",
    images: [
      "assets/esmeral/alto-verao-27/39810-1.jpg",
      "assets/esmeral/alto-verao-27/39810-2.jpg",
      "assets/esmeral/alto-verao-27/39810-3.jpg",
      "assets/esmeral/alto-verao-27/39810-4.jpg",
      "assets/esmeral/alto-verao-27/39810-peca.jpg",
    ],
    colors: [
      { name: "Off White", hex: "#F8F3EA" },
      { name: "Bege", hex: "#D9C8AD" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 149,
    code: "39803",
    name: "Vestido Longo Sem Alças",
    slug: "vestido-longo-sem-alcas-39803",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Vestido",
    price: 519.80,
    description: "Vestido Longo Sem Alças do catálogo Alto Verão 27.",
    composition: "Malha - 96% POLIÉSTER 4% ELASTANO",
    images: [
      "assets/esmeral/alto-verao-27/39803-1.jpg",
      "assets/esmeral/alto-verao-27/39803-2.jpg",
      "assets/esmeral/alto-verao-27/39803-peca.jpg",
    ],
    colors: [
      { name: "Terracota", hex: "#B85C43" },
      { name: "Preto", hex: "#111111" },
      { name: "Bege", hex: "#D9C8AD" },
      { name: "Verde", hex: "#90B255" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 150,
    code: "39821",
    name: "Vestido Degagê Cetim",
    slug: "vestido-degage-cetim-39821",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Vestido",
    price: 479.80,
    description: "Vestido Degagê Cetim do catálogo Alto Verão 27.",
    composition: "Cetim - 100% POLIÉSTER",
    images: [
      "assets/esmeral/alto-verao-27/39821-1.jpg",
      "assets/esmeral/alto-verao-27/39821-2.jpg",
      "assets/esmeral/alto-verao-27/39821-3.jpg",
      "assets/esmeral/alto-verao-27/39821-4.jpg",
      "assets/esmeral/alto-verao-27/39821-peca.jpg",
    ],
    colors: [
      { name: "Vermelho", hex: "#C62828" },
      { name: "Marrom", hex: "#6B3F2A" },
      { name: "Bege", hex: "#D9C8AD" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 151,
    code: "39824",
    name: "Blusa Peplum Renda",
    slug: "blusa-peplum-renda-39824",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Blusa",
    price: 199.80,
    description: "Blusa Peplum Renda do catálogo Alto Verão 27.",
    composition: "Renda - 45% POLIAMIDA 35% ALGODÃO 20% VISCOSE",
    images: [
      "assets/esmeral/alto-verao-27/39824-2.jpg",
      "assets/esmeral/alto-verao-27/39824-1.jpg",
      "assets/esmeral/alto-verao-27/39824-3.jpg",
      "assets/esmeral/alto-verao-27/39824-4.jpg",
      "assets/esmeral/alto-verao-27/39824-peca.jpg",
    ],
    colors: [
      { name: "Off White", hex: "#F8F3EA" },
      { name: "Vermelho", hex: "#C62828" },
      { name: "Marrom", hex: "#6B3F2A" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 152,
    code: "39822",
    name: "Calça De Renda",
    slug: "calca-de-renda-39822",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Calça",
    price: 339.80,
    description: "Calça De Renda do catálogo Alto Verão 27.",
    composition: "Renda - 45% POLIAMIDA 35% ALGODÃO 20% VISCOSE",
    images: [
      "assets/esmeral/alto-verao-27/39822-1.jpg",
      "assets/esmeral/alto-verao-27/39822-2.jpg",
      "assets/esmeral/alto-verao-27/39822-3.jpg",
      "assets/esmeral/alto-verao-27/39822-4.jpg",
      "assets/esmeral/alto-verao-27/39822-peca.jpg",
    ],
    colors: [
      { name: "Off White", hex: "#F8F3EA" },
      { name: "Vermelho", hex: "#C62828" },
      { name: "Marrom", hex: "#6B3F2A" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 153,
    code: "39791",
    name: "Macaquinho Alfaiataria",
    slug: "macaquinho-alfaiataria-39791",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Macaquinho",
    price: 359.80,
    description: "Macaquinho Alfaiataria do catálogo Alto Verão 27.",
    composition: "Alfaiataria - 93% POLIÉSTER 7% ELASTANO",
    images: [
      "assets/esmeral/alto-verao-27/39791-1.jpg",
      "assets/esmeral/alto-verao-27/39791-2.jpg",
      "assets/esmeral/alto-verao-27/39791-peca.jpg",
    ],
    colors: [
      { name: "Off White", hex: "#F8F3EA" },
      { name: "Vermelho", hex: "#C62828" },
      { name: "Preto", hex: "#111111" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 154,
    code: "39834",
    name: "Blusa Sem Alças Com Babado",
    slug: "blusa-sem-alcas-com-babado-39834",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Blusa",
    price: 259.80,
    description: "Blusa Sem Alças Com Babado do catálogo Alto Verão 27.",
    composition: "Alfaiataria - 93% POLIÉSTER 7% ELASTANO",
    images: [
      "assets/esmeral/alto-verao-27/39834-2.jpg",
      "assets/esmeral/alto-verao-27/39834-1.jpg",
      "assets/esmeral/alto-verao-27/39834-peca.jpg",
    ],
    colors: [
      { name: "Off White", hex: "#F8F3EA" },
      { name: "Vermelho", hex: "#C62828" },
      { name: "Preto", hex: "#111111" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 155,
    code: "39785",
    name: "Calça Jeans Com Fenda",
    slug: "calca-jeans-com-fenda-39785",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Calça",
    price: 499.80,
    description: "Calça Jeans Com Fenda do catálogo Alto Verão 27.",
    composition: "Jeans - 100% ALGODÃO",
    images: [
      "assets/esmeral/alto-verao-27/39785-1.jpg",
      "assets/esmeral/alto-verao-27/39785-2.jpg",
      "assets/esmeral/alto-verao-27/39785-peca.jpg",
    ],
    colors: [
      { name: "Azul Médio", hex: "#4E78A8" }
    ],
    sizes: ["34", "36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 156,
    code: "39774",
    name: "Calça Balloon Jeans",
    slug: "calca-balloon-jeans-39774",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Calça",
    price: 439.80,
    description: "Calça Balloon Jeans do catálogo Alto Verão 27.",
    composition: "Jeans - 100% ALGODÃO",
    images: [
      "assets/esmeral/alto-verao-27/39774-peca.jpg",
    ],
    colors: [
      { name: "Azul Médio", hex: "#4E78A8" }
    ],
    sizes: ["34", "36", "38", "40", "42"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 157,
    code: "39838",
    name: "Saia Shorts Alfaiataria",
    slug: "saia-shorts-alfaiataria-39838",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Saia",
    price: 359.80,
    description: "Saia Shorts Alfaiataria do catálogo Alto Verão 27.",
    composition: "Alfaiataria - 97% POLIÉSTER 3% ELASTANO",
    images: [
      "assets/esmeral/alto-verao-27/39838-peca.jpg",
    ],
    colors: [
      { name: "Vermelho", hex: "#C62828" },
      { name: "Marrom", hex: "#6B3F2A" },
      { name: "Bege", hex: "#D9C8AD" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 158,
    code: "39802",
    name: "Vestido Paetê / Crepe",
    slug: "vestido-paete-crepe-39802",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Vestido",
    price: 439.80,
    description: "Vestido Paetê / Crepe do catálogo Alto Verão 27.",
    composition: "Paetê - 100% POLIÉSTER",
    images: [
      "assets/esmeral/alto-verao-27/39802-1.jpg",
      "assets/esmeral/alto-verao-27/39802-2.jpg",
      "assets/esmeral/alto-verao-27/39802-peca.jpg",
    ],
    colors: [
      { name: "Bege", hex: "#D9C8AD" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 159,
    code: "39842",
    name: "Vestido Curto Paetê",
    slug: "vestido-curto-paete-39842",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Vestido",
    price: 539.80,
    description: "Vestido Curto Paetê do catálogo Alto Verão 27.",
    composition: "Paetê - 100% POLIÉSTER",
    images: [
      "assets/esmeral/alto-verao-27/39842-1.jpg",
      "assets/esmeral/alto-verao-27/39842-2.jpg",
      "assets/esmeral/alto-verao-27/39842-3.jpg",
      "assets/esmeral/alto-verao-27/39842-4.jpg",
      "assets/esmeral/alto-verao-27/39842-peca.jpg",
    ],
    colors: [
      { name: "Dourado", hex: "#D4AF37" },
      { name: "Prata", hex: "#BFC2C5" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 160,
    code: "39789",
    name: "Tee Com Faixa Na Cintura",
    slug: "tee-com-faixa-na-cintura-39789",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Camiseta",
    price: 339.80,
    description: "Tee Com Faixa Na Cintura do catálogo Alto Verão 27.",
    composition: "Canelado - 91% VISCOSE 9% ELASTANO",
    images: [
      "assets/esmeral/alto-verao-27/39789-2.jpg",
      "assets/esmeral/alto-verao-27/39789-1.jpg",
      "assets/esmeral/alto-verao-27/39789-3.jpg",
      "assets/esmeral/alto-verao-27/39789-4.jpg",
      "assets/esmeral/alto-verao-27/39789-peca.jpg",
    ],
    colors: [
      { name: "Off White", hex: "#F8F3EA" },
      { name: "Marrom", hex: "#6B3F2A" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 161,
    code: "39683",
    name: "Calça Cós Dobrado",
    slug: "calca-cos-dobrado-39683",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Calça",
    price: 559.80,
    description: "Calça Cós Dobrado do catálogo Alto Verão 27.",
    composition: "Viscose - 92% VISCOSE 8% POLIÉSTER",
    images: [
      "assets/esmeral/alto-verao-27/39683-1.jpg",
      "assets/esmeral/alto-verao-27/39683-2.jpg",
      "assets/esmeral/alto-verao-27/39683-3.jpg",
      "assets/esmeral/alto-verao-27/39683-4.jpg",
      "assets/esmeral/alto-verao-27/39683-peca.jpg",
    ],
    colors: [
      { name: "Marrom", hex: "#6B3F2A" },
      { name: "Bege", hex: "#D9C8AD" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 162,
    code: "39760",
    name: "Tee Pregas Algodão",
    slug: "tee-pregas-algodao-39760",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Camiseta",
    price: 219.80,
    description: "Tee Pregas Algodão do catálogo Alto Verão 27.",
    composition: "Malha - 100% ALGODÃO",
    images: [
      "assets/esmeral/alto-verao-27/39760-peca.jpg",
    ],
    colors: [
      { name: "Off White", hex: "#F8F3EA" },
      { name: "Amarelo", hex: "#F4D76B" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
  },
  {
    id: 163,
    code: "39673",
    name: "Body Um Ombro Tule",
    slug: "body-um-ombro-tule-39673",
    brand: "esmeral",
    catalog: "Alto Verão 27",
    category: "Body",
    price: 231.80,
    description: "Body Um Ombro Tule do catálogo Alto Verão 27.",
    composition: "Tule - 96% POLIÉSTER 4% ELASTANO",
    images: [
      "assets/esmeral/alto-verao-27/39673-peca.jpg",
    ],
    colors: [
      { name: "Vermelho", hex: "#C62828" },
      { name: "Preto", hex: "#111111" }
    ],
    sizes: ["P", "M", "G"],
    stock: 5,
    isActive: true,
    createdAt: "2026-10-05"
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
  },
];
