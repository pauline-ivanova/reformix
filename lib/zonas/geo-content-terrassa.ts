import type { GeoPageContent } from './types';

/**
 * Unique geo-service copy — Terrassa (G5 Wave 2 pack ×4).
 * Local angles live in entities (CMOB, housing Vallès, Can Barba) — body must not restate them.
 * Editorial raise 2026-12-06: cut MIR/SAB clones, body↔entity spam, title-length SOFT.
 * Voice pass 2026-12-06: cut prompt-leak / telegraphic process stamps; diverge from Badalona.
 * Diverge pass 2026-12-06: integrales/baños city spine (Vallès scale ≠ Barcelonès denseness).
 */
export const GEO_PAGE_CONTENT_TERRASSA: GeoPageContent[] = [
  {
    citySlug: 'terrassa',
    serviceSlug: 'reformas-integrales-pisos',
    metaTitle: 'Reformas integrales de pisos en Terrassa | Reformix',
    metaDescription:
      'Reforma integral de pisos en Terrassa: redistribución, instalaciones y acabados. Secuencia de gremios y habitabilidad fijadas tras visita.',
    intro: [
      'En Terrassa muchas integrales son viviendas amplias o casas del Vallès: redistribuir, renovar cocina y baños y cerrar acabados en un solo plan. El presupuesto nace de esa planta, no de un metro teórico.',
      'Lo que más cambia el calendario aquí es el tamaño real del encargo y si el acceso es de bloque o de parcela. Eso lo cerramos antes del primer derribo.',
    ],
    workAreasIntro:
      'En Terrassa la integral suele cubrir nueva distribución, instalaciones al uso diario y acabados con marcas ya acordadas.',
    workAreas: [
      {
        heading: 'Planta redistribuida',
        body: 'Unimos o separamos estancias solo tras revisar carga. El croquis nuevo sale de la vivienda medida.',
      },
      {
        heading: 'Instalaciones al día a día',
        body: 'Luz, agua y bajantes al uso real. Cuadro y evacuación se revisan antes de cerrar tabiques.',
      },
      {
        heading: 'Acabados con marcas fijadas',
        body: 'Suelos, alicatados, pintura y carpintería quedan definidos en el presupuesto para no reabrir partidas a mitad de obra.',
      },
    ],
    sectionsIntro:
      'El coste de una integral en Terrassa pesa sobre todo por la superficie real, por si es bloque o casa, por cocina/baños a la vez y por el volumen de escombro.',
    sections: [
      {
        heading: 'Metros y estancias',
        body: 'Más dormitorios y más baños alargan derribo, instalaciones y acabados. Dos pisos “integrales” del mismo barrio no cuestan igual si uno tiene el doble de estancias.',
      },
      {
        heading: 'Bloque frente a casa',
        body: 'En plurifamiliar pesan portal y vecinos; en unifamiliar o adosado, la descarga por parcela. El plan de obra no es intercambiable.',
      },
      {
        heading: 'Cocina y baños juntos',
        body: 'Encadenar mal esos gremios alarga semanas aunque el resto de la planta sea sencillo. El orden queda escrito en el alcance.',
      },
      {
        heading: 'Volumen de escombro',
        body: 'Una redistribución amplia genera más runa que renovar acabados. Dimensionamos retirada con el volumen visto en visita.',
      },
    ],
    districts: {
      title: 'Integrales distintas en Terrassa',
      intro:
        'El municipio mezcla trama consolidada y vivienda del Vallès. Tres encargos que pedimos medir aparte:',
      items: [
        {
          name: 'Casa o adosado con acceso de parcela',
          note: 'La descarga al solar acorta jornadas de material frente a un portal de bloque; el plan parte de ese acceso.',
        },
        {
          name: 'Piso amplio con varios baños',
          note: 'Más puntos de agua y más acabados: el calendario lo marca el número de estancias húmedas, no solo los m².',
        },
        {
          name: 'Integral con mudanza ya fechada',
          note: 'Sin convivir con la obra, derribos y oficios se encadenan más corto; el plan parte de esa fecha real.',
        },
      ],
    },
    faq: [
      {
        question: '¿Cuánto suele alargar la obra una casa frente a un piso?',
        answer:
          'No es una regla fija: en casa suele ayudar la descarga, pero hay más superficie e instalaciones. Tras ver ambas tipologías en visita, el desglose deja claro qué bloque pesa.',
      },
      {
        question: '¿Podéis reformar solo la zona de día y dejar dormitorios?',
        answer:
          'Sí. Acotamos cocina, estar y baño social; el resto queda fuera salvo que lo amplíes. Así comparas un alcance parcial con una integral completa.',
      },
      {
        question: '¿Hace falta vaciar si la vivienda es grande?',
        answer:
          'Con redistribución amplia suele sí. Si el encargo es por plantas o por alas, a veces se puede vivir en la zona no tocada con polvo y cortes acotados.',
      },
      {
        question: '¿Qué papeles pide una integral en Terrassa?',
        answer:
          'Cambiar la distribución no es lo mismo que renovar acabados. Identificamos el régimen con tu planta en la visita y lo dejamos en el alcance.',
      },
    ],
  },

  {
    citySlug: 'terrassa',
    serviceSlug: 'reformas-cocinas',
    metaTitle: 'Reformas de cocinas en Terrassa | Presupuesto | Reformix',
    metaDescription:
      'Reforma de cocinas en Terrassa: derribo, instalaciones, alicatado y montaje. Desagües y mobiliario ya comprado encajan tras visita.',
    intro: [
      'La cocina en Terrassa la resolvemos en obra oculta (agua y luz), revestimiento a la vista y montaje del mueble. Si el mobiliario ya está comprado, lo montamos sin vendértelo nosotros.',
      'El presupuesto cambia si solo renuevas acabados, si abres al estar o si mueves el fregadero. En la visita medimos huecos y desagües y dejamos cada partida separada.',
    ],
    workAreasIntro:
      'Separamos obra oculta, acabados visibles y montaje para comparar partidas sin mezclar la tienda con la reforma.',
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
        body: 'Módulos, encimera y luz bajo mueble en partida propia. Así el montaje no se confunde con el precio de la tienda.',
      },
    ],
    sectionsIntro:
      'El precio de una cocina en Terrassa depende sobre todo de si se mantiene la instalación, de si se abre al estar y de si el mueble ya está en casa.',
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
        heading: 'Mueble ya comprado',
        body: 'Encajamos huecos reales y montamos cuando obra y encimera están listos. La factura de la tienda queda fuera de la obra.',
      },
    ],
    districts: {
      title: 'Cocinas que pedimos ver en Terrassa',
      intro:
        'Cubrimos el municipio. El desglose sale de tu cocina, no de un modelo único.',
      items: [
        {
          name: 'Galería estrecha de piso',
          note: 'Poco frente útil: cada centímetro de mueble y cada punto de agua pesan más que en una cocina abierta.',
        },
        {
          name: 'Mueble ya pagado en tienda',
          note: 'Obra y montaje en partidas distintas para no mezclar tu compra con nuestra ejecución.',
        },
        {
          name: 'Descarga de material fácil',
          note: 'Encimera y módulos entran con menos fricción; el calendario de montaje se acorta frente a una subida larga.',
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
    citySlug: 'terrassa',
    serviceSlug: 'reformas-banos',
    metaTitle: 'Reformas de baños en Terrassa | Presupuesto | Reformix',
    metaDescription:
      'Reforma de baños en Terrassa: agua, sellado e alicatado con partidas tras visita. Ventana sin baño acordada desde el inicio.',
    intro: [
      'En Terrassa el baño se presupuesta por lo que hay que tocar de verdad: agua, sellado, cerámica y sanitarios. En casas con varios aseos el ritmo es otro que en un piso con un solo baño.',
      'Si vas a quedarte sin el único aseo, lo primero es cuántos días. Esa ventana y el alcance cerrado salen de la estancia visitada.',
    ],
    workAreasIntro:
      'Fijamos evacuación y pendientes, impermeabilizado de zona húmeda y cierre con piezas medidas en obra.',
    workAreas: [
      {
        heading: 'Agua y pendientes',
        body: 'Bajante y evacuación sobre el baño real. Si inodoro o ducha cambian de sitio, las rozas entran en el alcance desde el inicio.',
      },
      {
        heading: 'Sellado de ducha',
        body: 'Impermeabilizado, secado y revestimiento del formato elegido. Los encuentros se cuidan donde más agua llega.',
      },
      {
        heading: 'Sanitarios y mampara',
        body: 'Piezas, grifería, mueble y mampara con cotas de obra. El alcance dice qué entra para no alargar la fase ruidosa.',
      },
    ],
    sectionsIntro:
      'El presupuesto de un baño en Terrassa cambia con el alcance, con la cerámica elegida, con la subida de piezas y con si hay segundo aseo.',
    sections: [
      {
        heading: 'Plato y mampara solos',
        body: 'Retiramos la bañera, ajustamos el desagüe y reparamos el alicatado tocado. Menos días que un baño entero.',
      },
      {
        heading: 'Baño completo nuevo',
        body: 'Agua, sellado, revestimientos y sanitarios de una vez. El calendario se alarga si además se mueven puntos de agua.',
      },
      {
        heading: 'Cerámica exigente',
        body: 'Más corte y colocación: lo cerramos con muestras antes de pedir material para no sorprender el total.',
      },
      {
        heading: 'Subida de piezas',
        body: 'En planta alta sin ascensor útil, sanitarios y sacos marcan el día de montaje distinto a una casa con acceso de parcela.',
      },
    ],
    districts: {
      title: 'Baños que pedimos ver en Terrassa',
      intro:
        'El tipo de vivienda cambia el plan casi tanto como los m² de alicatado. Tres casos:',
      items: [
        {
          name: 'Único baño en piso',
          note: 'La obra se dimensiona alrededor de los días sin uso, no solo del revestimiento.',
        },
        {
          name: 'Segundo aseo en casa',
          note: 'Se puede picar con menos presión; el resto de la vivienda sigue usable mientras dura la obra.',
        },
        {
          name: 'Baño en planta alta sin ascensor',
          note: 'Sanitarios y escombro suben a mano: el día de montaje se alarga frente a un acceso holgado.',
        },
      ],
    },
    faq: [
      {
        question: '¿Qué cambia el precio entre un cambio a ducha y un baño completo?',
        answer:
          'El alcance: desagüe y alicatado afectado frente a agua, sellado, cerámica y sanitarios enteros. Tras ver la estancia, ves ambos bloques separados.',
      },
      {
        question: '¿Hacéis solo el paso de bañera a ducha?',
        answer:
          'Sí. Limitamos derribo de bañera, desagüe, alicatado tocado, plato y mampara. El resto queda fuera salvo que lo pidas.',
      },
      {
        question: '¿Influye que la vivienda sea casa o piso?',
        answer:
          'Sí en logística: en casa suele haber mejor descarga; en piso pesan portal y vecinos. El trabajo dentro del baño se mide igual, la entrada y salida de material no.',
      },
      {
        question: '¿Cuántos días sin baño hay que prever?',
        answer:
          'Un cambio a ducha suele acortar el corte frente a una reforma completa. Te dejamos la ventana prevista antes de picar.',
      },
    ],
  },

  {
    citySlug: 'terrassa',
    serviceSlug: 'pladur',
    metaTitle: 'Pladur y falsos techos en Terrassa | Presupuesto | Reformix',
    metaDescription:
      'Tabiquería, trasdosados y falsos techos de pladur en Terrassa. Factores de precio, polvo fino y alcance acotado tras visita.',
    intro: [
      'En Terrassa montamos pladur como partida propia: una habitación nueva, un forro o un techo, sin arrastrar el resto de la vivienda.',
      'Medimos el soporte, elegimos placa y aislante, y organizamos el polvo fino desde el primer día. Si solo necesitas esa obra, este es el servicio.',
    ],
    workAreasIntro:
      'Usos habituales de placa en Terrassa: dividir, forrar y bajar techo, con juntas listas para pintar.',
    workAreas: [
      {
        heading: 'Dividir estancias',
        body: 'Perfilería y placa para crear o mover habitaciones. Espesor, aislante y hueco de puerta se cierran en la visita.',
      },
      {
        heading: 'Forrar un muro',
        body: 'Trasdosado sobre fachada o medianera según lo que haya detrás. Si el soporte falla, se sanea antes de forrar.',
      },
      {
        heading: 'Bajar el techo',
        body: 'Continuo o registrable midiendo forjado e instalaciones. La altura final queda escrita antes del montaje.',
      },
    ],
    sectionsIntro:
      'El presupuesto de pladur en Terrassa depende del tipo de sistema, de los metros reales y de si el muro o el forjado están sanos.',
    sections: [
      {
        heading: 'Metros de tabique',
        body: 'Lineales, altura, capas y si lleva puerta. Derribo previo, si lo hay, va aparte.',
      },
      {
        heading: 'Metros de techo',
        body: 'm², salto de cota, luces y registros. Todo lo que pase por el plenum se mide antes de cerrar.',
      },
      {
        heading: 'Estado del muro',
        body: 'Humedad, planeidad y tipo de soporte. Una medianera fría no se trata como un tabique interior seco.',
      },
      {
        heading: 'Retirada de placa',
        body: 'Volumen de recortes y cómo sale de la vivienda. Va en el mismo alcance que el montaje.',
      },
    ],
    districts: {
      title: 'Encargos de placa frecuentes en Terrassa',
      intro:
        'Cubrimos el municipio. Situaciones habituales; el resto sigue la misma lógica de visita y alcance escrito.',
      items: [
        {
          name: 'Habitación con piso habitado',
          note: 'Franjas de trabajo, protección del resto del piso y recortes fuera el mismo día.',
        },
        {
          name: 'Forro o techo puntual',
          note: 'Menos invasivo: medimos soporte y cota antes de pedir material.',
        },
        {
          name: 'Placa en zona húmeda',
          note: 'Sistema y sellado distintos a un dormitorio seco; lo cerramos en la estancia real.',
        },
      ],
    },
    faq: [
      {
        question: '¿Qué debe aparecer para comparar dos presupuestos de pladur?',
        answer:
          'Tipo de sistema, metros, altura y estado del soporte. Tras la visita, partidas escritas — no una tarifa fija por m².',
      },
      {
        question: '¿Puedo seguir viviendo en el piso?',
        answer:
          'Sí, si el montaje queda acotado a una estancia. Protegemos el resto y sacamos recortes según el alcance.',
      },
      {
        question: '¿Un tabique de pladur necesita permiso?',
        answer:
          'Forrar o bajar techo no equivale a cerrar o mover estancias. El régimen en Terrassa depende de si cambia la distribución; lo aclaramos en la visita.',
      },
      {
        question: '¿Sirve el mismo pladur en un baño?',
        answer:
          'No siempre: zona húmeda pide placa y sellado adecuados. Lo comprobamos en la estancia real.',
      },
    ],
  },
];
