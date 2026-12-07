import type { GeoPageContent } from './types';

/**
 * Unique geo-service copy — Barberà del Vallès (G5 Wave 1).
 * Local angles: comunicación previa con docs técnicas (entity), trama plurifamiliar, deixalleria.
 * Roles: playbook-geo + geo-editorial-standard. Editorial raise 2026-11-29.
 */
export const GEO_PAGE_CONTENT_BARBERA: GeoPageContent[] = [
  {
    citySlug: 'barbera-del-valles',
    serviceSlug: 'reformas-banos',
    metaTitle: 'Reformas de baños en Barberà del Vallès | Reformix',
    metaDescription:
      'Reforma de baños en Barberà del Vallès: fontanería, impermeabilizado y alicatado con partidas tras visita. Ruido de finca y escombro planificados.',
    intro: [
      'Reformamos baños en Barberà del Vallès: derribo controlado, fontanería, impermeabilizado, alicatado, sanitarios y mampara. Precio cerrado sobre el baño visitado.',
      'En pisos plurifamiliares el portal y el reglamento de la comunidad marcan cuándo se puede picar. Sacamos el escombro sin acumularlo en el rellano y contrastamos el trámite municipal antes de romper alicatado.',
    ],
    workAreasIntro:
      'En baños de Barberà priorizamos el replanteo de agua, el sellado húmedo y un cierre limpio compatible con la finca.',
    workAreas: [
      {
        heading: 'Replanteo de agua',
        body: 'Tuberías, bajante y pendientes se revisan in situ. Si el nuevo trazado pide papeles técnicos, lo dejamos en el alcance antes de demoler.',
      },
      {
        heading: 'Zona húmeda sellada',
        body: 'Impermeabilizamos, respetamos el secado y alicatamos con el formato elegido. Las juntas críticas se cuidan en ducha y encuentros.',
      },
      {
        heading: 'Montaje sin holguras',
        body: 'Sanitarios, grifería, mueble y mampara con medidas de obra. Protegemos portal y rellano mientras dura la fase de escombro.',
      },
    ],
    sectionsIntro:
      'En Barberà el vecindario y el agua pesan tanto como la cerámica en el precio. Vemos el baño y separamos qué mueve el total en tu finca.',
    sections: [
      {
        heading: 'Solo ducha nueva',
        body: 'Retiramos la bañera, ajustamos el desagüe y montamos plato y mampara reparando solo el alicatado tocado. Más corto que un baño entero.',
      },
      {
        heading: 'Cambio de sanitarios',
        body: 'Hay rozas y pendiente nuevas; no se compara con una reposición en el mismo sitio. El trámite puede pedir más documentación.',
      },
      {
        heading: 'Cerámica y solado',
        body: 'Formato, juntas y m² a revestir. Una pieza grande o un dibujo piden más tiempo de colocación y de corte.',
      },
      {
        heading: 'Finca y vecinos',
        body: 'Acotamos el picado a franjas que admita la comunidad y sacamos el escombro el mismo día, sin dejarlo en el rellano.',
      },
    ],
    districts: {
      title: 'Baños que pedimos ver en Barberà',
      intro:
        'Trabajamos en el municipio. Tres encargos frecuentes en trama consolidada; el presupuesto sale de tu estancia.',
      items: [
        {
          name: 'Baño en finca plurifamiliar',
          note: 'Portal compartido, ascensor o escaleras y vecinos condicionan el picado; el reglamento de la comunidad entra en el calendario de obra.',
        },
        {
          name: 'Cambio de trazado de agua',
          note: 'Mover inodoro o ducha implica rozas nuevas y suele pedir más documentación municipal que reponer acabados.',
        },
        {
          name: 'Encargo puntual de ducha',
          note: 'Si solo se sustituye la bañera, acotamos plato, mampara y alicatado afectado; el resto queda fuera.',
        },
      ],
    },
    faq: [
      {
        question: '¿Qué incluye el desglose de un baño en Barberà?',
        answer:
          'Agua, sellado, cerámica y sanitarios medidos en visita. Ves cada bloque por separado para comparar ofertas.',
      },
      {
        question: '¿Hay que dejar el piso vacío para reformar el baño?',
        answer:
          'No siempre: acotamos la estancia y protegemos el resto. Con un único baño habrá días sin uso; la ventana se acuerda en la visita.',
      },
      {
        question: '¿Cuándo hace falta comunicación previa en un baño?',
        answer:
          'Acabados en el mismo perímetro suelen ser de menor entidad; mover sanitarios o tabiques puede exigir comunicación previa con documentación técnica. Lo contrastamos antes de picar.',
      },
      {
        question: '¿Cómo evitáis molestar a la comunidad?',
        answer:
          'Picado en franjas laborables que admita la finca, escombro fuera del rellano el mismo día y aviso previo si hay portal compartido.',
      },
    ],
  },

  {
    citySlug: 'barbera-del-valles',
    serviceSlug: 'locales-comerciales-retail',
    metaTitle: 'Locales comerciales en Barberà del Vallès | Reformix',
    metaDescription:
      'Reforma de tiendas en Barberà del Vallès: venta, escaparate e instalaciones con partidas tras visita. Papeles municipales y vecinos contrastados.',
    intro: [
      'Preparamos tiendas y bajos en Barberà del Vallès para abrir o renovar: zona de público, imagen a calle e instalaciones del comercio. El alcance lo marca tu brief.',
      'En trama plurifamiliar calendarizamos ruido y carga con vecinos de arriba, y contrastamos la documentación municipal antes de demoler.',
    ],
    workAreasIntro:
      'En locales de Barberà dejamos claro el recorrido de venta, la fachada y las instalaciones que aguanta un negocio abierto al público.',
    workAreas: [
      {
        heading: 'Venta y trastienda',
        body: 'Medimos el bajo y encajamos mostrador, circulación y almacén. Nada se presupuesta sobre un layout genérico de tienda.',
      },
      {
        heading: 'Imagen a la calle',
        body: 'Escaparate, rótulo e iluminación se cierran tras ver la fachada real. Si la comunidad debe aprobar, lo hacemos antes de fabricar.',
      },
      {
        heading: 'Cuadro y confort',
        body: 'Luz de producto, clima y seguridad se dimensionan al horario. Runa y ocupación de vía van escritas desde el primer presupuesto.',
      },
    ],
    sectionsIntro:
      'Abrir con un rótulo nuevo no tiene el mismo coste que cambiar de actividad con vecinos arriba. Medimos el bajo y separamos venta, fachada y papeles.',
    sections: [
      {
        heading: 'Obra interior',
        body: 'Tabiques, suelos, luz y acabados de venta. Sin tocar la calle el alcance es más corto que con escaparate nuevo.',
      },
      {
        heading: 'Escaparate completo',
        body: 'Carpintería, rótulo y luz exterior. El pedido espera a saber qué admite el edificio y la finca.',
      },
      {
        heading: 'Papeles del uso',
        body: 'Aforo, accesibilidad y documentación municipal. Lo fijamos en el alcance para no rehacer obra ya ejecutada.',
      },
      {
        heading: 'Vecinos y escombros',
        body: 'Franjas de derribo, portal compartido y salida de residuos. En trama densa pesan igual que los m² de tienda.',
      },
    ],
    districts: {
      title: 'Locales que pedimos medir en Barberà',
      intro:
        'Cubrimos Barberà del Vallès. Tres casos habituales; el desglose sale del bajo que visitamos.',
      items: [
        {
          name: 'Bajo con vivienda encima',
          note: 'Derribo y carga se acotan a franjas que admita la comunidad; la zona de venta se protege mientras dura la obra.',
        },
        {
          name: 'Nuevo uso comercial',
          note: 'Aforo y papeles pueden pedir más que un cambio de acabados. Queda fijado en el alcance antes de demoler.',
        },
        {
          name: 'Solo mostrador o rótulo',
          note: 'Encargo corto: limitamos caja o fachada y entregamos listo para usar sin abrir el almacén si no está pedido.',
        },
      ],
    },
    faq: [
      {
        question: '¿Qué bloques veré en el presupuesto del local?',
        answer:
          'Venta (m² y acabados), fachada si aplica, instalaciones y logística de obra. Tras medir el bajo te dejamos el desglose.',
      },
      {
        question: '¿Aceptáis un encargo solo de escaparate?',
        answer:
          'Sí. Acotamos fachada o zona de caja, protegemos el resto del local y entregamos acabado listo para abrir.',
      },
      {
        question: '¿Qué papeles pide Barberà para adecuar un local?',
        answer:
          'Muchas adecuaciones van por comunicación previa con documentación técnica. Contrastamos la ficha municipal antes de demoler.',
      },
      {
        question: '¿Entra la extracción de humos en una tienda?',
        answer:
          'No. Es propia de hostelería. En comercio presupuestamos venta, fachada e instalaciones; obrador o barra se separan en la visita.',
      },
    ],
  },
];
