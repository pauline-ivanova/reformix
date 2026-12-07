import type { Project } from './types';

const IMG = '/images/proyectos/rehabilitacion-fachada-montmar-castelldefels';

export const project: Project = {
  slug: 'rehabilitacion-fachada-montmar-castelldefels',
  title: 'Rehabilitación de fachada — Montmar, Castelldefels',
  metaTitle: 'Rehabilitación de fachada en Montmar | Reformix',
  metaDescription:
    'Rehabilitación de fachada en Montmar, Castelldefels: saneado, malla, pintura rugosa y revestimiento de piedra en el zócalo. Pide presupuesto.',
  h1: 'Rehabilitación de fachada en Montmar, Castelldefels',
  subtitle:
    'Saneado de capas sueltas, alisado con malla, pintura rugosa y revestimiento de piedra en el perímetro del patio.',
  heroImage: `${IMG}/despues-01-fachada-piedra.webp`,
  heroImageAlt:
    'Fachada blanca rehabilitada con zócalo de piedra y patio alicatado en Montmar Castelldefels',
  heroPrimaryCta: {
    text: 'Pedir presupuesto de fachada',
    href: '/contacto',
  },
  heroSecondaryCta: {
    text: 'WhatsApp',
    href: 'https://wa.me/34642029572',
  },
  municipioSlug: 'castelldefels',
  barrio: 'Montmar',
  serviceSlugs: ['rehabilitacion-casas', 'albanileria'],
  keywords: [
    'rehabilitación fachada Castelldefels',
    'saneado fachada Montmar',
    'pintura rugosa fachada Castelldefels',
    'alisado con malla fachada',
    'revestimiento piedra zócalo Castelldefels',
    'reparación grietas fachada Montmar',
    'reforma exterior casa Castelldefels',
    'presupuesto rehabilitación fachada Montmar',
  ],
  ficha: {
    tipo: 'Casa familiar — fachada y patio',
    zona: 'Castelldefels (Montmar)',
    trabajos:
      'Saneado de capas sueltas, alisado con malla, imprimación, pintura rugosa y revestimiento de piedra en zócalo',
    sistema: 'Saneado + malla + imprimación + pintura rugosa + piedra en zócalo',
    remates: 'Barandilla de patio y encuentros de peldaños',
  },
  headings: {
    reto: 'El patio enseña la fachada que más sufre',
    solucion: 'Saneado y malla; piedra solo donde el roce gana',
    proceso: 'Cómo rehabilitamos esta fachada en Montmar',
    resultado: 'Patio claro, zócalo de piedra y barandilla rematada',
    takeaways: 'Si el patio enseña pintura suelta',
  },
  reto:
    'En Montmar el fallo se veía en el patio: pintura suelta, humedad de paso y un zócalo que absorbía roce y salpicaduras. Pintar encima lo habría tapado pocas semanas. Había que sanear lo que no adhería, reforzar con malla donde hacía falta y decidir el remate inferior antes del color final. No era una fachada alta con andamio: era un patio de uso diario, con escalera y barandilla a la vista.',
  solucion:
    'Saneamos capas sueltas, alisamos con malla anti-fisuras, imprimamos entre capas y cerramos con pintura rugosa de efecto arena. En el perímetro del patio revestimos el zócalo de piedra: aguanta paso y riego sin reabrir el enfoscado cada temporada.',
  proceso: [
    {
      title: 'Saneado del patio',
      text: 'Picamos y retiramos lo que ya no adhería en paredes y encuentros del patio. Dejamos el soporte real a la vista antes de decidir, tramo a tramo, si bastaba regularizar o hacía falta refuerzo con malla.',
    },
    {
      title: 'Alisado con malla e imprimación',
      text: 'Aplicamos alisado con malla en zonas críticas e imprimación entre capas. Sin base estable, la humedad del patio castiga el acabado en cuanto vuelve a mojarse tras el riego o la lluvia.',
    },
    {
      title: 'Pintura rugosa',
      text: 'Cerramos con pintura rugosa de efecto arena. Unifica el tono del patio y disimula microirregularidades del saneado, sin parches visibles entre tramos.',
    },
    {
      title: 'Piedra en zócalo y barandilla',
      text: 'Revestimos el zócalo con piedra y rematamos encuentros, incluida la barandilla. El borde inferior queda listo para el roce del patio y el riego.',
    },
  ],
  resultado:
    'El patio se ve blanco y ordenado: pintura rugosa arriba, piedra abajo, barandilla rematada. El zócalo ya no “bebe” salpicaduras; no parece un retoque sobre soporte dudoso.',
  trustPoints: [
    'Presupuesto cerrado',
    'Alcance por escrito',
    'Garantía sobre lo ejecutado',
  ],
  midCta: {
    title: '¿Basta saneado local o hace falta piedra en el zócalo?',
    description:
      'Una foto de cerca del borde inferior y otra del patio entero: con eso vemos si la pintura sola aguanta o conviene revestir.',
    buttonText: 'Pedir presupuesto de fachada',
    buttonHref: '/contacto',
    features: [],
  },
  takeaways: [
    'En un patio, el zócalo decide la durabilidad: roce y riego acaban con la pintura antes que con el resto del paramento.',
    'Si la pintura se desprende a manchas, primero se sanea; la mano nueva solo aguanta sobre soporte sano.',
    'No presupuestes un patio como fachada alta: acceso, andamio y tipo de remate inferior son otros.',
  ],
  galleryIntro:
    'Del saneado del patio al zócalo de piedra: fachada en Montmar, Castelldefels.',
  gallery: [
    {
      src: `${IMG}/antes-01-patio-pintura-suelta.webp`,
      alt: 'Fachada de patio con pintura suelta antes de la rehabilitación en Montmar Castelldefels',
      caption: 'Antes — pintura suelta en el patio',
      phase: 'antes',
    },
    {
      src: `${IMG}/antes-02-escalera-exterior.webp`,
      alt: 'Escalera exterior y fachada degradada antes de la obra en Castelldefels',
      caption: 'Antes — escalera exterior',
      phase: 'antes',
    },
    {
      src: `${IMG}/proceso-01-enfoscado-mortero.webp`,
      alt: 'Enfoscado con mortero durante el saneado de fachada en Montmar Castelldefels',
      caption: 'Proceso — enfoscado y mortero',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-02-saneado-pared.webp`,
      alt: 'Saneado de pared exterior en rehabilitación de fachada en Castelldefels',
      caption: 'Proceso — saneado de pared',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-03-escalera-blanca.webp`,
      alt: 'Escalera exterior en proceso de acabado blanco en fachada de Montmar',
      caption: 'Proceso — escalera en blanco',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-04-piedra-zocalo.webp`,
      alt: 'Colocación de revestimiento de piedra en zócalo de patio en Castelldefels',
      caption: 'Proceso — piedra en zócalo',
      phase: 'proceso',
    },
    {
      src: `${IMG}/despues-01-fachada-piedra.webp`,
      alt: 'Fachada rehabilitada con zócalo de piedra en Montmar Castelldefels',
      caption: 'Después — fachada y piedra',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-02-pasillo-acabado.webp`,
      alt: 'Pasillo exterior acabado tras rehabilitación de fachada en Castelldefels',
      caption: 'Después — pasillo acabado',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-03-barandilla-patio.webp`,
      alt: 'Barandilla y patio rematados tras la rehabilitación exterior en Montmar',
      caption: 'Después — barandilla de patio',
      phase: 'despues',
    },
  ],
  relatedServices: [
    { name: 'Rehabilitación de casas', href: '/rehabilitacion-casas' },
    { name: 'Albañilería', href: '/albanileria' },
  ],
  faqs: [
    {
      question: '¿Qué incluyó esta rehabilitación de fachada?',
      answer:
        'Saneado de capas sueltas en el patio, alisado con malla, imprimación, pintura rugosa, piedra en el zócalo y remates de barandilla.',
    },
    {
      question: '¿Por qué piedra en el zócalo y no solo pintura?',
      answer:
        'El borde inferior recibe roce, riego y humedad de paso. La piedra aguanta ese uso mejor que una pintura rugosa sola.',
    },
    {
      question: '¿Cuánto cuesta rehabilitar una fachada de patio como esta?',
      answer:
        'Pesan los metros del patio, el estado del soporte y si el zócalo lleva piedra. Con fotos de cerca del borde te proponemos presupuesto cerrado.',
    },
    {
      question: '¿Rehabilitáis patios y fachadas bajas en Castelldefels?',
      answer:
        'Sí. Montmar es un patio con zócalo, distinto de una fachada alta con andamio. Con fotos del patio te orientamos.',
    },
  ],
  faqTitleLines: ['Preguntas sobre', 'esta rehabilitación de fachada'],
  closingCta: {
    title: '¿Pintura suelta en el patio?',
    description:
      'Envía el zócalo de cerca y el patio entero. Te decimos si conviene saneado local, malla o piedra en el remate inferior.',
    buttonText: 'Pedir presupuesto de fachada',
    buttonHref: '/contacto',
    features: ['Diagnóstico por fotos', 'Sin andamio de más', 'Presupuesto cerrado'],
  },
  cardSummary:
    'Rehabilitación de fachada de patio en Montmar: saneado, pintura rugosa y zócalo de piedra.',
};
