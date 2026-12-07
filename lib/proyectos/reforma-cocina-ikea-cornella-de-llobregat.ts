import type { Project } from './types';

const IMG = '/images/proyectos/reforma-cocina-ikea-cornella-de-llobregat';

export const project: Project = {
  slug: 'reforma-cocina-ikea-cornella-de-llobregat',
  title: 'Reforma de cocina IKEA — Cornellà de Llobregat',
  metaTitle: 'Reforma de cocina IKEA en Cornellà | Reformix',
  metaDescription:
    'Reforma de cocina IKEA en Cornellà de Llobregat: agua, desagüe, electricidad, Pladur, alicatado y montaje. Pide presupuesto.',
  h1: 'Reforma de cocina IKEA en Cornellà de Llobregat',
  subtitle:
    'De la instalación abierta al montaje IKEA: agua, luz, Pladur, alicatado de cocción y muebles listos para usar.',
  heroImage: `${IMG}/despues-01-cocina-completa.webp`,
  heroImageAlt:
    'Cocina IKEA acabada con línea de cocción y pasillo de lavadora en Cornellà de Llobregat',
  heroPrimaryCta: {
    text: 'Pedir presupuesto de reforma de cocina',
    href: '/contacto',
  },
  heroSecondaryCta: {
    text: 'WhatsApp',
    href: 'https://wa.me/34642029572',
  },
  municipioSlug: 'cornella-de-llobregat',
  serviceSlugs: [
    'reformas-cocinas',
    'montaje-muebles-cocinas',
    'alicatado',
    'fontaneria',
    'electricidad',
    'pladur',
  ],
  keywords: [
    'reforma cocina IKEA Cornellà',
    'montaje cocina IKEA Cornellà de Llobregat',
    'reforma cocina Cornellà',
    'alicatado cocina Cornellà',
    'fontanería cocina Cornellà',
    'Pladur cocina Cornellà',
    'presupuesto reforma cocina Cornellà',
    'montaje muebles cocina Baix Llobregat',
  ],
  ficha: {
    tipo: 'Cocina en piso',
    zona: 'Cornellà de Llobregat',
    trabajos:
      'Cambio de agua y desagüe, electricidad, techo de Pladur, alicatado de cocción, suelo y montaje de cocina IKEA',
    sistema: 'Instalaciones + Pladur + alicatado + montaje IKEA',
    remates: 'Línea de cocción, puntos de luz y zona de lavadora',
  },
  headings: {
    reto: 'Cocina estrecha: techo abierto, cocción irregular y lavadora al fondo',
    solucion: 'Instalaciones y Pladur antes de abrir las cajas IKEA',
    proceso: 'Cómo reformamos esta cocina en Cornellà',
    resultado: 'IKEA montada, cocción alicatada y lavadora en su pasillo',
    takeaways: 'Qué fijar antes de montar IKEA',
  },
  reto:
    'En este piso de Cornellà la cocina era estrecha. El techo estaba abierto, el frente de cocción irregular y al fondo un pasillo con lavadora que el plano IKEA no resolvía solo. Había que renovar agua, desagüe y electricidad, cerrar con Pladur, alicatar la cocción y montar los muebles sin dejar el lavado como un añadido improvisado.',
  solucion:
    'Un solo alcance: fontanería y electricidad primero, Pladur y frente de cocción después, luego alicatado, suelo y montaje IKEA. El plano fija tomas y desagüe; la lavadora queda al final del pasillo, dentro del mismo circuito de obra.',
  proceso: [
    {
      title: 'Fontanería y electricidad',
      text: 'Abrimos rozas, montamos cobre y desagüe y situamos las cajas de fregadero y cocción. Fijamos acceso de material y horario de obra antes de picar: en piso compacto eso evita sorpresas con subida de módulos.',
    },
    {
      title: 'Pladur y frente de cocción',
      text: 'Cerramos el techo con Pladur, dejamos los puntos de luz y regularizamos el frente de cocción. Sin esa superficie estable, el alicatado se abre en la primera dilatación y el montaje hereda descuadres.',
    },
    {
      title: 'Alicatado, suelo y bases IKEA',
      text: 'Alicatamos la zona de cocción y colocamos el suelo. Con el perímetro limpio, nivelamos bases y altos IKEA según el plano, no a ojo sobre la pared vieja.',
    },
    {
      title: 'Montaje y pasillo de lavadora',
      text: 'Encastramos vitro, campana y fregadero, y rematamos el pasillo hasta la lavadora. El lavado queda fuera del área de cocción, pero con toma y desagüe resueltos en la misma obra.',
    },
  ],
  resultado:
    'La cocina se usa entera: módulos IKEA, alicatado de cocción, techo de Pladur con puntos de luz y lavadora al fondo del pasillo. Detrás de las paredes, agua y electricidad nuevas; delante, una línea lista para cocinar y lavar.',
  trustPoints: [
    'Presupuesto cerrado',
    'Alcance por escrito',
    'Garantía sobre lo ejecutado',
  ],
  midCta: {
    title: '¿La lavadora va en el mismo tramo que la cocina IKEA?',
    description:
      'Eso cambia desagüe, toma y ancho libre. Con el plano IKEA y una foto del pasillo acotamos alcance y plazo.',
    buttonText: 'Pedir presupuesto de reforma de cocina',
    buttonHref: '/contacto',
    features: [],
  },
  takeaways: [
    'Si el techo va en Pladur, ciérralo antes del alicatado de cocción: montar sobre un frente irregular alarga remates.',
    'La lavadora en pasillo cuenta en el plano IKEA: desagüe, toma y ancho libre se miden con cinta, no al final.',
    'Antes del montaje, mira portal y ascensor: la subida de módulos limita más que la foto bonita de la cocina.',
  ],
  galleryIntro:
    'De las instalaciones al pasillo de lavadora: reforma de cocina IKEA en Cornellà.',
  gallery: [
    {
      src: `${IMG}/proceso-01-fontaneria-electricidad.webp`,
      alt: 'Fontanería de cobre y electricidad en reforma de cocina en Cornellà de Llobregat',
      caption: 'Antes — instalaciones abiertas',
      phase: 'antes',
    },
    {
      src: `${IMG}/proceso-02-obra-cocina.webp`,
      alt: 'Obra de cocina en curso con paredes preparadas en Cornellà de Llobregat',
      caption: 'Proceso — obra de cocina',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-03-pladur-alicatado.webp`,
      alt: 'Cocina en montaje con Pladur y zona de alicatado preparada en Cornellà',
      caption: 'Proceso — Pladur y alicatado',
      phase: 'proceso',
    },
    {
      src: `${IMG}/despues-01-cocina-completa.webp`,
      alt: 'Cocina IKEA acabada en Cornellà de Llobregat con línea de cocción y lavadora al fondo',
      caption: 'Después — cocina completa',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-02-linea-coccion.webp`,
      alt: 'Línea de cocción y alicatado en cocina IKEA reformada en Cornellà',
      caption: 'Después — línea de cocción',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-03-pasillo-lavadora.webp`,
      alt: 'Pasillo de cocina con lavadora y caldera tras la reforma en Cornellà de Llobregat',
      caption: 'Después — pasillo y lavadora',
      phase: 'despues',
    },
  ],
  relatedServices: [
    { name: 'Reformas de cocinas', href: '/reformas-cocinas' },
    { name: 'Montaje de muebles de cocina', href: '/montaje-muebles-cocinas' },
    { name: 'Alicatado', href: '/alicatado' },
    { name: 'Fontanería', href: '/fontaneria' },
    { name: 'Electricidad', href: '/electricidad' },
    { name: 'Pladur', href: '/pladur' },
  ],
  faqs: [
    {
      question: '¿Qué incluyó esta reforma de cocina en Cornellà?',
      answer:
        'Cambio de agua y desagüe, electricidad, techo de Pladur, alicatado de cocción, suelo, montaje IKEA y remate del pasillo hasta la lavadora.',
    },
    {
      question: '¿El Pladur va antes o después del montaje IKEA?',
      answer:
        'Antes. Cerramos techo y frente de cocción, alicatamos y después montamos. Así los módulos no se miden sobre un techo abierto ni un frente irregular.',
    },
    {
      question: '¿Cuánto cuesta una reforma de cocina IKEA como esta?',
      answer:
        'Pesan el plano, si hay que rehacer techo y alicatado, y si la lavadora entra en el mismo tramo. Con listado IKEA y foto del pasillo te acotamos el presupuesto.',
    },
    {
      question: '¿Montáis cocinas IKEA en Cornellà y alrededores?',
      answer:
        'Sí. Cornellà entra en nuestra zona habitual. Con el plano IKEA y fotos del portal orientamos el alcance.',
    },
  ],
  faqTitleLines: ['Preguntas sobre', 'esta reforma de cocina'],
  closingCta: {
    title: '¿Cocina IKEA con Pladur y lavadora al fondo?',
    description:
      'Envía el plano y una foto del pasillo de lavado. Te proponemos secuencia de obra y presupuesto cerrado.',
    buttonText: 'Pedir presupuesto de reforma de cocina',
    buttonHref: '/contacto',
    features: ['Plano IKEA', 'Pasillo medido', 'Presupuesto cerrado'],
  },
  cardSummary:
    'Reforma de cocina IKEA en Cornellà: Pladur, alicatado de cocción, montaje y pasillo de lavadora.',
};
