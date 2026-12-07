import type { GeoPageContent } from './types';

/**
 * Unique geo-service copy — Cerdanyola del Vallès (G5 Wave 3 pack ×4).
 * Local angles: comunicación simplificada (entity), núcleo vs casa (districts),
 * punto limpio (entity + escombro cues); oficinas → campus / Parc de l’Alba.
 * Buyer pass 2026-12-06: no bare S-587 / deixalleria in body — Spanish gloss only.
 * Oficinas in pack (not alone); proof ≠ gate.
 */
export const GEO_PAGE_CONTENT_CERDANYOLA: GeoPageContent[] = [
  {
    citySlug: 'cerdanyola-del-valles',
    serviceSlug: 'reformas-banos',
    metaTitle: 'Reformas de baños en Cerdanyola del Vallès | Reformix',
    metaDescription:
      'Reforma de baños en Cerdanyola: fontanería, impermeabilizado y alicatado medidos en visita. Días sin baño y partidas claras desde el inicio.',
    intro: [
      'En Cerdanyola el mismo baño no se plantea igual en un bloque del núcleo que en una casa o adosado: cambia la descarga, el ruido y cómo sale la runa.',
      'Presupuestamos agua, sellado, cerámica y sanitarios sobre la estancia visitada. Si mueves inodoro o ducha, el alcance anota rozas y si sigue bastando la comunicación simplificada.',
    ],
    workAreasIntro:
      'Cerramos evacuación, impermeabilizado y piezas finales según el tipo de vivienda que hayamos medido.',
    workAreas: [
      {
        heading: 'Agua y pendientes',
        body: 'Revisamos bajante y evacuación en el baño real. Cambiar de sitio inodoro o ducha no se presupuesta como reponer una pieza.',
      },
      {
        heading: 'Sellado de zona húmeda',
        body: 'Impermeabilizamos, respetamos el secado y revestimos con el formato acordado. Encuentros de ducha donde más agua llega.',
      },
      {
        heading: 'Sanitarios y mampara',
        body: 'Piezas, grifería, mueble y mampara con medidas de obra. El alcance dice qué entra para no alargar la fase ruidosa.',
      },
    ],
    sectionsIntro:
      'El precio del baño en Cerdanyola se mueve por tipología de vivienda, por mover o no el agua, por la cerámica y por la retirada.',
    sections: [
      {
        heading: 'Núcleo o casa',
        body: 'En bloque pesan vecinos y portal; en casa, la descarga por parcela. El trabajo dentro del baño es similar, la logística no.',
      },
      {
        heading: 'Bañera por ducha',
        body: 'Retiramos la bañera, ajustamos el desagüe y reparamos solo el alicatado tocado. Más corto que un baño completo.',
      },
      {
        heading: 'Agua en otro sitio',
        body: 'Rozas y pendiente nuevas: cambian calendario y, a menudo, el régimen respecto a reponer en el mismo sitio.',
      },
      {
        heading: 'Cerámica y runa',
        body: 'Formato exigente alarga colocación; la runa sale el mismo día. Ambos bloques quedan separados en el desglose.',
      },
    ],
    districts: {
      title: 'Baños que pedimos ver en Cerdanyola',
      intro:
        'Primero miramos cómo se entra a la vivienda; después, qué tocas en la estancia. Tres casos:',
      items: [
        {
          name: 'Bloque del núcleo',
          note: 'Bajante compartido y franjas de ruido: el reglamento de finca entra en el calendario antes del primer pico.',
        },
        {
          name: 'Casa o adosado',
          note: 'Descarga por parcela más holgada; sanitarios y escombro se organizan distinto que en un portal estrecho.',
        },
        {
          name: 'Solo plato y mampara',
          note: 'Acotamos derribo, desagüe y alicatado afectado; el resto de la estancia queda fuera si no lo pides.',
        },
      ],
    },
    faq: [
      {
        question: '¿Cuándo basta la comunicación simplificada en un baño?',
        answer:
          'Reponer sanitarios en el mismo perímetro suele ir por comunicación simplificada; mover sanitarios o tabiques puede exigir otro régimen. Lo vemos con tu croquis antes de picar.',
      },
      {
        question: '¿Hacéis solo el cambio de bañera a ducha?',
        answer:
          'Sí. El alcance se limita a bañera, desagüe, alicatado tocado, plato y mampara — sin renovar el baño entero salvo que lo pidas.',
      },
      {
        question: '¿Por qué un baño en casa y otro en bloque no salen igual?',
        answer:
          'Por logística: descarga, vecinos y cómo sale la runa. Dentro de la estancia medimos lo mismo; la entrada y salida de material cambia el plan.',
      },
      {
        question: '¿Cuántos días sin baño hay que prever?',
        answer:
          'Un cambio a ducha acorta el corte frente a un baño completo. En la visita te dejamos la ventana prevista.',
      },
    ],
  },

  {
    citySlug: 'cerdanyola-del-valles',
    serviceSlug: 'reformas-cocinas',
    metaTitle: 'Reformas de cocinas en Cerdanyola del Vallès | Reformix',
    metaDescription:
      'Reforma de cocinas en Cerdanyola: derribo, instalaciones, alicatado y montaje. Desagües y partidas encajan tras visita al piso.',
    intro: [
      'En Cerdanyola renovamos la cocina por partidas: derribo, fontanería y luz, alicatado, encimera y montaje — cada bloque escrito tras ver el hueco real.',
      'Abrir al estar o mover fregadero no es lo mismo que renovar alicatado con desagües fijos: cambia calendario y, a menudo, el régimen municipal. Lo dejamos claro antes de picar.',
    ],
    workAreasIntro:
      'Priorizamos instalaciones detrás del mueble, revestimiento visible y un montaje separado de la compra de la tienda.',
    workAreas: [
      {
        heading: 'Abrir y replantear agua',
        body: 'Retiramos alicatado o tabique con control de polvo y llevamos fontanería y luz a la nueva distribución. Fregadero o placa nuevos de sitio se anotan antes de abrir.',
      },
      {
        heading: 'Revestir y encimera',
        body: 'Alicatado, suelo y encuentros con la encimera. Traes la cerámica de tu tienda o la integramos en el presupuesto.',
      },
      {
        heading: 'Módulos y puntos de luz',
        body: 'Montaje de módulos, encimera y luz bajo mueble en partidas separadas de la obra. Así comparas cada bloque.',
      },
    ],
    sectionsIntro:
      'Renovar acabados, abrir al estar o mover desagües no tienen el mismo coste. Medimos qué bloque pesa en tu cocina.',
    sections: [
      {
        heading: 'Acabados sin mover agua',
        body: 'Alicatado, aparatos y fontanería puntual con desagües en el mismo sitio. Ritmo corto frente a una redistribución.',
      },
      {
        heading: 'Abrir la cocina al estar',
        body: 'Hay que saber si el tabique es de carga. Sin eso, dos ofertas de cocina abierta no se comparan — ni el trámite ni el plazo.',
      },
      {
        heading: 'Nuevo trazado de desagües',
        body: 'Metros de roza, puntos de agua y luz, y si el bajante del bloque admite otro recorrido. En piso antiguo es la primera comprobación.',
      },
      {
        heading: 'Mobiliario ya comprado',
        body: 'Medimos huecos reales y retrasamos el montaje hasta que obra y encimera estén listos. La lista de la tienda no se mezcla con la partida de obra.',
      },
    ],
    districts: {
      title: 'Cocinas que pedimos medir en Cerdanyola',
      intro:
        'El acceso al piso y el tipo de encargo marcan el día de módulos y escombro. Encargos frecuentes:',
      items: [
        {
          name: 'Cocina en trama del núcleo',
          note: 'Portal y bajante compartido condicionan mover fregadero o placa y cómo baja el escombro.',
        },
        {
          name: 'Sin ascensor útil',
          note: 'Módulos y encimera suben a hombro: el día de montaje se dimensiona distinto que con ascensor de obra.',
        },
        {
          name: 'Cocina en casa o adosado',
          note: 'Descarga por parcela más holgada; igual comprobamos carga del tabique si se abre al estar.',
        },
      ],
    },
    faq: [
      {
        question: '¿Qué bloques ves en el presupuesto de cocina?',
        answer:
          'Derribo, instalaciones, alicatado y montaje, cada uno aparte tras la visita. Con mobiliario tuyo, el montaje va con tu lista de módulos.',
      },
      {
        question: '¿Hacéis solo el alicatado?',
        answer:
          'Sí, si la fontanería ya está lista. Acotamos revestimientos y encuentros; el resto de gremios queda fuera salvo que lo pidas.',
      },
      {
        question: '¿Abrir la cocina cambia el trámite en Cerdanyola?',
        answer:
          'Sí: renovar alicatado no es lo mismo que tocar tabique o redistribuir. Revisamos el croquis con el régimen municipal antes de abrir.',
      },
      {
        question: '¿Se puede convivir con la obra de cocina?',
        answer:
          'Con la cocina cerrada a veces sí, por fases y con polvo controlado. Si se abre al estar, valoramos desalojar esa zona unos días.',
      },
    ],
  },

  {
    citySlug: 'cerdanyola-del-valles',
    serviceSlug: 'reformas-integrales-pisos',
    metaTitle: 'Reformas integrales en Cerdanyola del Vallès | Reformix',
    metaDescription:
      'Reforma integral de pisos en Cerdanyola: redistribución, instalaciones y acabados. Logística de núcleo o casa fijada tras visita.',
    intro: [
      'Cerdanyola mezcla piso de núcleo y casa o adosado del Vallès. Una integral no se presupuesta igual en los dos: cambia el acceso, el ruido y cómo sale el escombro.',
      'Encadenamos redistribución, cocina y baños, instalaciones y acabados sobre la planta visitada. Antes de picar queda claro si basta la comunicación simplificada o hace falta otro régimen.',
    ],
    workAreasIntro:
      'La integral cubre nueva planta habitable, redes al uso real y acabados con calidades fijadas desde el croquis.',
    workAreas: [
      {
        heading: 'Nueva planta habitable',
        body: 'Abrimos cocina al estar o reordenamos dormitorios solo tras comprobar carga. El croquis sale del piso o de la casa medidos.',
      },
      {
        heading: 'Agua, luz y bajantes',
        body: 'Renovamos circuitos al uso real. Revisamos evacuación y cuadro antes de cerrar tabiques.',
      },
      {
        heading: 'Cierre con calidades fijadas',
        body: 'Suelos, alicatados, pintura y carpintería con marcas acordadas en el presupuesto.',
      },
    ],
    sectionsIntro:
      'El coste de la integral en Cerdanyola se parte por tipología (núcleo o casa), por cuánto se abre la planta, por instalaciones y por retirada.',
    sections: [
      {
        heading: 'Núcleo frente a casa',
        body: 'Portal compartido frente a descarga por parcela: el calendario de material no es intercambiable aunque el programa de obra sea similar.',
      },
      {
        heading: 'Abrir o solo renovar',
        body: 'Mover tabiques e instalaciones no cuesta lo mismo que acabados en el mismo perímetro. El croquis fija el alcance y el trámite.',
      },
      {
        heading: 'Cocina y baños juntos',
        body: 'Encadenar mal esos gremios alarga semanas. El orden de oficios queda escrito antes del primer derribo.',
      },
      {
        heading: 'Volumen de escombro',
        body: 'Una redistribución amplia suele pedir contenedor o gestor; el punto limpio municipal entra solo en fracciones menores. Lo dimensionamos con el volumen visto.',
      },
    ],
    districts: {
      title: 'Integrales que pedimos medir en Cerdanyola',
      intro:
        'Empezamos por el tipo de vivienda; el resto del plan sigue de ahí. Tres encargos:',
      items: [
        {
          name: 'Piso de trama del núcleo',
          note: 'Vecinos, bajante y portal marcan franjas de ruido y cómo sale la runa del edificio.',
        },
        {
          name: 'Casa o adosado del Vallès',
          note: 'Acceso de parcela y descarga al solar: el ritmo de material no es el de un bloque.',
        },
        {
          name: 'Zona de día solamente',
          note: 'Cocina, estar y baño social; dormitorios fuera salvo que lo pidas. Alcance parcial frente a integral completa.',
        },
      ],
    },
    faq: [
      {
        question: '¿Qué trámite aplica a una integral en Cerdanyola?',
        answer:
          'La comunicación simplificada no cubre cambiar la distribución ni tocar estructura o fachada. Revisamos el régimen con tu planta antes de empezar.',
      },
      {
        question: '¿Presupuestáis igual un piso y una casa?',
        answer:
          'No. El programa puede parecerse; la logística no. Tras la visita ves partidas de obra y de acceso por separado.',
      },
      {
        question: '¿Se puede hacer solo la zona de día?',
        answer:
          'Sí. Acotamos cocina, estar y baño social; el resto queda fuera salvo que lo amplíes.',
      },
      {
        question: '¿Hace falta dejar la vivienda vacía?',
        answer:
          'Con redistribución amplia suele sí. Si el encargo es por zonas, valoramos vivir en la parte no tocada con polvo y cortes acotados.',
      },
    ],
  },

  {
    citySlug: 'cerdanyola-del-valles',
    serviceSlug: 'reformas-oficinas',
    metaTitle: 'Reforma de oficinas en Cerdanyola del Vallès | Reformix',
    metaDescription:
      'Reforma de oficinas en Cerdanyola: planta de trabajo, cableado y acabados con partidas escritas. Fases si el equipo sigue en el local.',
    intro: [
      'Adecuamos despachos y plantas de oficina en Cerdanyola sin tratarlos como una reforma de vivienda: puestos, datos, techos y suelos según el uso real del equipo.',
      'En trama del núcleo pesan vecinos y carga en calle; cerca del eje campus / Parc de l’Alba, el acceso rodado cambia la descarga. Si el equipo sigue dentro, el calendario de fases se cierra antes de demoler.',
    ],
    workAreasIntro:
      'Fijamos planta de trabajo, red eléctrica/datos y cierre de techos o suelos al brief medido en el local.',
    workAreas: [
      {
        heading: 'Reparto de la planta',
        body: 'Abrimos zona diáfana o cerramos salas de reunión y despachos tras ver carga. El croquis sale del local medido, no de un layout de catálogo.',
      },
      {
        heading: 'Puestos, luz y datos',
        body: 'Cuadro, tomas por mesa y canalización de red se dimensionan al número de equipos. No reutilizamos el esquema de un piso doméstico.',
      },
      {
        heading: 'Techo, suelo y pintura',
        body: 'Falso techo registrable, pavimento de uso intenso y acabados lavables se eligen antes del pedido para no mover partidas a mitad de obra.',
      },
    ],
    sectionsIntro:
      'Los m², la redistribución y si la actividad puede parar mueven el coste. Tras la visita dejamos partidas escritas.',
    sections: [
      {
        heading: 'Planta vacía vs en uso',
        body: 'Sin mobiliario el derribo y el cableado avanzan distinto que con puestos ocupados. El alcance dice qué fase cabe con el equipo dentro.',
      },
      {
        heading: 'Suite en finca mixta',
        body: 'Menos m², pero portal compartido y vecinos condicionan ruido y descarga. El horario de obra se acuerda con la finca, no solo con el inquilino.',
      },
      {
        heading: 'Obra por franjas',
        body: 'Zonas independientes, acceso aparte y cortes de ruido escritos. Cada franja suma logística y queda en el presupuesto.',
      },
      {
        heading: 'Cortes de cuadro o clima',
        body: 'Apagar cuadro, datos o clima no es lo mismo que pintar una sala vacía. Esos cortes se anuncian en el plan con quien lleva el local.',
      },
    ],
    districts: {
      title: 'Oficinas que pedimos visitar distinto',
      intro:
        'La finca y el acceso pesan tanto como los m². Situaciones que pedimos medir:',
      items: [
        {
          name: 'Planta en trama del núcleo',
          note: 'Carga en calle densa y vecinos: el calendario lo marca la finca más que la superficie sola.',
        },
        {
          name: 'Local con acceso rodado',
          note: 'Descarga más holgada en el eje campus / Parc de l’Alba u otros; igual comprobamos tabiques de carga antes de derribar.',
        },
        {
          name: 'Una sola sala o despacho',
          note: 'Acotamos el perímetro, protegemos el resto y cerramos listo para usar sin tocar lo no pedido.',
        },
      ],
    },
    faq: [
      {
        question: '¿Qué partidas debería ver para comparar dos presupuestos de oficina?',
        answer:
          'Metros útiles, si se redistribuye, electricidad y datos, techos/suelos y si la obra va por fases con el equipo dentro. Tras la visita recibes esos bloques por escrito.',
      },
      {
        question: '¿Reformáis solo un despacho dentro de una planta mayor?',
        answer:
          'Sí: delimitamos esa sala, protegemos pasillos y puestos vecinos, y dejamos el resto de la planta fuera del alcance salvo que lo pidas.',
      },
      {
        question: '¿Cómo organizáis la obra si el negocio no puede cerrar?',
        answer:
          'Acordamos franjas, un acceso de obra aparte y qué zonas deben seguir operativas. El calendario de ruido y carga se cierra con quien lleva el local antes de demoler.',
      },
      {
        question: '¿Qué trámite municipal suele aplicar a una adecuación de oficina?',
        answer:
          'Pintura, suelo o techo en el mismo perímetro a menudo caben en comunicación simplificada. Cambiar tabiques de salas, cuadro o cableado de datos puede pedir otro régimen: lo fijamos con el plano del local antes de demoler.',
      },
    ],
  },
];
