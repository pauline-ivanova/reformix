import type { GeoPageContent } from './types';

/**
 * Unique geo-service copy — Sant Cugat del Vallès (G5 Wave 3 pack ×2).
 * L3 angles live in entities (Assessor, housing núcleo/urbanización, Can Calopa)
 * — body must not restate them.
 * Editorial raise 2026-12-06: cut tipología/Assessor/Can Calopa spam; diverge from Terrassa clone.
 * Voice pass 2026-12-06: cut telegraphic process stamps.
 * Diverge pass 2026-12-06: spine = habitado/fases + núcleo↔urbanización (≠ TER scale / BAD denseness / CER S-587 lead).
 */
export const GEO_PAGE_CONTENT_SANT_CUGAT: GeoPageContent[] = [
  {
    citySlug: 'sant-cugat-del-valles',
    serviceSlug: 'reformas-integrales-pisos',
    metaTitle: 'Reformas integrales en Sant Cugat del Vallès | Reformix',
    metaDescription:
      'Reforma integral de pisos en Sant Cugat: redistribución, instalaciones y acabados. Orden de gremios y habitabilidad fijados tras visita.',
    intro: [
      'En Sant Cugat del Vallès muchas integrales se hacen con la familia aún en casa o en viviendas de urbanización con acceso propio. El plan parte de cómo vas a vivir la obra, no solo de los m².',
      'Redistribución, cocina y baños, instalaciones y acabados se cierran sobre la planta medida. Antes de derribar queda escrito qué estancias se tocan y en qué orden.',
    ],
    workAreasIntro:
      'Encadenamos planta nueva, instalaciones al uso real y acabados acordados — con fases habitables si hace falta.',
    workAreas: [
      {
        heading: 'Planta redistribuida',
        body: 'Unimos cocina y estar o reordenamos dormitorios solo tras comprobar carga. El croquis sale de la vivienda medida.',
      },
      {
        heading: 'Instalaciones al uso real',
        body: 'Electricidad y fontanería al consumo diario. Revisamos bajantes y cuadro antes de cerrar tabiques.',
      },
      {
        heading: 'Acabados acordados',
        body: 'Suelos, alicatados, pintura y carpintería con lo fijado en el presupuesto.',
      },
    ],
    sectionsIntro:
      'El coste de una integral en Sant Cugat se mueve por si convives con la obra, por núcleo o urbanización, por cuánto se abre la planta y por los acabados.',
    sections: [
      {
        heading: 'Obra por fases',
        body: 'Acotamos estancias, protegemos el resto y cerramos franjas de ruido y corte de agua. No es el mismo plan que un piso vacío.',
      },
      {
        heading: 'Núcleo o urbanización',
        body: 'Portal y vecinos frente a acceso de parcela: la logística de material cambia aunque el programa de reforma se parezca.',
      },
      {
        heading: 'Abrir la planta',
        body: 'Mover tabiques e instalaciones alarga semanas frente a renovar acabados. El croquis fija el alcance real.',
      },
      {
        heading: 'Nivel de acabados',
        body: 'Marcas y formatos ya elegidos evitan reabrir partidas. Lo cerramos en el presupuesto antes de fabricar o pedir material.',
      },
    ],
    districts: {
      title: 'Integrales que pedimos medir en Sant Cugat',
      intro:
        'Cómo se vive la obra y cómo se entra a la vivienda marcan el plan. Tres encargos:',
      items: [
        {
          name: 'Familia en casa durante la obra',
          note: 'Fases por estancias, protecciones y cortes anunciados; el calendario parte de esa convivencia.',
        },
        {
          name: 'Casa o adosado en urbanización',
          note: 'Descarga por parcela más holgada; igual medimos carga si se abre la planta.',
        },
        {
          name: 'Piso vacío en el núcleo',
          note: 'Sin convivir, derribos y oficios se concentran; pesan portal y franjas de la finca.',
        },
      ],
    },
    faq: [
      {
        question: '¿Se puede vivir en casa durante una integral?',
        answer:
          'A veces sí, por fases y con perímetros acotados. Con redistribución amplia suele compensar desalojar; te decimos qué cabe en tu planta tras la visita.',
      },
      {
        question: '¿Una casa en urbanización se planifica como un piso del núcleo?',
        answer:
          'No en logística. El programa puede parecerse; acceso, vecinos y descarga no. El desglose separa obra y movimiento de material.',
      },
      {
        question: '¿Podéis dejar dormitorios fuera del alcance?',
        answer:
          'Sí. Reformamos zona de día o las estancias que pidas; el resto queda protegido y fuera del presupuesto salvo que lo amplíes.',
      },
      {
        question: '¿Qué papeles pide una integral en Sant Cugat?',
        answer:
          'Cambiar la distribución no es lo mismo que renovar acabados. Identificamos el régimen con tu planta en la visita y lo dejamos en el alcance.',
      },
    ],
  },

  {
    citySlug: 'sant-cugat-del-valles',
    serviceSlug: 'reformas-banos',
    metaTitle: 'Reformas de baños en Sant Cugat del Vallès | Reformix',
    metaDescription:
      'Reforma de baños en Sant Cugat del Vallès: fontanería, impermeabilizado y alicatado. Días sin baño y alcance claros tras visita.',
    intro: [
      'En Sant Cugat el baño se resuelve con la finca o la urbanización en mente: franjas de picado, escombro fuera el mismo día y ventana sin aseo si es el único.',
      'Fontanería, sellado, alicatado y sanitarios se presupuestan sobre la estancia visitada. Qué entra — y qué no — queda escrito antes de abrir.',
    ],
    workAreasIntro:
      'Fijamos agua, sellado húmedo y montaje medido; el ritmo lo marca también la comunidad o el acceso de parcela.',
    workAreas: [
      {
        heading: 'Replanteo de agua',
        body: 'Comprobamos bajante y pendientes en el baño real. Si inodoro o ducha cambian de sitio, las rozas quedan anotadas antes de demoler.',
      },
      {
        heading: 'Zona húmeda sellada',
        body: 'Impermeabilizamos, respetamos el secado y revestimos con el formato acordado. Encuentros de ducha donde más agua llega.',
      },
      {
        heading: 'Montaje medido en obra',
        body: 'Sanitarios, grifería, mueble y mampara con cotas reales. El alcance evita alargar la fase ruidosa.',
      },
    ],
    sectionsIntro:
      'El precio del baño en Sant Cugat cambia con el alcance, con convivir o no con vecinos, con mover el agua y con el acceso de material.',
    sections: [
      {
        heading: 'Cambio a ducha',
        body: 'Retiramos la bañera, ajustamos el desagüe y reparamos el alicatado tocado. Más corto que un baño entero.',
      },
      {
        heading: 'Horario de finca',
        body: 'En el núcleo el reglamento marca franjas de picado. Lo acordamos antes de romper alicatado, no a mitad de obra.',
      },
      {
        heading: 'Agua reubicada',
        body: 'Rozas y pendiente nuevas: cambian alcance, calendario y a menudo el trámite frente a reponer en el mismo sitio.',
      },
      {
        heading: 'Parcela o portal',
        body: 'En urbanización la descarga suele ser más holgada; en piso del núcleo pesan escaleras y rellano. Ambos entran en el plan.',
      },
    ],
    districts: {
      title: 'Baños que pedimos ver en Sant Cugat',
      intro:
        'Convivencia y acceso pesan tanto como el alicatado. Tres situaciones:',
      items: [
        {
          name: 'Único baño con familia en casa',
          note: 'La ventana sin uso y, si hace falta, un provisional condicionan el calendario más que los m².',
        },
        {
          name: 'Baño en urbanización',
          note: 'Descarga por parcela; igual medimos rozas si se mueven sanitarios.',
        },
        {
          name: 'Encargo puntual de ducha',
          note: 'Limitamos plato, mampara y alicatado afectado; el resto de la estancia queda fuera.',
        },
      ],
    },
    faq: [
      {
        question: '¿Cómo evitáis molestar a la comunidad?',
        answer:
          'Picado en franjas laborables que admita la finca, escombro fuera del rellano el mismo día y aviso previo si el portal es compartido.',
      },
      {
        question: '¿Puedo encargar solo el cambio a ducha?',
        answer:
          'Sí. Acotamos plato, mampara y el alicatado afectado; el resto queda fuera salvo que lo pidas.',
      },
      {
        question: '¿Un baño en urbanización se organiza igual que en el núcleo?',
        answer:
          'Dentro de la estancia sí medimos lo mismo; la descarga y el ruido de vecinos no. El plan refleja ese acceso.',
      },
      {
        question: '¿Qué trámite suele aplicar?',
        answer:
          'Reponer en el mismo perímetro no es lo mismo que mover sanitarios o tocar tabiques. Lo identificamos con tu croquis en la visita.',
      },
    ],
  },
];

