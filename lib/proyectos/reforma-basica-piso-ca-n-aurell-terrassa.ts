import type { Project } from './types';

const IMG = '/images/proyectos/reforma-basica-piso-ca-n-aurell-terrassa';

export const project: Project = {
  slug: 'reforma-basica-piso-ca-n-aurell-terrassa',
  title: 'Reforma básica de piso — Ca n\'Aurell, Terrassa',
  metaTitle: 'Reforma básica de piso en Terrassa | Reformix',
  metaDescription:
    'Reforma básica integral de un piso en Ca n\'Aurell, Terrassa: electricidad, fontanería, pintura, cocina, baño, puertas y ventanas. Pide presupuesto.',
  h1: 'Reforma básica de piso en Ca n\'Aurell, Terrassa',
  subtitle:
    'Un piso recuperado de arriba abajo: instalaciones, pintura, suelos, baño, cocina, puertas y ventanas, con un alcance básico y bien cerrado.',
  heroImage: `${IMG}/despues-01-habitacion.webp`,
  heroImageAlt:
    'Habitación reformada con pintura y suelo nuevos en un piso de Ca n\'Aurell, Terrassa',
  heroPrimaryCta: {
    text: 'Pedir presupuesto de reforma',
    href: '/contacto',
  },
  heroSecondaryCta: {
    text: 'WhatsApp',
    href: 'https://wa.me/34642029572',
  },
  municipioSlug: 'terrassa',
  barrio: 'Ca n\'Aurell',
  serviceSlugs: [
    'reformas-integrales-pisos',
    'reformas-banos',
    'reformas-cocinas',
    'pintura-interior',
    'electricidad',
    'fontaneria',
    'carpinteria',
    'ventanas',
    'reformas-terrazas-balcones',
  ],
  keywords: [
    'reforma básica piso Terrassa',
    'reforma integral económica Terrassa',
    'reforma piso Ca n\'Aurell',
    'reforma baño y cocina Terrassa',
    'electricidad y fontanería piso Terrassa',
    'cambio de puertas y ventanas Terrassa',
    'pintura interior piso Terrassa',
    'presupuesto reforma piso Terrassa',
  ],
  ficha: {
    tipo: 'Piso',
    zona: 'Terrassa (Ca n\'Aurell)',
    trabajos:
      'Limpieza y demolición, electricidad, fontanería, pintura, suelos, puertas, ventanas, baño, cocina y galería',
    sistema: 'Limpieza + instalaciones + pintura + suelos + carpintería + baño y cocina',
    remates:
      'Rodapiés, puertas interiores y de entrada, sustitución parcial de ventanas y boiler eléctrico en la galería',
  },
  headings: {
    reto: 'De un piso deteriorado a una vivienda habitable',
    solucion: 'Una reforma básica con todos los oficios coordinados',
    proceso: 'Cómo recuperamos el piso de Ca n\'Aurell',
    resultado: 'Un piso renovado, ordenado y listo para vivir',
    takeaways: 'Qué conviene decidir antes de una reforma básica de piso',
  },
  reto:
    'Este piso de Ca n\'Aurell, en Terrassa, llegó a la obra tras un periodo de okupación y con un claro deterioro en baño, cocina, instalaciones y acabados. No se trataba de una reforma de lujo, sino de recuperar una vivienda habitable con un presupuesto contenido, resolviendo primero la base: limpieza, demolición puntual y revisión de electricidad y fontanería.',
  solucion:
    'Asumimos la reforma básica integral con una sola cuadrilla: limpieza y demolición, electricidad, fontanería del baño, pintura, actualización de suelos, rodapiés, puertas interiores y de entrada, sustitución parcial de ventanas, baño, cocina y galería. Coordinar los oficios evita esperas y repeticiones.',
  proceso: [
    {
      title: 'Limpieza, demolición y electricidad',
      text: 'Despejamos el piso, retiramos lo irrecuperable y abrimos rozas para renovar la instalación eléctrica. Con la base resuelta, el resto de oficios trabaja sobre paredes definitivas.',
    },
    {
      title: 'Fontanería y baño',
      text: 'Renovamos la fontanería del baño con tubería de cobre y lo reformamos con azulejos nuevos, ducha e inodoro, priorizando soluciones sencillas y duraderas.',
    },
    {
      title: 'Pintura, suelos y carpintería',
      text: 'Pintamos el piso, actualizamos los suelos y colocamos rodapiés, puertas interiores y puerta de entrada. También sustituimos parcialmente las ventanas.',
    },
    {
      title: 'Cocina y galería',
      text: 'Montamos la cocina con alicatado, muebles, encimera, vitrocerámica, horno y campana. En la galería actualizamos el suelo, instalamos un boiler eléctrico y rematamos la carpintería.',
    },
  ],
  resultado:
    'El piso de Ca n\'Aurell pasó de un estado deteriorado a una vivienda renovada: habitaciones y pasillo pintados, baño y cocina nuevos, puertas y ventanas actualizadas y una galería funcional con boiler eléctrico. Es una reforma básica, sin sobrecostes de diseño, pensada para que la vivienda quede lista y fácil de mantener.',
  trustPoints: [
    'Presupuesto cerrado',
    'Alcance por escrito',
    'Garantía sobre lo ejecutado',
  ],
  midCta: {
    title: '¿Tienes un piso que necesita una reforma básica?',
    description:
      'Dinos qué estancias hay que recuperar y en qué estado están; con fotos de cada una te orientamos y acotamos el alcance.',
    buttonText: 'Pedir presupuesto de reforma',
    buttonHref: '/contacto',
    features: [],
  },
  takeaways: [
    'En un piso muy deteriorado, empieza por limpieza, electricidad y fontanería: son la base y lo más caro de corregir después.',
    'Define desde el principio qué se sustituye y qué se mantiene, como ventanas o suelos, para que el presupuesto no cambie sobre la marcha.',
    'Haz una lista por estancias de lo que quieres recuperar y de lo que puede esperar: así el alcance se compara con claridad entre presupuestos.',
  ],
  galleryIntro:
    'Del baño deteriorado a la vivienda renovada: reforma básica integral de un piso en Ca n\'Aurell, Terrassa.',
  gallery: [
    {
      src: `${IMG}/antes-01-bano-deteriorado.webp`,
      alt: 'Baño deteriorado antes de la reforma de un piso en Ca n\'Aurell Terrassa',
      caption: 'Antes — baño deteriorado',
      phase: 'antes',
    },
    {
      src: `${IMG}/proceso-01-rozas-electricidad.webp`,
      alt: 'Rozas para la instalación eléctrica durante la reforma de un piso en Terrassa',
      caption: 'Proceso — rozas y electricidad',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-02-fontaneria-cobre-bano.webp`,
      alt: 'Fontanería de cobre en el baño durante la reforma de un piso en Ca n\'Aurell Terrassa',
      caption: 'Proceso — fontanería de cobre en el baño',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-03-pintura-habitacion.webp`,
      alt: 'Pintura de una habitación durante la reforma de un piso en Terrassa',
      caption: 'Proceso — pintura de habitación',
      phase: 'proceso',
    },
    {
      src: `${IMG}/proceso-04-montaje-cocina.webp`,
      alt: 'Montaje de cocina durante la reforma de un piso en Ca n\'Aurell Terrassa',
      caption: 'Proceso — montaje de cocina',
      phase: 'proceso',
    },
    {
      src: `${IMG}/despues-01-habitacion.webp`,
      alt: 'Habitación reformada con pintura y suelo nuevos en un piso de Ca n\'Aurell Terrassa',
      caption: 'Después — habitación',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-02-cocina.webp`,
      alt: 'Cocina reformada con muebles, encimera y electrodomésticos en un piso de Terrassa',
      caption: 'Después — cocina',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-03-bano.webp`,
      alt: 'Baño reformado con azulejos nuevos y ducha en un piso de Ca n\'Aurell Terrassa',
      caption: 'Después — baño',
      phase: 'despues',
    },
    {
      src: `${IMG}/despues-04-galeria-boiler.webp`,
      alt: 'Galería reformada con boiler eléctrico y carpintería en un piso de Terrassa',
      caption: 'Después — galería con boiler',
      phase: 'despues',
    },  ],
  relatedServices: [
    { name: 'Reformas integrales de pisos', href: '/reformas-integrales-pisos' },
    { name: 'Reformas de baños', href: '/reformas-banos' },
    { name: 'Reformas de cocinas', href: '/reformas-cocinas' },
    { name: 'Pintura interior', href: '/pintura-interior' },
    { name: 'Electricidad', href: '/electricidad' },
    { name: 'Fontanería', href: '/fontaneria' },
    { name: 'Carpintería', href: '/carpinteria' },
    { name: 'Ventanas', href: '/ventanas' },
    { name: 'Reformas de terrazas y balcones', href: '/reformas-terrazas-balcones' },
  ],
  faqs: [
    {
      question: '¿Qué incluyó esta reforma básica de piso en Terrassa?',
      answer:
        'Limpieza y demolición, electricidad, fontanería del baño, pintura, actualización de suelos, rodapiés, puertas interiores y de entrada, sustitución parcial de ventanas, baño, cocina y galería.',
    },
    {
      question: '¿Qué significa reforma básica?',
      answer:
        'Recuperar la vivienda con materiales sencillos y un alcance acotado, sin rediseñar distribuciones ni añadir acabados de gama alta. Lo que se hace, se hace bien y por escrito.',
    },
    {
      question: '¿Cuánto cuesta una reforma básica de piso como esta?',
      answer:
        'Cambia mucho según cuántas estancias entren, si hay que renovar toda la electricidad y la fontanería y cuántas puertas y ventanas se sustituyen. Tras visitar el piso te damos el alcance por escrito con su precio.',
    },
    {
      question: '¿Puede subir el presupuesto si el piso esconde sorpresas?',
      answer:
        'En un piso deteriorado puede pasar, por eso revisamos instalaciones y paredes en la visita. Si durante la obra apareciera algo nuevo, lo enseñamos y acordamos el extra antes de seguir.',
    },
    {
      question: '¿Hacéis reformas de pisos en Ca n\'Aurell y en el resto de Terrassa?',
      answer:
        'Sí. Este caso es en Ca n\'Aurell y trabajamos en el resto de Terrassa. Con fotos de cada estancia y la planta aproximada ya podemos orientarte.',
    },
    {
      question: '¿Se pueden reformar solo el baño y la cocina?',
      answer:
        'Sí. El alcance se acuerda en la visita y puede limitarse a las estancias o los oficios que necesites, dejando por escrito qué entra y qué no.',
    },
  ],
  faqTitleLines: ['Preguntas sobre', 'esta reforma de piso en Terrassa'],
  closingCta: {
    title: '¿Quieres recuperar tu piso con un presupuesto claro?',
    description:
      'Mándanos fotos de cada estancia y cuéntanos qué hay que recuperar; te proponemos un alcance por escrito, sin compromiso.',
    buttonText: 'Pedir presupuesto de reforma',
    buttonHref: '/contacto',
    features: ['Visita al piso', 'Alcance por escrito', 'Sin compromiso'],
  },
  cardSummary:
    'Reforma básica integral de un piso en Ca n\'Aurell, Terrassa: instalaciones, pintura, baño, cocina, puertas y ventanas.',
};
