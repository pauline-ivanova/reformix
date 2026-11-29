import type { Project } from './types';

const IMG = '/images/proyectos/reforma-bano-economica-vallcarca-barcelona';

export const project: Project = {
  slug: 'reforma-bano-economica-vallcarca-barcelona',
  title: 'Reforma económica de baño — Vallcarca, Barcelona',
  metaTitle: 'Reforma económica de baño en Vallcarca | Reformix',
  metaDescription:
    'Reforma económica de un baño compacto en Vallcarca: fontanería, techo de Pladur, alicatado, ducha con mampara y puerta incluida. Pide presupuesto.',
  h1: 'Reforma económica de baño en Vallcarca',
  subtitle:
    'Baño compacto reformado de cero: tuberías de cobre, techo de Pladur con spots, alicatado beige y ducha con mampara en tres semanas.',
  heroImage: `${IMG}/despues-01-bano-completo.webp`,
  heroImageAlt:
    'Baño compacto reformado en Vallcarca con alicatado beige, ducha con mampara, lavabo de pedestal y techo de Pladur en Barcelona',
  heroPrimaryCta: {
    text: 'Pedir presupuesto de reforma de baño',
    href: '/contacto',
  },
  heroSecondaryCta: {
    text: 'WhatsApp',
    href: 'https://wa.me/34642029572',
  },
  municipioSlug: 'barcelona',
  barrio: 'Vallcarca',
  serviceSlugs: ['reformas-banos', 'alicatado', 'fontaneria', 'pladur', 'carpinteria'],
  keywords: [
    'reforma baño económica Barcelona',
    'reforma baño Vallcarca',
    'reforma baño pequeño Barcelona',
    'reforma básica de baño Barcelona',
    'alicatado baño Barcelona',
    'techo Pladur baño Barcelona',
    'baño con plato de ducha y mampara Barcelona',
    'presupuesto reforma baño Vallcarca',
  ],
  ficha: {
    tipo: 'Baño compacto',
    zona: 'Barcelona (Vallcarca)',
    trabajos:
      'Demolición, fontanería, techo de Pladur, alicatado, suelo, ducha con mampara, sanitarios y electricidad',
    sistema: 'Demolición + enfoscado + cobre + Pladur + alicatado + sanitarios',
    remates: 'Franja decorativa en ducha, mampara, espejo con luz y puerta gris',
    plazo: '3 semanas',
  },
  headings: {
    reto: 'Una reforma de baño económica sigue necesitando buena base',
    solucion: 'Obra completa y sencilla, de la demolición a la puerta',
    proceso: 'Cómo reformamos este baño compacto en Vallcarca',
    resultado: 'Baño renovado, claro y sobrio',
    takeaways: 'Qué conviene decidir antes de una reforma básica de baño',
  },
  reto:
    'Este baño de Vallcarca —Barcelona— pedía una reforma sencilla, sin gastar en acabados que no iban a notarse. Las tuberías estaban a la vista tras picar y las paredes no estaban listas para recibir azulejo. Había que renovar instalaciones, techo, revestimientos, ducha y sanitarios dentro de un presupuesto contenido, sin dejar atajos que acabaran en una filtración.',
  solucion:
    'Asumimos toda la obra de principio a fin: demolición, enfoscado, fontanería en cobre, techo de Pladur, alicatado, suelo, ducha con mampara, sanitarios, espejo con luz, electricidad y puerta gris. Ahorrar aquí significó elegir materiales sencillos y bien colocados, no recortar la preparación.',
  proceso: [
    {
      title: 'Demolición y revisión de tuberías',
      text: 'Retiramos los azulejos viejos y dejamos a la vista las tuberías. Con la pared abierta decidimos qué se reaprovechaba y qué se renovaba antes de cerrar nada.',
    },
    {
      title: 'Enfoscado y fontanería en cobre',
      text: 'Regularizamos las paredes con enfoscado y montamos la nueva instalación de cobre. Dejamos el plato de ducha asentado sobre una base nivelada para que el desagüe y el alicatado partieran de cotas correctas.',
    },
    {
      title: 'Techo de Pladur verde y spots',
      text: 'Cerramos el techo con Pladur verde, habitual en ambientes húmedos, y dejamos preparados los spots empotrados y el paso de la electricidad.',
    },
    {
      title: 'Alicatado, suelo y ducha',
      text: 'Alicatamos en beige, con una franja decorativa en la zona de ducha como único detalle de diseño, y colocamos el suelo. Después instalamos la mampara, el inodoro, el lavabo con pedestal, el espejo con luz y la puerta gris.',
    },
  ],
  resultado:
    'El baño de Vallcarca quedó renovado de arriba abajo: alicatado beige con una franja decorativa en la ducha, techo con spots, plato con mampara y lavabo de pedestal. La puerta gris va incluida en el alcance. Es un acabado sobrio y con la instalación nueva detrás de las paredes.',
  trustPoints: [
    'Presupuesto cerrado',
    'Alcance por escrito',
    'Garantía sobre lo ejecutado',
  ],
  midCta: {
    title: '¿Quieres reformar un baño sin complicarte?',
    description:
      'Cuéntanos qué baño quieres renovar y qué debe entrar —puerta, mampara, espejo—; con fotos y medidas te orientamos y fijamos el alcance.',
    buttonText: 'Pedir presupuesto de reforma de baño',
    buttonHref: '/contacto',
    features: [],
  },
  takeaways: [
    'En una reforma económica, ahorra en el acabado y no en la base: la instalación nueva y el enfoscado son lo que no se ve y lo más caro de rehacer.',
    'Decide pronto qué entra en el alcance —puerta, mampara, espejo con luz, electricidad—, porque lo que no está escrito suele aparecer después como extra.',
    'Antes de pedir precio, mide el baño y fotografía las paredes y el desagüe: con eso se acota bastante el rango sin esperar a la visita.',
  ],
  galleryIntro:
    'De las tuberías a la vista al baño terminado: reforma económica de un baño compacto en Vallcarca.',
  gallery: [
    {
      src: `${IMG}/antes-01-demolicion-tuberias.webp`,
      alt: 'Baño en Vallcarca Barcelona tras la demolición de azulejos con tuberías a la vista',
      caption: 'Antes — demolición y tuberías a la vista',
      phase: 'antes',
    },
    {
      src: `${IMG}/proceso-01-plato-ducha-enfoscado.webp`,
      alt: 'Plato de ducha colocado sobre paredes enfoscadas durante la reforma de un baño en Barcelona',
      caption: 'Proceso — plato de ducha y enfoscado',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-02-techo-pladur-spots.webp`,
      alt: 'Techo de Pladur verde con spots empotrados en reforma de baño en Vallcarca Barcelona',
      caption: 'Proceso — techo de Pladur verde y spots',
      phase: 'proceso',
    },
    {
      src: `${IMG}/despues-01-bano-completo.webp`,
      alt: 'Baño compacto reformado en Vallcarca con alicatado beige, ducha con mampara y lavabo de pedestal en Barcelona',
      caption: 'Después — baño completo',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-02-ducha-mampara.webp`,
      alt: 'Ducha con mampara y franja decorativa en alicatado beige de un baño en Vallcarca Barcelona',
      caption: 'Después — ducha con mampara',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-03-lavabo-espejo.webp`,
      alt: 'Lavabo con pedestal, espejo y luz en baño reformado en Vallcarca Barcelona',
      caption: 'Después — lavabo y espejo',
      phase: 'despues',
    },
  ],
  relatedServices: [
    { name: 'Reformas de baños', href: '/reformas-banos' },
    { name: 'Alicatado', href: '/alicatado' },
    { name: 'Fontanería', href: '/fontaneria' },
    { name: 'Pladur', href: '/pladur' },
    { name: 'Carpintería', href: '/carpinteria' },
  ],
  faqs: [
    {
      question: '¿Qué incluyó esta reforma de baño en Vallcarca?',
      answer:
        'Demolición de azulejos, enfoscado, fontanería en cobre, techo de Pladur con spots, alicatado, suelo, plato de ducha con mampara, inodoro, lavabo con pedestal, espejo con luz, electricidad y puerta gris.',
    },
    {
      question: '¿Cuánto tardó la reforma de este baño?',
      answer:
        'Tres semanas desde la demolición hasta la entrega. Un baño de otras dimensiones o con otro estado de instalaciones puede pedir un plazo distinto.',
    },
    {
      question: '¿Cuánto cuesta una reforma económica de baño como esta?',
      answer:
        'En un baño compacto pesa sobre todo cuánto haya que rehacer tras los azulejos: tuberías, desagüe y estado de las paredes. Con fotos y una visita te damos el precio con el alcance por escrito, no una tarifa por metro.',
    },
    {
      question: '¿Puede subir el precio una vez abierta la pared?',
      answer:
        'Lo pactado no cambia. Solo si al picar apareciera un problema que no se veía, como una tubería en mal estado, te lo enseñamos con foto y lo valoramos por separado antes de tocar nada.',
    },
    {
      question: '¿Hacéis reformas de baño en Vallcarca y el resto de Barcelona?',
      answer:
        'Sí. Este caso es en Vallcarca y trabajamos en toda Barcelona. Unas fotos del baño y las medidas aproximadas bastan para orientarte antes de la visita.',
    },
    {
      question: '¿Se puede mantener el presupuesto bajo sin perder calidad?',
      answer:
        'Sí, si se acota el diseño: materiales sencillos, un solo detalle decorativo y la preparación bien hecha. Es la parte donde no recortamos, porque evita problemas después.',
    },
  ],
  faqTitleLines: ['Preguntas sobre', 'esta reforma de baño en Barcelona'],
  closingCta: {
    title: '¿Quieres renovar tu baño con un presupuesto claro?',
    description:
      'Envíanos fotos del baño y dinos qué quieres cambiar: te proponemos un alcance por escrito, sin compromiso.',
    buttonText: 'Pedir presupuesto de reforma de baño',
    buttonHref: '/contacto',
    features: ['Fotos del baño', 'Alcance por escrito', 'Sin compromiso'],
  },
  cardSummary:
    'Reforma económica de un baño compacto en Vallcarca: fontanería, Pladur, alicatado y ducha con mampara en 3 semanas.',
};
