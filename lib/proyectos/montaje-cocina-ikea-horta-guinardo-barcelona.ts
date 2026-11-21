import type { Project } from './types';

const IMG = '/images/proyectos/montaje-cocina-ikea-horta-guinardo-barcelona';

export const project: Project = {
  slug: 'montaje-cocina-ikea-horta-guinardo-barcelona',
  title: 'Montaje de cocina IKEA — Horta-Guinardó, Barcelona',
  metaTitle: 'Montaje cocina IKEA en Horta-Guinardó | Reformix',
  metaDescription:
    'Montaje de cocina IKEA en Horta-Guinardó: instalaciones, módulos y encastre de electrodomésticos en 2 semanas. Pide presupuesto.',
  h1: 'Montaje de cocina IKEA en Horta-Guinardó',
  subtitle:
    'De la cocina vaciada a módulos IKEA en L, con encimera de gas, horno, campana y fregadero listos en dos semanas.',
  heroImage: `${IMG}/despues-01-coccion-horno.webp`,
  heroImageAlt:
    'Cocina IKEA acabada en Horta-Guinardó con encimera de gas, horno, campana y muebles blancos en Barcelona',
  heroPrimaryCta: {
    text: 'Pedir presupuesto de montaje',
    href: '/contacto',
  },
  heroSecondaryCta: {
    text: 'WhatsApp',
    href: 'https://wa.me/34642029572',
  },
  municipioSlug: 'barcelona',
  barrio: 'Horta-Guinardó',
  serviceSlugs: ['montaje-muebles-cocinas', 'reformas-cocinas'],
  keywords: [
    'montaje cocina IKEA Barcelona',
    'montaje cocina IKEA Horta-Guinardó',
    'montar cocina IKEA Barcelona',
    'encastre electrodomésticos cocina Barcelona',
    'montaje muebles cocina Horta',
    'reforma cocina Horta-Guinardó',
    'montaje módulos IKEA Barcelona',
    'conexión encimera gas horno campana Barcelona',
  ],
  ficha: {
    tipo: 'Cocina en piso',
    zona: 'Barcelona (Horta-Guinardó)',
    trabajos:
      'Instalaciones, montaje de cocina IKEA y encastre de electrodomésticos',
    sistema: 'Desmontaje + fontanería/electricidad + montaje IKEA + encastre',
    remates: 'Fregadero, encimera, LED bajo muebles y tomas eléctricas',
    plazo: '2 semanas',
  },
  headings: {
    reto: 'Por qué montar IKEA no empieza atornillando el primer módulo',
    solucion: 'Instalaciones, montaje y encastre con la misma cuadrilla',
    proceso: 'Cómo montamos la cocina IKEA en Horta-Guinardó',
    resultado: 'Cocina IKEA en L lista para cocinar en Barcelona',
    takeaways: 'Qué conviene decidir antes de montar una IKEA',
  },
  reto:
    'En este piso de Horta-Guinardó —Barcelona— la cocina vieja ya no servía. Había que vaciar el espacio y dejar agua y luz donde pedía el plano IKEA antes de abrir cajas. Montar módulos sobre tomas mal situadas obliga a desmontar después. Pedían una cocina en L con encimera oscura, zona de cocción integrada y vitrinas iluminadas, entregada en dos semanas.',
  solucion:
    'Cubrimos vaciado, fontanería y electricidad según el plano IKEA, montaje de módulos y encastre de encimera de gas, horno, campana, microondas y fregadero. La misma cuadrilla que niveló las bases cerró las pruebas: sin esperar a un fontanero externo para dar por usable la cocina.',
  proceso: [
    {
      title: 'Vaciado y preparación del espacio',
      text: 'Retiramos lo viejo, protegimos el suelo y dejamos el perímetro libre. Marcamos alturas de muebles altos, encimera y puntos de agua y luz según el plano IKEA, no a ojo sobre la pared.',
    },
    {
      title: 'Fontanería y electricidad',
      text: 'Reubicamos cajas eléctricas y tuberías de cobre donde pedían fregadero y cocción. Con las tomas y el desagüe en su sitio, el montaje ya no pelea con rozas abiertas ni con un punto de agua a media altura.',
    },
    {
      title: 'Montaje de módulos IKEA',
      text: 'Montamos bases y altos en L, nivelamos, fijamos y rematamos herrajes. Encajamos la encimera oscura, el fregadero y los frentes; las vitrinas superiores llevan luz interior y LED bajo muebles en la zona de trabajo.',
    },
    {
      title: 'Encastre y pruebas',
      text: 'Encastramos encimera de gas, horno, campana y microondas; conectamos agua, desagüe, electricidad y gas. Cada circuito se probó antes de la entrega: dos semanas del vaciado a la cocina usable.',
    },
  ],
  resultado:
    'La cocina IKEA en L quedó operativa en Horta-Guinardó: cocción con horno y campana, fregadero inox y vitrinas iluminadas. La encimera oscura queda alineada con el uso real; las tomas negras caen donde se usan, no tapadas por un módulo mal medido.',
  trustPoints: [
    'Presupuesto cerrado',
    'Alcance por escrito',
    'Garantía sobre lo ejecutado',
  ],
  midCta: {
    title: '¿Vas a montar una cocina IKEA en Barcelona?',
    description:
      'Revisamos plano, instalaciones y acceso al piso antes de cerrar alcance y plazo.',
    buttonText: 'Pedir presupuesto de montaje',
    buttonHref: '/contacto',
    features: [],
  },
  takeaways: [
    'Trae el plano IKEA (o el listado de módulos) antes de tocar instalaciones: fontanería y electricidad se deciden con medidas reales, no con la foto del catálogo.',
    'Si las instalaciones y el montaje van por separado, pide fechas solapadas por escrito: un hueco de una semana entre medias suele ser tiempo muerto de alquiler o de convivencia en obra.',
    'Para un presupuesto útil, envía fotos del estado actual, si hay ascensor y qué electrodomésticos hay que encastrar: sin eso solo se puede hablar de rangos.',
  ],
  galleryIntro:
    'Instalaciones y resultado: cocina IKEA montada en Horta-Guinardó con encastre de electrodomésticos.',
  gallery: [
    {
      src: `${IMG}/antes-01-obra-nevera.webp`,
      alt: 'Cocina en obra en Horta-Guinardó Barcelona con nevera antigua, azulejos blancos y herramientas',
      caption: 'Antes — cocina vaciada antes del montaje',
      phase: 'antes',
    },
    {
      src: `${IMG}/proceso-01-instalaciones.webp`,
      alt: 'Cocina en reforma con cajas eléctricas abiertas, tuberías de cobre y escalera en Horta-Guinardó Barcelona',
      caption: 'Proceso — instalaciones eléctricas y fontanería',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-02-cobre-pared.webp`,
      alt: 'Pared con tuberías de cobre y tomas eléctricas preparadas para cocina IKEA en Barcelona',
      caption: 'Proceso — cobre, desagüe y tomas listas',
      phase: 'proceso',
    },
    {
      src: `${IMG}/despues-01-coccion-horno.webp`,
      alt: 'Cocina IKEA acabada en Horta-Guinardó con encimera de gas, horno, campana y muebles blancos en Barcelona',
      caption: 'Después — zona de cocción y electrodomésticos',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-02-vitrinas-fregadero.webp`,
      alt: 'Cocina IKEA en L con vitrinas iluminadas, fregadero y encimera oscura en piso de Horta-Guinardó Barcelona',
      caption: 'Después — cocina en L con vitrinas',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-03-encimera-led.webp`,
      alt: 'Detalle de encimera oscura con iluminación LED bajo muebles altos de cocina IKEA en Barcelona',
      caption: 'Después — detalle encimera y LED',
      phase: 'despues',
    },
  ],
  relatedServices: [
    {
      name: 'Montaje de muebles y cocinas',
      href: '/montaje-muebles-cocinas',
    },
    { name: 'Reformas de cocinas', href: '/reformas-cocinas' },
    { name: 'Electricidad', href: '/electricidad' },
  ],
  faqs: [
    {
      question: '¿El montaje IKEA incluía también la obra de la cocina?',
      answer:
        'Incluyó vaciado, fontanería, electricidad, montaje de módulos y encastre. Si en otro piso solo necesitas montaje sobre una cocina ya preparada, el alcance se reduce y lo dejamos por escrito.',
    },
    {
      question: '¿Cuánto duró el montaje de esta cocina IKEA?',
      answer:
        'Dos semanas de vaciado a entrega usable. El ritmo cambia si las instalaciones ya estaban bien situadas; aquí encajó el plazo acordado.',
    },
    {
      question: '¿Quién conectó la encimera de gas, el horno y la campana?',
      answer:
        'La misma cuadrilla del montaje. Encastramos, conectamos y comprobamos agua, desagüe, electricidad y gas antes de cerrar.',
    },
    {
      question: '¿Trabajáis montaje de cocinas IKEA en Horta-Guinardó?',
      answer:
        'Sí: este caso es en Horta-Guinardó y cubrimos el resto de Barcelona. Para presupuesto necesitamos plano o listado de módulos, fotos del espacio y acceso (ascensor o tramos).',
    },
    {
      question: '¿Cuánto cuesta montar una cocina IKEA como esta?',
      answer:
        'Aquí pesaron las instalaciones a medida del plano, los metros de módulos en L y el encastre de varios electrodomésticos. Cerramos precio midiendo el caso concreto, no con una tarifa fija por módulo de catálogo.',
    },
    {
      question: '¿El presupuesto de este proyecto pudo subir en obra?',
      answer:
        'No: el alcance iba cerrado. Si hubiera salido una instalación oculta a rehacer, lo habríamos documentado y presupuestado aparte antes de tocar; aquí no hizo falta.',
    },
  ],
  faqTitleLines: ['Preguntas sobre', 'este montaje IKEA en Barcelona'],
  closingCta: {
    title: '¿Quieres montar tu cocina IKEA con el mismo rigor?',
    description:
      'Te visitamos, miramos instalaciones y acceso, y te decimos qué alcance y plazo encajan antes de empezar.',
    buttonText: 'Pedir presupuesto de montaje',
    buttonHref: '/contacto',
    features: ['Revisión del plano', 'Alcance definido', 'Sin compromiso'],
  },
  cardSummary:
    'Cocina IKEA en Horta-Guinardó: instalaciones, montaje y encastre de electrodomésticos en 2 semanas.',
};
