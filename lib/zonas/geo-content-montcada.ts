import type { GeoPageContent } from './types';

/**
 * Unique geo-service copy — Montcada i Reixac (G5 Wave 1).
 * Local angles: códigos municipales (entity), núcleo/borde (entity/districts), deixalleria.
 * Roles: playbook-geo + geo-editorial-standard.
 * Editorial raise 2026-11-29 · dedupe pass 2026-12-06 (body ≠ entity; leaf-distinct FAQ/districts).
 */
export const GEO_PAGE_CONTENT_MONTCADA: GeoPageContent[] = [
  {
    citySlug: 'montcada-i-reixac',
    serviceSlug: 'reformas-banos',
    metaTitle: 'Reformas de baños en Montcada i Reixac | Presupuesto',
    metaDescription:
      'Reforma de baños en Montcada i Reixac: fontanería, impermeabilizado y alicatado medidos en visita. Acceso al piso y días sin baño claros desde el inicio.',
    intro: [
      'Reformamos baños en Montcada i Reixac: derribo controlado, fontanería, impermeabilizado, alicatado, sanitarios y mampara. El precio se cierra sobre el baño que vemos, no sobre una medida de catálogo.',
      'Concentramos el picado en pocos días laborables y sacamos la runa sin dejarla en el rellano. Tipología del piso y franjas de obra se fijan en la visita, por escrito.',
    ],
    workAreasIntro:
      'En baños de Montcada dejamos claro el agua, la zona húmeda y el cierre con sanitarios antes del primer picado.',
    workAreas: [
      {
        heading: 'Tuberías y pendientes',
        body: 'Comprobamos bajante y evacuación en el baño real. Si el inodoro o la ducha cambian de sitio, las rozas se anotan antes de abrir.',
      },
      {
        heading: 'Impermeabilizado',
        body: 'Sellamos la zona húmeda, respetamos el secado y revestimos con el formato acordado. Los encuentros críticos se cierran donde más agua llega.',
      },
      {
        heading: 'Cierre de la estancia',
        body: 'Sanitarios, grifería, mueble y mampara se miden en obra. El alcance dice qué entra y qué queda fuera para no alargar la fase ruidosa.',
      },
    ],
    sectionsIntro:
      'Dos baños del mismo edificio pueden salir a precios muy distintos: depende del agua, de la cerámica y de cómo se sube el material. Lo medimos en visita.',
    sections: [
      {
        heading: 'Bañera por ducha',
        body: 'Cambiamos la bañera por plato y mampara y reparamos solo el alicatado que toca. Es más corto que un baño completo, pero con el desagüe replanteado.',
      },
      {
        heading: 'Nuevo trazado',
        body: 'Si mueves sanitarios, hay rozas y pendiente nueva. No se presupuesta como un cambio de pieza: el alcance y el calendario cambian.',
      },
      {
        heading: 'Formato cerámico',
        body: 'Pieza grande, dibujo o suelo continuo cambian jornadas. Lo fijamos con muestras o medidas antes de pedir material.',
      },
      {
        heading: 'Subida de sanitarios',
        body: 'Escaleras, ascensor y peso de piezas marcan el día de montaje. Coordinamos la bajada de lo viejo en la misma jornada que la subida de lo nuevo.',
      },
    ],
    districts: {
      title: 'Tres baños que pedimos ver distinto',
      intro:
        'Cubrimos Montcada i Reixac. Estas son situaciones frecuentes; el presupuesto sale de la visita a tu estancia.',
      items: [
        {
          name: 'Baño en piso de núcleo',
          note: 'Portal y bajante compartido condicionan rozas, franjas de picado y cómo sale el material del piso.',
        },
        {
          name: 'Baño en planta alta sin ascensor',
          note: 'Sanitarios y sacos suben a mano: el calendario de montaje se alarga frente a un bloque con ascensor útil.',
        },
        {
          name: 'Solo plato y mampara',
          note: 'Acotamos derribo, desagüe y alicatado afectado; el resto de la estancia queda fuera si no lo pides.',
        },
      ],
    },
    faq: [
      {
        question: '¿Cómo desglosáis el presupuesto de un baño?',
        answer:
          'Tras verlo separamos agua, impermeabilizado, cerámica y sanitarios. Cada partida lleva medida del encargo real.',
      },
      {
        question: '¿Hacéis solo el cambio de bañera a ducha?',
        answer:
          'Sí: retiramos la bañera, ajustamos el desagüe, reparamos el alicatado tocado y montamos plato y mampara.',
      },
      {
        question: '¿Qué trámite municipal aplica a un baño en Montcada?',
        answer:
          'Acabados en el mismo perímetro suelen ser de menor entidad; mover sanitarios puede subir de rango y pedir autoliquidación. Lo identificamos con tu croquis antes de picar.',
      },
      {
        question: '¿Cuántos días sin baño hay que prever?',
        answer:
          'Un cambio a ducha acorta el corte de agua frente a un baño completo. En la visita te dejamos la ventana prevista.',
      },
    ],
  },

  {
    citySlug: 'montcada-i-reixac',
    serviceSlug: 'reformas-cocinas',
    metaTitle: 'Reformas de cocinas en Montcada i Reixac | Reformix',
    metaDescription:
      'Reforma de cocinas en Montcada i Reixac: derribo, instalaciones, alicatado y montaje. Desagües y mobiliario ya comprado encajan tras visita.',
    intro: [
      'Reformamos cocinas en Montcada i Reixac con el alcance cerrado antes de empezar: derribo, fontanería y electricidad, alicatado, encimera y montaje. Si ya compraste el mobiliario, lo integramos sin obligarte a comprar con nosotros.',
      'El calendario depende de cuánto se derriba y de si se abre al salón. En la visita vemos desagües, acceso al piso y el orden de montaje; cada bloque queda por escrito.',
    ],
    workAreasIntro:
      'En cocinas de Montcada ordenamos la obra detrás del mueble, el revestimiento visible y el montaje final.',
    workAreas: [
      {
        heading: 'Derribo y tuberías',
        body: 'Derribo controlado del alicatado o del tabique, y fontanería y electricidad a la nueva distribución. Si cambias fregadero o placa de sitio, lo aclaramos antes de abrir.',
      },
      {
        heading: 'Alicatado y encimera',
        body: 'Alicatado, suelo y encuentros con la encimera. Puedes traer la cerámica de tu tienda o pedirnos que la integremos en el presupuesto.',
      },
      {
        heading: 'Mobiliario y luz',
        body: 'Montaje de módulos, encimera y puntos de luz bajo mueble. Obra y montaje van en partidas separadas para ver cada bloque.',
      },
    ],
    sectionsIntro:
      'Renovar acabados no tiene el mismo precio que abrir al salón o mover desagües. En la visita fijamos qué bloque pesa en tu cocina y lo dejamos por escrito.',
    sections: [
      {
        heading: 'Renovación puntual',
        body: 'Alicatado, aparatos y fontanería puntual cuando los desagües se quedan. Ritmo muy distinto al de abrir una pared.',
      },
      {
        heading: 'Abrir la cocina al estar',
        body: 'Hay que saber si el tabique lleva carga y qué papeles tocan. Sin eso claro, dos ofertas de “cocina abierta” no se pueden comparar.',
      },
      {
        heading: 'Nuevo trazado de desagües',
        body: 'Metros de roza, puntos de agua y luz, y si el bajante admite otro trazado. En piso antiguo es lo primero que se comprueba.',
      },
      {
        heading: 'Mobiliario ya comprado',
        body: 'Si los módulos ya están comprados, medimos huecos y retrasamos el montaje hasta que obra y encimera estén listos — sin mezclar la compra de la tienda con la obra.',
      },
    ],
    districts: {
      title: 'Cocinas que pedimos medir distinto',
      intro:
        'Trabajamos en todo el municipio. Tres encargos frecuentes; el desglose sale de tu cocina real.',
      items: [
        {
          name: 'Cocina en piso compacto',
          note: 'Bajante compartido y portal marcan si se puede mover fregadero o placa sin complicaciones de acceso.',
        },
        {
          name: 'Planta alta sin ascensor',
          note: 'Módulos y encimera suben a hombro: el día de montaje se dimensiona distinto que en un bloque con ascensor.',
        },
        {
          name: 'Mobiliario ya comprado',
          note: 'Separamos obra y montaje en partidas para que el total no se mezcle con la compra de la tienda.',
        },
      ],
    },
    faq: [
      {
        question: '¿Qué partidas separa el presupuesto de una cocina?',
        answer:
          'Derribo, instalaciones, alicatado y montaje, cada uno aparte tras ver la cocina. Con mobiliario comprado, el montaje va con tu lista de módulos.',
      },
      {
        question: '¿Puedo encargar solo el alicatado de la cocina?',
        answer:
          'Sí, si la fontanería ya está lista. Acotamos revestimientos y encuentros; el resto de gremios queda fuera salvo que lo pidas.',
      },
      {
        question: '¿Abrir la cocina al salón cambia el trámite?',
        answer:
          'Sí: no es lo mismo renovar alicatado que tocar un tabique o redistribuir. En la visita contrastamos el caso con el croquis y te decimos qué régimen aplica antes de abrir.',
      },
      {
        question: '¿Puedo vivir en casa durante la obra?',
        answer:
          'Con la cocina cerrada a veces sí, por fases y con el polvo controlado. Si se abre al salón, valoramos desalojar la zona unos días.',
      },
    ],
  },

  {
    citySlug: 'montcada-i-reixac',
    serviceSlug: 'reformas-integrales-pisos',
    metaTitle: 'Reformas integrales de pisos en Montcada i Reixac | Reformix',
    metaDescription:
      'Reforma integral de pisos en Montcada i Reixac: redistribución, instalaciones y acabados. Secuencia de gremios y habitabilidad fijadas tras visita.',
    intro: [
      'Reformamos pisos en Montcada i Reixac por completo: redistribución, cocina y baños, instalaciones y acabados con presupuesto cerrado sobre lo visitado.',
      'Antes del primer derribo dejamos escrito qué se toca, en qué orden entran los gremios y si hace falta vaciar la vivienda. Tipología y acceso se miden in situ.',
    ],
    workAreasIntro:
      'Redistribuimos la planta, renovamos instalaciones y cerramos con acabados en pisos de Montcada, con el alcance fijado antes del derribo.',
    workAreas: [
      {
        heading: 'Redistribución de planta',
        body: 'Unimos cocina y salón o reordenamos dormitorios cuando la estructura lo permite. Comprobamos qué tabiques son de carga antes de dibujar la nueva planta.',
      },
      {
        heading: 'Instalaciones nuevas',
        body: 'Electricidad y fontanería al uso real del piso: circuitos, puntos de luz y tomas donde hacen falta, bajantes revisados antes de cerrar.',
      },
      {
        heading: 'Acabados y carpintería',
        body: 'Suelos, alicatados, pintura y armarios a medida. Calidades y marcas se fijan en el presupuesto para que el total no se mueva a mitad de obra.',
      },
    ],
    sectionsIntro:
      'Abrir toda la planta no tiene el mismo coste que renovar acabados con la misma distribución. Visitamos el piso y separamos lo que mueve calendario y precio en tu caso.',
    sections: [
      {
        heading: 'Habitar o vaciar',
        body: 'Una integral con redistribución suele pedir desalojar. Si solo renovamos acabados por zonas, valoramos vivir por fases con polvo y cortes de agua acotados.',
      },
      {
        heading: 'Orden de gremios',
        body: 'Derribo → instalaciones → cerramientos → acabados. Encadenar mal cocina y baños alarga semanas; el plan sale de la planta visitada.',
      },
      {
        heading: 'Qué se reaprovecha',
        body: 'Carpintería, solados o aparatos en buen estado se pueden mantener. Lo comprobamos en visita para no tirar lo que aún sirve.',
      },
      {
        heading: 'Peso del acceso',
        body: 'Plantas sin ascensor y metros de escombro marcan jornadas de subida y bajada. Eso entra en el calendario junto a los gremios, no como sorpresa.',
      },
    ],
    districts: {
      title: 'Pisos que cambian el calendario de obra',
      intro:
        'Trabajamos en todo Montcada i Reixac. Tres situaciones habituales; el alcance sale de tu planta.',
      items: [
        {
          name: 'Integral con vivienda vacía',
          note: 'Sin convivir con la obra, derribos y oficios se encadenan más corto; el plan parte de fechas de mudanza reales.',
        },
        {
          name: 'Solo zona de día',
          note: 'Cocina, estar y baño social: acotamos el resto del piso y reaprovechamos lo que esté sano tras comprobarlo.',
        },
        {
          name: 'Piso en borde con mejor acceso',
          note: 'Si la furgoneta llega cerca, material y runa se organizan distinto que en un portal estrecho del núcleo.',
        },
      ],
    },
    faq: [
      {
        question: '¿Qué partidas deben aparecer para comparar dos presupuestos de reforma integral?',
        answer:
          'Partimos de metros, derribos, instalaciones y acabados vistos en visita. Te dejamos partidas desglosadas, sin un total opaco.',
      },
      {
        question: '¿Se puede hacer una integral por fases con la vivienda habitada?',
        answer:
          'Acotamos el alcance a las estancias que pides. Si la redistribución afecta a medio piso, valoramos contigo si compensa plantearlo como integral.',
      },
      {
        question: '¿Se puede tirar cualquier pared de un piso?',
        answer:
          'No. Distinguimos tabiques de muros de carga antes de demoler. Revisamos estructura en visita y no abrimos huecos que comprometan el edificio.',
      },
      {
        question: '¿La redistribución cambia el régimen de obras en Montcada?',
        answer:
          'Suele hacerlo: no es lo mismo un acabado superficial que mover tabiques o instalaciones. Contrastamos el código aplicable con tu planta antes de empezar.',
      },
    ],
  },

  {
    citySlug: 'montcada-i-reixac',
    serviceSlug: 'locales-comerciales-retail',
    metaTitle: 'Locales comerciales en Montcada i Reixac | Reformix',
    metaDescription:
      'Reforma de locales y tiendas en Montcada i Reixac: layout de venta, escaparate e instalaciones. Brief comercial y papeles contrastados en visita.',
    intro: [
      'Adaptamos bajos y tiendas en Montcada i Reixac al brief del comercio: recorrido de cliente, mostrador, trastienda e instalaciones. No es una reforma de vivienda con otro nombre.',
      'En la visita fijamos cómo se carga material en el bajo y qué papeles pide el Ayuntamiento según uso y aforo. El alcance sale del local medido.',
    ],
    workAreasIntro:
      'En locales de Montcada ordenamos la venta, cerramos la imagen a calle y dimensionamos luz y clima al horario del negocio.',
    workAreas: [
      {
        heading: 'Layout de venta',
        body: 'Cliente, caja y almacén se dibujan sobre el bajo medido. El plano sale del brief, no de una plantilla de retail.',
      },
      {
        heading: 'Calle y escaparate',
        body: 'Rótulo, carpintería e iluminación se confirman tras ver fachada y vecinos. Fabricamos cuando el acuerdo de comunidad está claro.',
      },
      {
        heading: 'Instalaciones del local',
        body: 'Cuadro, clima, iluminación de producto y alarma se ajustan al aforo. La retirada de obra se dimensiona en el mismo alcance que la venta.',
      },
    ],
    sectionsIntro:
      'Un escaparate nuevo no tiene el mismo presupuesto que un cambio de uso con aforo. Medimos el bajo y separamos interior, fachada y papeles.',
    sections: [
      {
        heading: 'Solo interior',
        body: 'Tabiquería, suelos, luz y acabados de venta. Sin obra de calle el total es otro que con escaparate completo.',
      },
      {
        heading: 'Fachada nueva',
        body: 'Carpintería, rótulo y luz exterior. El pedido espera a revisar qué admite el edificio y la comunidad.',
      },
      {
        heading: 'Cambio de uso',
        body: 'Aforo, accesibilidad y documentación municipal. Reformar antes de tramitar puede obligar a deshacer obra.',
      },
      {
        heading: 'Horario del negocio',
        body: 'Si el local sigue abierto, derribo y montaje van por franjas compatibles con la venta. Cerrar unos días acorta el total.',
      },
    ],
    districts: {
      title: 'Locales que pedimos visitar distinto',
      intro:
        'Cubrimos Montcada i Reixac. Tres casos frecuentes; el desglose sale del bajo que medimos.',
      items: [
        {
          name: 'Bajo con viviendas arriba',
          note: 'Ruido y carga en portal compartido marcan cuándo se puede demoler y cómo se protege la zona de venta.',
        },
        {
          name: 'Local en polígono o borde',
          note: 'Acceso rodado y descarga más holgada: instalaciones y material entran con menos cortes que en trama compacta.',
        },
        {
          name: 'Encargo solo de fachada',
          note: 'Acotamos escaparate o rótulo, protegemos el interior y no abrimos trastienda si no está pedida.',
        },
      ],
    },
    faq: [
      {
        question: '¿Cómo separamos partidas en un local de Montcada?',
        answer:
          'm² de venta, fachada si la hay, instalaciones y logística de carga. Tras la visita recibes el desglose.',
      },
      {
        question: '¿Podéis hacer solo el escaparate o la zona de caja?',
        answer:
          'Sí. Limitamos fachada o mostrador, protegemos el resto y entregamos listo para abrir. El almacén queda fuera si no lo pides.',
      },
      {
        question: '¿Qué trámite municipal aplica a un local?',
        answer:
          'Depende de si cambia el uso, el aforo o solo el interior. Contrastamos la comunicación previa de Montcada antes de demoler; no damos la licencia por hecha.',
      },
      {
        question: '¿Incluís extracción de humos en una tienda?',
        answer:
          'No: es de hostelería. En comercio presupuestamos layout, fachada e instalaciones de venta; si hay obrador o barra, lo separamos en visita.',
      },
    ],
  },
];
