import type { GeoPageContent } from './types';

/**
 * Unique geo-service copy — Badalona (G5 Wave 2 pack ×4).
 * Local angles live in entities (assabentat, housing trama/ladera, Pomar, IKEA Montigalà)
 * — body must not restate them.
 * Editorial raise 2026-12-06: cut Terrassa-rename, body↔entity spam, scenario districts.
 * Voice pass 2026-12-06: cut prompt-leak / telegraphic stamps; Barcelonès nord voice.
 * Diverge pass 2026-12-06: integrales/baños spine = denseness / portal / vecinos (≠ Vallès scale).
 */
export const GEO_PAGE_CONTENT_BADALONA: GeoPageContent[] = [
  {
    citySlug: 'badalona',
    serviceSlug: 'reformas-integrales-pisos',
    metaTitle: 'Reformas integrales de pisos en Badalona | Reformix',
    metaDescription:
      'Reforma integral de pisos en Badalona: redistribución, instalaciones y acabados. Secuencia de gremios y habitabilidad fijadas tras visita.',
    intro: [
      'En Badalona una integral suele pasar por fincas densas del Barcelonès nord: portal estrecho, vecinos cerca y material que sube planta a planta. El presupuesto nace de esa logística tanto como de las paredes que se mueven.',
      'Antes de picar cerramos franjas de ruido, cómo sale la runa y si hace falta desalojar. Sin eso, dos ofertas “integrales” no se pueden comparar.',
    ],
    workAreasIntro:
      'La obra combina redistribución interior, instalaciones al uso real y acabados cerrados — con el acceso al piso ya medido.',
    workAreas: [
      {
        heading: 'Redistribución interior',
        body: 'Abrimos o cerramos estancias solo tras comprobar carga. El croquis sale del piso medido, no de un layout tipo.',
      },
      {
        heading: 'Luz, agua y bajantes',
        body: 'Renovamos circuitos al uso diario. Cuadro y evacuación se revisan antes de cerrar tabiques.',
      },
      {
        heading: 'Acabados acordados',
        body: 'Suelos, alicatados, pintura y carpintería con marcas fijadas en el presupuesto.',
      },
    ],
    sectionsIntro:
      'En Badalona el coste de una integral se mueve sobre todo por el acceso, por convivir o no con vecinos, por el vaciado y por cuánto se abre la planta.',
    sections: [
      {
        heading: 'Portal y subida',
        body: 'Sin ascensor útil o con hueco estrecho, cada jornada de carga y escombro pesa. Eso entra en el plan junto a los oficios.',
      },
      {
        heading: 'Ruido en la finca',
        body: 'El reglamento de comunidad marca cuándo se puede picar. Calendarizamos derribos en franjas que admita la finca.',
      },
      {
        heading: 'Vaciar o por fases',
        body: 'Con redistribución amplia suele compensar desalojar. Si solo tocamos zona de día, valoramos vivir en el resto con polvo acotado.',
      },
      {
        heading: 'Abrir la planta',
        body: 'Mover tabiques e instalaciones no cuesta lo mismo que renovar acabados. El croquis visitado fija qué régimen y qué semanas caben.',
      },
    ],
    districts: {
      title: 'Integrales que pedimos ver en Badalona',
      intro:
        'La trama del municipio cambia el plan casi tanto como los m². Tres encargos distintos:',
      items: [
        {
          name: 'Piso en trama densa del Besòs',
          note: 'Carga en calle y vecinos: el calendario lo marca la finca más que la superficie sola.',
        },
        {
          name: 'Vivienda en pendiente o ladera',
          note: 'La furgoneta no siempre llega a la puerta; subida de material y escombro se organizan distinto que en trama plana.',
        },
        {
          name: 'Integral solo de zona de día',
          note: 'Cocina, estar y baño social: el resto queda fuera salvo que lo pidas; protegemos dormitorios no tocados.',
        },
      ],
    },
    faq: [
      {
        question: '¿Compensa vaciar si el portal es estrecho?',
        answer:
          'A menudo sí: sin muebles ni convivencia, derribos y subidas se concentran en menos jornadas. Si no puedes desalojar, el alcance dice qué fases caben con el piso habitado.',
      },
      {
        question: '¿Qué pesa más en el presupuesto: los m² o la logística?',
        answer:
          'En trama densa de Badalona ambos. Una planta sencilla con subida larga puede salir más cara en tiempo que una redistribución con descarga corta. Lo separamos tras ver el portal.',
      },
      {
        question: '¿Podéis abrir cualquier tabique?',
        answer:
          'No. Distinguimos tabiques de muros de carga en visita. No abrimos huecos que comprometan el edificio.',
      },
      {
        question: '¿Qué papeles pide una integral en Badalona?',
        answer:
          'Redistribuir suele salir del régimen de obras menores de acabados. Lo identificamos con tu planta en la visita y lo dejamos en el alcance.',
      },
    ],
  },

  {
    citySlug: 'badalona',
    serviceSlug: 'reformas-cocinas',
    metaTitle: 'Reformas de cocinas en Badalona | Presupuesto | Reformix',
    metaDescription:
      'Reforma de cocinas en Badalona: derribo, instalaciones, alicatado y montaje. Desagües y mobiliario ya comprado encajan tras visita.',
    intro: [
      'En Badalona la cocina se presupuesta en tres capas: fontanería y luz ocultas, cara vista y montaje del mueble. Si ya compraste el mobiliario —por ejemplo en Montigalà—, lo montamos sin vendértelo nosotros.',
      'Cambiar solo acabados, abrir al estar o mover el fregadero no cuestan lo mismo. Medimos huecos y desagües en visita y dejamos cada partida separada.',
    ],
    workAreasIntro:
      'Separamos obra oculta, acabados visibles y montaje — sin mezclar la factura de la tienda con la reforma.',
    workAreas: [
      {
        heading: 'Agua y luz ocultas',
        body: 'Fontanería y electricidad a la distribución acordada, con derribo controlado. Fregadero o placa de sitio nuevo quedan medidos antes de picar.',
      },
      {
        heading: 'Cara vista visible',
        body: 'Alicatado, suelo y encuentros con la encimera. La cerámica puede ser tuya o entrar en el presupuesto.',
      },
      {
        heading: 'Montaje del mueble',
        body: 'Módulos, encimera y luz bajo mueble en partida propia, para comparar el montaje aparte del precio de la compra.',
      },
    ],
    sectionsIntro:
      'El presupuesto de cocina en Badalona se mueve si mantienes la instalación, si abres al estar o si el mueble ya está en casa.',
    sections: [
      {
        heading: 'Solo acabado nuevo',
        body: 'Revestimientos y aparatos con desagües donde están. Semanas distintas a las de una cocina que cambia de planta.',
      },
      {
        heading: 'Apertura al salón',
        body: 'Revisamos si el tabique es de carga y qué papeles pide el Ayuntamiento. Sin eso, dos ofertas “abiertas” no se comparan.',
      },
      {
        heading: 'Agua en otro sitio',
        body: 'Rozas, pendientes y si el bajante aguanta otro recorrido. En finca antigua suele ser lo primero que condiciona el plano.',
      },
      {
        heading: 'Mueble ya en casa',
        body: 'Encajamos huecos reales y montamos cuando obra y encimera están listos — sin meter la factura de la tienda en la obra.',
      },
    ],
    districts: {
      title: 'Cocinas que pedimos ver en Badalona',
      intro:
        'El desglose sale de tu cocina. Encargos frecuentes en el municipio.',
      items: [
        {
          name: 'Galería estrecha de piso',
          note: 'Poco frente útil: cada centímetro de mueble y cada punto de agua pesan más que en una cocina abierta.',
        },
        {
          name: 'Tras compra en Montigalà',
          note: 'Click & Collect o entrega a piso: obra y montaje van en partidas distintas respecto a tu lista de la tienda.',
        },
        {
          name: 'Subida larga sin ascensor',
          note: 'Sin ascensor útil, módulos y encimera marcan el día de montaje distinto a un bloque con hueco de obra.',
        },
      ],
    },
    faq: [
      {
        question: '¿Cómo partís el presupuesto de una cocina?',
        answer:
          'Obra oculta, revestimientos y montaje, cada uno tras la visita. Si el mueble es tuyo, el montaje va con tu inventario.',
      },
      {
        question: '¿Puedo pedir solo el alicatado?',
        answer:
          'Sí, con la fontanería ya lista. Limitamos revestimientos y encuentros; el resto queda fuera salvo que lo amplíes.',
      },
      {
        question: '¿Abrir al salón cambia los papeles?',
        answer:
          'Sí. Renovar alicatado no equivale a tocar tabique o redistribuir. Te decimos el régimen que encaja con tu croquis.',
      },
      {
        question: '¿Hay que dejar la casa vacía?',
        answer:
          'Si la cocina sigue cerrada, a veces se puede vivir por fases. Si se abre al estar, suele compensar desalojar esa zona unos días.',
      },
    ],
  },

  {
    citySlug: 'badalona',
    serviceSlug: 'reformas-banos',
    metaTitle: 'Reformas de baños en Badalona | Presupuesto | Reformix',
    metaDescription:
      'Reforma de baños en Badalona: agua, sellado e alicatado con partidas tras visita. Ventana sin baño acordada desde el inicio.',
    intro: [
      'Reformar un baño en Badalona es tanto fontanería y sellado como no dejar el rellano lleno de escombro. En trama densa el reglamento de finca marca cuándo se pica.',
      'Si es el único aseo, acordamos la ventana sin uso antes de abrir. El presupuesto sale de la estancia visitada, no de un metro de alicatado.',
    ],
    workAreasIntro:
      'En el baño cerramos agua, impermeabilizado y piezas finales con el acceso al piso ya claro.',
    workAreas: [
      {
        heading: 'Evacuación real',
        body: 'Bajante y pendientes sobre el baño medido. Si mueves inodoro o ducha, las rozas se anotan antes de demoler.',
      },
      {
        heading: 'Zona húmeda sellada',
        body: 'Impermeabilizado, tiempo de secado y revestimiento del formato elegido. Ducha y encuentros donde más agua llega.',
      },
      {
        heading: 'Cierre con sanitarios',
        body: 'Grifería, mueble y mampara con cotas de obra. Nada de alargar ruido con extras no pedidos.',
      },
    ],
    sectionsIntro:
      'El coste del baño en Badalona pesa por el alcance, por mover o no el agua, por la retirada en finca densa y por los días sin aseo.',
    sections: [
      {
        heading: 'Bañera por ducha',
        body: 'Derribo acotado, desagüe ajustado y alicatado tocado. Más corto que renovar toda la estancia.',
      },
      {
        heading: 'Agua en otro sitio',
        body: 'Rozas y pendiente nuevas: no se compara con reponer una grifería. Cambia calendario y, a menudo, el trámite.',
      },
      {
        heading: 'Escombro del portal',
        body: 'La runa sale el mismo día; no se acumula en el rellano. En trama densa eso pesa igual que los m² de cerámica.',
      },
      {
        heading: 'Días sin el aseo',
        body: 'Si no hay segundo baño, el plan gira alrededor de esa ventana — y de si hace falta un provisional.',
      },
    ],
    districts: {
      title: 'Baños que pedimos ver en Badalona',
      intro:
        'Portal, vecinos y acceso cambian el plan. Tres situaciones habituales:',
      items: [
        {
          name: 'Baño en trama del Besòs',
          note: 'Franjas de picado y bajante compartido condicionan rozas; el reglamento de finca entra en el calendario.',
        },
        {
          name: 'Planta alta sin ascensor útil',
          note: 'Sanitarios y sacos suben a hombro: el día de montaje se alarga frente a un bloque con hueco de obra.',
        },
        {
          name: 'Solo plato y mampara',
          note: 'Perímetro cerrado a bañera, desagüe y alicatado afectado — sin abrir el resto del baño.',
        },
      ],
    },
    faq: [
      {
        question: '¿Puedo encargar solo el cambio a ducha?',
        answer:
          'Sí. Limitamos bañera, desagüe, alicatado afectado, plato y mampara. El resto de la estancia queda fuera.',
      },
      {
        question: '¿Reponer sanitarios es lo mismo que moverlos?',
        answer:
          'No. Mismo perímetro suele ser un alcance menor; cambiar de sitio inodoro o ducha pide rozas y otro calendario. Lo vemos con tu croquis.',
      },
      {
        question: '¿Cuántos días estaré sin baño?',
        answer:
          'Un paso a ducha suele acortar el corte frente a un baño completo. Te dejamos la ventana prevista antes de picar.',
      },
      {
        question: '¿Qué pasa con el escombro del alicatado?',
        answer:
          'Sale el mismo día; no se deja en el rellano. En finca densa de Badalona esa retirada va en el alcance junto a la fontanería.',
      },
    ],
  },

  {
    citySlug: 'badalona',
    serviceSlug: 'reformas-oficinas',
    metaTitle: 'Reforma de oficinas en Badalona | Presupuesto | Reformix',
    metaDescription:
      'Reforma de oficinas en Badalona: planta de trabajo, cableado y acabados con partidas escritas. Fases si el equipo sigue en el local.',
    intro: [
      'En Badalona reformamos despachos y plantas de trabajo: redistribuir puestos, renovar cableado o cerrar acabados, sin tratar el encargo como una reforma de vivienda.',
      'En el corredor del Besòs muchos locales comparten finca con vecinos. Carga en calle, franjas de ruido y si el equipo sigue dentro pesan tanto como los m²; lo fijamos antes de picar.',
    ],
    workAreasIntro:
      'En la oficina fijamos planta de puestos, red eléctrica/datos y cierre de techos o suelos al uso real.',
    workAreas: [
      {
        heading: 'Reparto de la planta',
        body: 'Abrimos zona diáfana o cerramos salas tras ver carga. El croquis sale del local medido, no de un layout tipo.',
      },
      {
        heading: 'Puestos, luz y datos',
        body: 'Cuadro, tomas por mesa y canalización de red según el número de equipos — no el esquema de un piso doméstico.',
      },
      {
        heading: 'Techo, suelo y pintura',
        body: 'Falso techo registrable, pavimento de uso intenso y acabados lavables se eligen antes del pedido.',
      },
    ],
    sectionsIntro:
      'El coste de una oficina en Badalona se mueve por m², por cuánto se redistribuye y por si la actividad puede parar.',
    sections: [
      {
        heading: 'Planta vacía vs en uso',
        body: 'Sin mobiliario el derribo y el cableado avanzan distinto que con puestos ocupados. El alcance dice qué fase cabe con el equipo dentro.',
      },
      {
        heading: 'Suite en finca mixta',
        body: 'Menos m², pero portal compartido y vecinos condicionan ruido y descarga. El horario se acuerda con la finca, no solo con el inquilino.',
      },
      {
        heading: 'Obra por franjas de ruido',
        body: 'Zonas independientes, acceso aparte y cortes escritos. Cada franja suma logística y queda en el presupuesto.',
      },
      {
        heading: 'Red de cableado y datos',
        body: 'Metros de canalización, puntos por puesto y si el cuadro aguanta la carga nueva. Se presupuesta aparte del acabado superficial.',
      },
    ],
    districts: {
      title: 'Oficinas que pedimos visitar distinto',
      intro:
        'Cubrimos Badalona. Encargos de planta distintos; el desglose sale del espacio medido.',
      items: [
        {
          name: 'Planta en trama del Besòs',
          note: 'Carga en calle densa y vecinos: el calendario lo marca la finca más que la superficie sola.',
        },
        {
          name: 'Bajo con acceso rodado',
          note: 'Descarga más holgada; igual revisamos tabiques de carga antes de derribar.',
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
        question: '¿Qué papeles pide normalmente una oficina en Badalona?',
        answer:
          'Depende de si solo se renuevan acabados o si se mueven tabiques e instalaciones. Lo aclaramos con la documentación del edificio en la visita; el régimen queda en el alcance.',
      },
    ],
  },
];
