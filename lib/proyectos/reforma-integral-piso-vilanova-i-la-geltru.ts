import type { Project } from './types';

const IMG = '/images/proyectos/reforma-integral-piso-vilanova-i-la-geltru';

export const project: Project = {
  slug: 'reforma-integral-piso-vilanova-i-la-geltru',
  title: 'Reforma integral de piso — Vilanova i la Geltrú',
  metaTitle: 'Reforma integral de piso en Vilanova | Reformix',
  metaDescription:
    'Reforma integral de piso en Vilanova i la Geltrú: electricidad, fontanería, baño, suelos, cocina Obramat y pintura. Pide presupuesto.',
  h1: 'Reforma integral de piso en Vilanova i la Geltrú',
  subtitle:
    'De la demolición al piso habitable: instalaciones, baño, suelos, cocina Obramat y acabados de pintura.',
  heroImage: `${IMG}/despues-01-salon.webp`,
  heroImageAlt:
    'Salón reformado con suelos de aspecto madera en un piso de Vilanova i la Geltrú',
  heroPrimaryCta: {
    text: 'Pedir presupuesto de reforma integral',
    href: '/contacto',
  },
  heroSecondaryCta: {
    text: 'WhatsApp',
    href: 'https://wa.me/34642029572',
  },
  municipioSlug: 'vilanova-i-la-geltru',
  serviceSlugs: [
    'reformas-integrales-pisos',
    'reformas-banos',
    'reformas-cocinas',
    'electricidad',
    'fontaneria',
    'alicatado',
    'pintura-interior',
  ],
  keywords: [
    'reforma integral piso Vilanova',
    'reforma piso Vilanova i la Geltrú',
    'reforma baño Vilanova',
    'montaje cocina Obramat Vilanova',
    'cambio electricidad piso Vilanova',
    'fontanería reforma integral Garraf',
    'alicatado baño Vilanova',
    'presupuesto reforma integral Vilanova',
  ],
  ficha: {
    tipo: 'Piso — reforma integral',
    zona: 'Vilanova i la Geltrú',
    trabajos:
      'Demolición, electricidad, agua y desagüe, alicatado de baño, suelos, cocina Obramat, alisado y pintura',
    sistema: 'Demolición + instalaciones + baño + suelos + cocina + pintura',
    remates: 'Salón habitable y cocina operativa',
  },
  headings: {
    reto: 'Abrir tabiques y renovar instalaciones sin dejar estancias a medias',
    solucion: 'Demolición, cobre, baño, suelos, cocina Obramat y pintura',
    proceso: 'Cómo reformamos este piso en Vilanova',
    resultado: 'Salón usable el mismo día que la cocina Obramat',
    takeaways: 'Qué acotar en una integral de piso',
  },
  reto:
    'Este piso en Vilanova i la Geltrú pedía derribo de tabiques, electricidad nueva, fontanería de baño en cobre, suelos, cocina Obramat y pintura. El riesgo era habitual: acabar el salón y dejar la cocina o el baño pendientes de otro oficio semanas después. Había que cerrar instalaciones antes de alicatar y pintar, y entregar estancias habitables a la vez.',
  solucion:
    'Asumimos demolición donde hacía falta, cambio de electricidad y de agua/desagüe, alicatado de baño con plato de ducha, suelos de las estancias, montaje de cocina Obramat y pintura de paredes y techos. Un solo cierre de obra: cocina incluida, sin remates a cargo de otro contratista.',
  proceso: [
    {
      title: 'Demolición y apertura',
      text: 'Abrimos tabiques de ladrillo hueco y dejamos la planta clara para marcar rozas y pasos de instalaciones. Con la planta abierta se ve dónde pasar cobre y cableado sin pelear con el suelo nuevo.',
    },
    {
      title: 'Electricidad y fontanería',
      text: 'Renovamos la instalación eléctrica y la fontanería del baño en cobre (agua caliente y fría). Cerrar esta fase evita reabrir paredes tras alicatar o pintar: el error más caro en una integral.',
    },
    {
      title: 'Baño y suelos',
      text: 'Alicatamos la ducha, colocamos el plato y avanzamos suelos de aspecto madera en las estancias. El piso deja de ser obra abierta y vuelve a circularse como vivienda.',
    },
    {
      title: 'Cocina Obramat y pintura',
      text: 'Montamos la cocina Obramat con fregadero y encimera, alisamos y pintamos paredes y techos. Salón y cocina se entregan juntos, sin huecos pendientes a la vista.',
    },
  ],
  resultado:
    'El salón se vive con suelos nuevos y paredes pintadas; al lado, la cocina Obramat está operativa y el baño ya tiene ducha alicatada. Instalaciones nuevas detrás; delante, un piso que se puede ocupar el mismo día del cierre.',
  trustPoints: [
    'Presupuesto cerrado',
    'Alcance por escrito',
    'Garantía sobre lo ejecutado',
  ],
  midCta: {
    title: '¿Baño y cocina van enteros en la misma obra?',
    description:
      'Eso mueve plazo y presupuesto más que el resto de estancias. Con fotos de cada una te acotamos el alcance.',
    buttonText: 'Pedir presupuesto de reforma integral',
    buttonHref: '/contacto',
    features: [],
  },
  takeaways: [
    'Define pronto si cocina y baño van enteros: es lo que más mueve plazo y presupuesto.',
    'Electricidad y fontanería se cierran antes de alicatar y pintar; abrir después dobla polvo y tiempo.',
    'Fotos del portal y del acceso de material acotan logística mejor que solo el plano de planta.',
  ],
  galleryIntro:
    'De la demolición a la cocina Obramat: reforma integral en Vilanova i la Geltrú.',
  gallery: [
    {
      src: `${IMG}/antes-01-demolicion-tabiques.webp`,
      alt: 'Demolición de tabiques al inicio de una reforma integral en Vilanova i la Geltrú',
      caption: 'Antes — demolición de tabiques',
      phase: 'antes',
    },
    {
      src: `${IMG}/proceso-01-derribo-ladrillo.webp`,
      alt: 'Derribo de tabique de ladrillo durante reforma de piso en Vilanova',
      caption: 'Proceso — derribo de ladrillo',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-02-fontaneria-bano.webp`,
      alt: 'Fontanería de cobre en baño durante reforma integral en Vilanova i la Geltrú',
      caption: 'Proceso — fontanería de baño',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-03-ducha-alicatado.webp`,
      alt: 'Plato de ducha y alicatado en baño reformado en Vilanova',
      caption: 'Proceso — ducha y alicatado',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-04-suelos-estancias.webp`,
      alt: 'Colocación de suelos en estancias durante reforma de piso en Vilanova',
      caption: 'Proceso — suelos de estancias',
      phase: 'proceso',
    },
    {
      src: `${IMG}/despues-01-salon.webp`,
      alt: 'Salón reformado tras reforma integral de piso en Vilanova i la Geltrú',
      caption: 'Después — salón',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-02-cocina-obramat.webp`,
      alt: 'Cocina Obramat montada en reforma integral de piso en Vilanova',
      caption: 'Después — cocina Obramat',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-03-cocina-detalle.webp`,
      alt: 'Detalle de cocina reformada con fregadero y encimera en Vilanova i la Geltrú',
      caption: 'Después — detalle de cocina',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-04-estancia-final.webp`,
      alt: 'Estancia final acabada tras reforma integral en Vilanova i la Geltrú',
      caption: 'Después — estancia final',
      phase: 'despues',
    },
  ],
  relatedServices: [
    { name: 'Reformas integrales de pisos', href: '/reformas-integrales-pisos' },
    { name: 'Reformas de baños', href: '/reformas-banos' },
    { name: 'Reformas de cocinas', href: '/reformas-cocinas' },
    { name: 'Electricidad', href: '/electricidad' },
    { name: 'Fontanería', href: '/fontaneria' },
    { name: 'Alicatado', href: '/alicatado' },
    { name: 'Pintura interior', href: '/pintura-interior' },
  ],
  faqs: [
    {
      question: '¿Qué incluyó esta reforma integral en Vilanova?',
      answer:
        'Demolición donde hacía falta, electricidad, agua y desagüe, alicatado de baño con plato de ducha, suelos, montaje de cocina Obramat, alisado y pintura.',
    },
    {
      question: '¿La cocina Obramat se trata como un proyecto aparte?',
      answer:
        'No aquí: forma parte de la integral. Si solo quisieras montaje de cocina, el alcance y las fotos serían otros.',
    },
    {
      question: '¿Cuánto cuesta una reforma integral de piso como esta?',
      answer:
        'Pesan el número de estancias, el estado de las instalaciones y si cocina y baño van enteros. Con fotos de cada estancia te damos presupuesto cerrado.',
    },
    {
      question: '¿Hacéis integrales en Vilanova i la Geltrú?',
      answer:
        'Sí, cuando alcance y acceso encajan. Con listado de estancias y fotos del portal te orientamos.',
    },
  ],
  faqTitleLines: ['Preguntas sobre', 'esta reforma integral'],
  closingCta: {
    title: '¿Integral con baño y cocina Obramat juntos?',
    description:
      'Envía fotos de cada estancia y del portal. Te proponemos secuencia de obra y presupuesto cerrado.',
    buttonText: 'Pedir presupuesto de reforma integral',
    buttonHref: '/contacto',
    features: ['Fotos por estancia', 'Cierre único', 'Presupuesto cerrado'],
  },
  cardSummary:
    'Reforma integral de piso en Vilanova: instalaciones, baño, suelos, cocina Obramat y pintura.',
};
