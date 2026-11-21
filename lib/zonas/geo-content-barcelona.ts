import { barcelonaGeoDistricts } from './geo-districts-barcelona';
import type { GeoPageContent } from './types';

/** Unique geo-service copy for Barcelona (phase E2) — pladur editorial roles. */
export const GEO_PAGE_CONTENT_BARCELONA: GeoPageContent[] = [
  {
    citySlug: 'barcelona',
    serviceSlug: 'montaje-muebles-cocinas',
    metaTitle: 'Montaje de muebles y cocinas en Barcelona | Reformix',
    metaDescription:
      'Montaje de muebles y cocinas en Barcelona: presupuesto cerrado, coordinación de entrega y anclajes seguros. Visita y alcance por escrito antes de empezar.',
    intro: [
      'Montamos cocinas y muebles en Barcelona tras tu compra en tienda o online: IKEA, Leroy Merlin, BAUHAUS u otras marcas. Antes de empezar fijamos el alcance (piezas, anclajes, retirada de embalaje) y el precio cerrado.',
      'Ascensor, ZBE y franja de carga suelen mandar más que el destornillador. Coordinamos Click & Collect o domicilio con el día de instalación y dejamos el piso recogido.',
    ],
    workAreasIntro:
      'Montamos módulos, anclamos con seguridad y cerramos con el piso limpio en viviendas de Barcelona, adaptando el trabajo al acceso real de cada finca.',
    workAreas: [
      {
        heading: 'Cocinas y módulos',
        body: 'Montamos cocinas y armarios multimarca según tu compra. Lista de piezas y herrajes queda escrita antes de abrir el primer cartón en el piso.',
      },
      {
        heading: 'Anclajes y nivelación',
        body: 'Comprobamos paredes, desniveles y soportes. Anclamos con seguridad sin improvisar taladros que dañen instalaciones ocultas.',
      },
      {
        heading: 'Embalaje y limpieza',
        body: 'Si está en el alcance, cartón y plástico salen del piso al terminar. El montaje no deja el hall de la finca como almacén temporal.',
      },
    ],
    sectionsIntro:
      'El coste de montar muebles y cocinas depende del volumen de piezas, el acceso al piso, el tipo de anclaje y si hay que retirar embalaje. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Cocina completa',
        body: 'El número de módulos, encimeras, electrodomésticos a integrar y si hay que nivelar paredes irregulares. Una cocina de 12 módulos no se presupuesta como un armario suelto.',
      },
      {
        heading: 'Armarios a medida',
        body: 'Metros lineales, puertas, herrajes y el soporte de anclaje (tabique o muro). Si el tablero no cabe en el ascensor, la subida a mano cambia las jornadas.',
      },
      {
        heading: 'Acceso y logística',
        body: 'El hueco de escalera, la reserva de portal y la franja de carga (ZBE, Click & Collect). Sin logística cerrada, el montaje se alarga aunque los herrajes estén listos.',
      },
      {
        heading: 'Anclaje irregular',
        body: 'Desniveles, yeso débil o instalaciones ocultas. Si en visita el soporte no aguanta el anclaje previsto, lo documentamos antes de taladrar.',
      },
    ],
    districts: barcelonaGeoDistricts('montaje-muebles-cocinas', {
      title: 'Tipologías de montaje que sí cambian el planteamiento',
      intro:
        'Montamos en los diez distritos de Barcelona. Estas cuatro tipologías de finca son las que más cambian el acceso de módulos y el anclaje; en el resto aplicamos la misma visita y el mismo alcance escrito.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué partidas debería ver escritas para comparar dos presupuestos de montaje?',
        answer:
          'Contamos piezas, anclajes, acceso al piso y si retiramos embalaje. Tras ver fotos o el portal te dejamos el desglose escrito: sin tarifa plana por “cocina tipo”.',
      },
      {
        question: '¿Se puede montar con nosotros viviendo en el piso?',
        answer:
          'Medimos el hueco, subimos el material el día acordado, montamos y anclamos solo esa unidad, y limpiamos cartón si está en el alcance. El resto del piso queda fuera del perímetro.',
      },
      {
        question: '¿Montáis cocinas compradas en IKEA o Leroy Merlin?',
        answer:
          'Sí, sistemas multimarca tras tu compra o recogida. En el alcance queda escrito qué se monta, qué anclajes entran y si sacamos el embalaje del piso.',
      },
      {
        question: '¿Hace falta licencia solo para montar muebles?',
        answer:
          'Montaje sin albañilería no suele exigir régimen de obras. Si el encargo suma rozas, pladur o cambio de instalaciones, lo aclaramos en visita antes de empezar.',
      },
    ],
  },
  {
    citySlug: 'barcelona',
    serviceSlug: 'reformas-cocinas',
    metaTitle: 'Reformas de cocinas en Barcelona | Presupuesto | Reformix',
    metaDescription:
      'Reforma de cocinas en Barcelona: alcance por escrito, coordinación con trámite municipal y presupuesto cerrado. Visita y siguiente paso sin compromiso.',
    intro: [
      'Reformamos cocinas en Barcelona con alcance cerrado: demolición puntual, instalaciones, alicatado, mobiliario e iluminación. Si solo hay que montar muebles ya comprados, lo decimos — no mezclamos montaje suelto con obra.',
      'En trama densa el calendario lo marcan la subida de módulos, el ruido de derribo y, si abres la cocina al estar, el régimen municipal. Visita y documentación van antes del primer golpe.',
    ],
    workAreasIntro:
      'Ejecutamos obra húmeda, revestimientos y cierre con mobiliario o iluminación en cocinas de Barcelona, adaptando la secuencia al piso y a la finca.',
    workAreas: [
      {
        heading: 'Demolición e instalaciones',
        body: 'Derribo controlado, fontanería y electricidad según el nuevo layout. En Barcelona el trámite cambia si redistribuyes: lo aclaramos antes de romper.',
      },
      {
        heading: 'Alicatado y revestimientos',
        body: 'Solados y alicatados con pendientes y encuentros bien resueltos. Puedes aportar material de tienda local o pedirnos integrar la partida.',
      },
      {
        heading: 'Mobiliario e iluminación',
        body: 'Montaje de cocina y puntos de luz según alcance. Separaremos obra de ensamblaje para que veas cada bloque en el presupuesto.',
      },
    ],
    sectionsIntro:
      'El coste de reformar una cocina depende de derribos, instalaciones, revestimientos y mobiliario. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Renovación en sitio',
        body: 'Alicatado, fontanería puntual y cambio de aparatos sin mover desagües. Es un ritmo distinto al de abrir la cocina al salón.',
      },
      {
        heading: 'Abrir al estar',
        body: 'El tabique a demoler, si hay carga estructural y el régimen municipal. Sin eso cerrado, el precio de “cocina abierta” no es comparable.',
      },
      {
        heading: 'Instalaciones nuevas',
        body: 'Metros de roza, puntos de agua/luz y si el bajante admite el replanteo. La espera de encimera o electrodomésticos se separa en el calendario.',
      },
      {
        heading: 'Mobiliario incluido',
        body: 'Módulos, subida por ascensor y anclajes. Obra húmeda y montaje van en partidas distintas para que veas qué mueve cada euro.',
      },
    ],
    districts: barcelonaGeoDistricts('reformas-cocinas', {
      title: 'Tipologías de cocina que sí cambian el planteamiento',
      intro:
        'Reformamos cocinas en los diez distritos. Estas cuatro tipologías cambian derribo, extracción y subida de módulos; en el resto visitamos igual y desglosamos por partidas.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué partidas debería ver escritas para comparar dos cocinas?',
        answer:
          'Separaremos derribo, instalaciones, alicatado y mobiliario tras ver el piso. El desglose escrito refleja tu layout real, no un paquete “cocina estándar”.',
      },
      {
        question: '¿Dónde acaba la reforma de cocina y empieza el montaje de muebles?',
        answer:
          'Si la fontanería ya está lista, acotamos revestimientos y encuentros a esa estancia. El resto de gremios queda fuera salvo que lo pedáis por escrito.',
      },
      {
        question: '¿Qué trámite suele llevar una reforma de cocina?',
        answer:
          'Acabados en el mismo perímetro suelen ir por régimen menor; tirar el tabique al salón o mover desagües relevantes suele pedir comunicat. Lo contrastamos con tu croquis.',
      },
      {
        question: '¿Podéis reformar la cocina con el piso habitado?',
        answer:
          'En cocinas cerradas a veces sí, con fases y polvo controlado. Si abrís al estar o tocáis instalaciones pesadas, valoramos desalojar la zona en visita.',
      },
    ],
  },
  {
    citySlug: 'barcelona',
    serviceSlug: 'reformas-banos',
    metaTitle: 'Reformas de baños en Barcelona | Presupuesto | Reformix',
    metaDescription:
      'Reforma de baños en Barcelona: fontanería, alicatado y acabados con presupuesto cerrado. Coordinamos trámite, ruido y acceso en tu finca.',
    intro: [
      'Reformamos baños en Barcelona: derribo controlado, fontanería, electricidad, alicatado, sanitarios y mamparas. Precio cerrado sobre el alcance visitado — no un “baño tipo” de catálogo.',
      'El límite real suele ser el bajante compartido, el horario de pico y la subida de sanitarios por el portal. Secuencia y, si hace falta, régimen municipal se cierran antes de romper alicatado.',
    ],
    workAreasIntro:
      'Replanteamos agua, sellamos e impermeabilizamos, y cerramos con sanitarios o mamparas en baños de Barcelona, según el alcance visitado.',
    workAreas: [
      {
        heading: 'Fontanería y desagües',
        body: 'Replanteo de tomas y evacuación antes de revestir. Si mueves ducha o inodoro, el encaje técnico (y a veces el trámite) cambia.',
      },
      {
        heading: 'Impermeabilización y alicatado',
        body: 'Sellado donde toca y alicatado con encuentros limpios. No cubrimos humedades sin decir qué había debajo.',
      },
      {
        heading: 'Sanitarios y mamparas',
        body: 'Instalación de sanitarios, grifería y mamparas según partidas. Puedes aportar piezas de tienda; nosotros fijamos soporte y estanqueidad.',
      },
    ],
    sectionsIntro:
      'El coste de reformar un baño depende de demoliciones, fontanería, impermeabilización y sanitarios. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Alicatado en sitio',
        body: 'M² de alicatado, estado del soporte y si hay que sanear humedad. Sin mover desagües el ritmo es más corto que un replanteo completo.',
      },
      {
        heading: 'Replanteo de ducha',
        body: 'Metros de evacuación, pendiente al bajante y si el forjado admite el nuevo plato. Eso cambia precio y, a veces, el trámite.',
      },
      {
        heading: 'Reforma completa',
        body: 'Derribo, fontanería, electricidad, alicatado y aparatos. Cada bloque va separado para que compares partidas, no un “baño llave en mano” opaco.',
      },
      {
        heading: 'Sanitarios solos',
        body: 'Soporte existente, estanqueidad y mampara. Si al abrir aparece filtración, la documentamos antes de ampliar el alcance.',
      },
    ],
    districts: barcelonaGeoDistricts('reformas-banos', {
      title: 'Tipologías de baño que sí cambian el planteamiento',
      intro:
        'Reformamos baños en toda la ciudad. Estas cuatro situaciones de finca son las que más alteran bajante, impermeabilización y horario; en el resto partimos de la misma visita.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué debería incluir un presupuesto de baño para compararlo sin lío?',
        answer:
          'Medimos derribo, fontanería, impermeabilización, alicatado y sanitarios en visita. El precio cerrado sale del baño real, no de un m² de catálogo.',
      },
      {
        question: '¿Se puede reformar el baño con el piso habitado?',
        answer:
          'Acotamos polvo y runa a esa estancia, protegemos el resto del piso y sacamos escombros sin dejarlos en el portal. El perímetro queda escrito desde el día uno.',
      },
      {
        question: '¿Qué pasa con los escombros del baño?',
        answer:
          'Planificamos retirada con gestor o puntos verdes de zona. No dejamos runa en la vía pública ni acumulada en el hall de la finca.',
      },
      {
        question: '¿Hacéis solo el alicatado si la fontanería ya está?',
        answer:
          'Sí, si el estado previo está claro en el alcance. Alicatado o plato de ducha pueden ir solos cuando no hay que reabrir instalaciones.',
      },
    ],
  },
  {
    citySlug: 'barcelona',
    serviceSlug: 'reformas-integrales-pisos',
    metaTitle: 'Reformas integrales de pisos en Barcelona | Reformix',
    metaDescription:
      'Reforma integral de pisos en Barcelona: redistribución, instalaciones y acabados con presupuesto cerrado. Encaje a finca y trámite municipal.',
    intro: [
      'Reformamos pisos en Barcelona para ganar espacio y luz: redistribución, cocina y baños, instalaciones y acabados con presupuesto cerrado.',
      'Antes de derribar fijamos acceso de materiales, normas de la comunidad y, si hace falta, el régimen de obras del Ayuntamiento.',
    ],
    workAreasIntro:
      'Redistribuimos espacios, renovamos instalaciones y cerramos con acabados a medida en pisos de Barcelona, con alcance escrito antes del primer derribo.',
    workAreas: [
      {
        heading: 'Redistribución y espacios',
        body: 'Abrimos paso entre cocina, salón y comedor cuando la estructura lo permite. En Barcelona suele significar menos pasillo y un estar con más luz — tras comprobar muros de carga.',
      },
      {
        heading: 'Instalaciones renovadas',
        body: 'Electricidad y fontanería al consumo actual del piso: más puntos de luz, circuitos y tomas donde hacen falta, alineados a normativa. Aislamiento si entra en el alcance.',
      },
      {
        heading: 'Acabados y a medida',
        body: 'Suelos, alicatados, pintura y carpintería empotrada para aprovechar cada rincón. Las calidades quedan fijadas en el presupuesto antes de empezar.',
      },
    ],
    sectionsIntro:
      'El coste de una reforma integral depende de la redistribución, las instalaciones, los acabados y el acceso a la finca. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Redistribuir planta',
        body: 'Metros de tabique, muros de carga y si se unen cocina y estar. Sin revisar estructura, el precio de “abrir todo” no es fiable.',
      },
      {
        heading: 'Instalaciones base',
        body: 'Circuitos eléctricos, fontanería y puntos nuevos. Renovar instalaciones en un piso de 80 m² no se presupuesta igual que un lavado de cara.',
      },
      {
        heading: 'Acabados completos',
        body: 'Suelos, alicatados, pintura y carpintería. Las calidades se fijan por escrito para que el total no se mueva a mitad de obra.',
      },
      {
        heading: 'Finca y residuos',
        body: 'Ascensor, franjas de ruido y retirada de runa. En trama densa la logística puede pesar tanto como los m² de demolición.',
      },
    ],
    districts: barcelonaGeoDistricts('reformas-integrales-pisos', {
      title: 'Tipologías de reforma integral que sí cambian el planteamiento',
      intro:
        'Integramos obra en los diez distritos. Estas cuatro tipologías de parque edificatorio mandan redistribución y logística; en el resto cerramos alcance tras la misma visita.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Cuánto tarda de verdad desde la visita hasta empezar una integral?',
        answer:
          'Partimos de metros, derribos, instalaciones y acabados visitados. Te dejamos partidas desglosadas: redistribución, gremios y acabados, sin un total opaco.',
      },
      {
        question: '¿Qué pasa si al abrir un tabique aparece algo no previsto?',
        answer:
          'Si el alcance no cruza todo el piso, lo acotamos a las estancias pedidas y lo dejamos escrito. Si la redistribución es relevante, valoramos si encaja mejor como integral.',
      },
      {
        question: '¿Se puede tirar cualquier pared en un piso?',
        answer:
          'No. Distinguimos tabiques de muros de carga. Antes de demoler revisamos estructura y planos; no improvisamos aperturas que comprometan el edificio.',
      },
      {
        question: '¿Hace falta licencia para reformar todo el piso?',
        answer:
          'Una integral con cambio de distribución suele ir por comunicat; un lavado de cara sin tocar tabiques puede ser régimen menor. La consulta previa fija el caso concreto.',
      },
    ],
  },
  {
    citySlug: 'barcelona',
    serviceSlug: 'rehabilitacion-casas',
    metaTitle: 'Rehabilitación de casas en Barcelona | Presupuesto | Reformix',
    metaDescription:
      'Rehabilitación de casas en Barcelona: envolvente, estructura y confort con presupuesto cerrado. Diagnóstico en visita y encaje al trámite municipal.',
    intro: [
      'Rehabilitamos casas y unifamiliares en Barcelona cuando el encargo va más allá de un piso: envolvente, cubierta, aislamiento, refuerzos o actualización integral. Precio cerrado sobre lo visitado.',
      'Fachada, patio o cubierta propia cambian andamio, residuos y trámite frente a un piso en Eixample. Eso se declara en la primera visita — no al montar el andamio.',
    ],
    workAreasIntro:
      'Trabajamos envolvente, patologías o estructura, y confort interior en casas de Barcelona, dimensionando andamio y residuos al solar real.',
    workAreas: [
      {
        heading: 'Envolvente y cubierta',
        body: 'Fachada, cubierta o SATE cuando el encargo lo pide. Andamios, medianeras y residuos se planifican con el solar real.',
      },
      {
        heading: 'Estructura y patologías',
        body: 'Diagnóstico antes de embellecer: humedades, fisuras o refuerzos. Si hace falta técnico competente, lo coordinamos sin sustituir su firma.',
      },
      {
        heading: 'Interior y confort',
        body: 'Actualización de instalaciones y acabados alineada a la envolvente. El presupuesto separa exterior de interior para priorizar contigo.',
      },
    ],
    sectionsIntro:
      'El coste de rehabilitar una casa depende de la envolvente, la estructura, el aislamiento y el acceso al solar. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Fachada o SATE',
        body: 'M² de fachada, andamio, medianeras y tipo de sistema. No es el mismo precio que pintar un patio interior de piso.',
      },
      {
        heading: 'Cubierta y tejado',
        body: 'La membrana, encuentros y medios de elevación. Si al abrir aparece patología, la documentamos antes de ampliar el alcance.',
      },
      {
        heading: 'Refuerzo estructural',
        body: 'El diagnóstico, el técnico competente y el tipo de intervención. Sin eso, no hay cifra cerrada de “refuerzo genérico”.',
      },
      {
        heading: 'Acabados por fase',
        body: 'Cuántas habitaciones se reforman a la vez y si el calendario espera a cerrar fachada o cubierta. Vivir dentro durante la obra cambia ritmo y coste.',
      },
    ],
    districts: barcelonaGeoDistricts('rehabilitacion-casas', {
      title: 'Tipologías de casa que sí cambian el planteamiento',
      intro:
        'Rehabilitamos casas y unifamiliares en los diez distritos. Estas cuatro situaciones de solar y envolvente son las que más cambian andamio y residuos; en el resto aplicamos la misma visita al solar.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué tengo que avisar a la comunidad o al Ayuntamiento antes de rehabilitar?',
        answer:
          'Visitamos solar, fachada y cubierta antes de cifras. Separaremos envolvente, estructura e interior; andamio y residuos entran en el desglose, no como sorpresa.',
      },
      {
        question: '¿Dónde acaba rehabilitar la casa y empieza una reforma de interiores?',
        answer:
          'Acotamos membrana, encuentros y medios de elevación a esa partida. Si al abrir aparecen patologías, las documentamos antes de ampliar el trabajo.',
      },
      {
        question: '¿Rehabilitáis solo fachada o también el interior?',
        answer:
          'Ambos, según encargo. Podemos acotar a envolvente o combinar con reforma interior; el presupuesto separa bloques para priorizar contigo.',
      },
      {
        question: '¿Necesito proyecto técnico para rehabilitar?',
        answer:
          'Según intervención (estructura, fachada, cambio relevante) y régimen municipal. Tras visita aclaramos y, si hace falta, coordinamos con el técnico competente.',
      },
    ],
  },
  {
    citySlug: 'barcelona',
    serviceSlug: 'interiorismo-colaboracion',
    metaTitle: 'Interiorismo en colaboración en Barcelona | Reformix',
    metaDescription:
      'Ejecución de interiorismo en Barcelona con arquitectos y diseñadores: fidelidad al plano, interlocutor único y presupuesto cerrado.',
    intro: [
      'Ejecutamos en Barcelona proyectos de arquitectos e interioristas: el diseño es del estudio y nosotros lo construimos sin reinterpretar el plano. Sirve para obras completas y para fases sueltas, como cocina y baños o solo acabados.',
      'La dificultad en ciudad no es el plano sino meterlo en la finca: horarios de ruido, ascensor para piezas largas y plazos de carpintería a medida. Presupuestamos con el profesional sobre mediciones y detalles reales, no sobre renders.',
    ],
    workAreasIntro:
      'Llevamos el plano del estudio a obra con los oficios coordinados y una sola interlocución, sin reinterpretar el diseño.',
    workAreas: [
      {
        heading: 'Del plano a la obra',
        body: 'Partimos de vuestras mediciones y detalles. Lo crítico se contrasta en obra y cualquier cambio se acuerda con el estudio antes de ejecutarlo.',
      },
      {
        heading: 'Coordinar los oficios',
        body: 'Albañilería, instalaciones, carpintería y acabados en el orden del planning, ajustado a los horarios de la comunidad.',
      },
      {
        heading: 'Una sola interlocución',
        body: 'Un canal directo entre obra, estudio y cliente: las decisiones pasan por quien firma el diseño y no se improvisan en el piso.',
      },
    ],
    sectionsIntro:
      'El coste de ejecutar un proyecto de interiorismo depende del detalle constructivo, los gremios implicados, los acabados y el acceso a la finca. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Detalle de obra',
        body: 'Encuentros, carpintería a medida y tolerancias del plano. Un detalle mal medido en finca antigua cambia precio y secuencia.',
      },
      {
        heading: 'Solape de oficios',
        body: 'Cuántos gremios coinciden en el mismo tramo, las franjas de ruido y las entregas de acabados finos. El planning del estudio se ajusta a la logística real del edificio.',
      },
      {
        heading: 'Acabados a medida',
        body: 'Materiales pedidos a medida, plazos de fábrica y protección en obra. No cerramos fechas de montaje sin confirmación de llegada.',
      },
      {
        heading: 'Alcance parcial',
        body: 'Qué partidas entran (cocina/baños vs solo acabados) y cómo se corta el perímetro. El alcance parcial queda escrito con el profesional.',
      },
    ],
    districts: barcelonaGeoDistricts('interiorismo-colaboracion', {
      title: 'Situaciones que condicionan que el plano llegue intacto a obra',
      intro:
        'Ejecutamos en los diez distritos de Barcelona. Estas cuatro situaciones son las que más cambian la secuencia y los plazos de materiales; en el resto aplicamos la misma coordinación previa con el estudio.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Cómo se presupuesta con el estudio?',
        answer:
          'Partimos de planos, mediciones y partidas técnicas. Tras contrastar en obra lo crítico, el desglose queda por gremios y acabados, acordado con el diseñador.',
      },
      {
        question: '¿Podéis ejecutar solo una fase del proyecto?',
        answer:
          'Sí, si el alcance parcial está claro, por ejemplo solo cocina y baños. Ejecutamos ese bloque, ajustamos las franjas de la finca y el resto del proyecto queda para otra fase.',
      },
      {
        question: '¿Hacéis también el diseño de interiorismo?',
        answer:
          'No: esta línea es de ejecución. Si no tienes diseñador, encaja mejor una reforma integral o por estancia.',
      },
      {
        question: '¿Quién habla con el Ayuntamiento o la comunidad?',
        answer:
          'Se acuerda al empezar: a menudo Reformix alinea documentación y calendario, y el proyectista aporta lo que lleva su firma.',
      },
    ],
  },
  {
    citySlug: 'barcelona',
    serviceSlug: 'reformas-salones',
    metaTitle: 'Reformas de salones en Barcelona | Presupuesto | Reformix',
    metaDescription:
      'Reforma de salones en Barcelona: luz, circulación y acabados con presupuesto cerrado. Coordinamos ruido, acceso y alcance por escrito.',
    intro: [
      'Reformamos salones y comedores en Barcelona: luz, suelos, pintura, iluminación y, si el encargo lo pide, abrir hacia la cocina. El brief decide si es un lavado de cara corto o una obra con derribo.',
      'El estar comparte forjado y paredes con los vecinos. Si hay que abrir hacia la cocina, primero se confirma qué pared es de carga y qué régimen de obra corresponde; si son solo acabados, el ritmo es mucho más corto.',
    ],
    workAreasIntro:
      'Distribución del estar, electricidad y acabados de suelo y paredes en salones de Barcelona, según el brief visitado.',
    workAreas: [
      {
        heading: 'Distribución del estar',
        body: 'Dónde van el sofá, la mesa y el paso según cómo se usa el salón, y qué zona necesita luz. Sin tocar muros: se organiza lo que ya hay.',
      },
      {
        heading: 'Electricidad del estar',
        body: 'Enchufes junto al sofá y la tele, luz por zonas y cuadro con capacidad si se añade clima. Las rozas se acotan para no abrir paredes ya pintadas.',
      },
      {
        heading: 'Suelo y paredes',
        body: 'Parquet, tarima o cerámica y pintura sobre soporte preparado. Puedes aportar el material; nosotros fijamos la preparación y el orden.',
      },
    ],
    sectionsIntro:
      'El coste de reformar un salón depende de si hay derribo, de la electricidad, de los revestimientos y del acceso de materiales. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Solo acabados',
        body: 'M² de suelo o pintura y el estado del soporte. Sin rozas ni derribo el ritmo es corto frente a abrir el estar.',
      },
      {
        heading: 'Abrir a cocina',
        body: 'Tabique, carga estructural y régimen municipal. Eso ya no es “solo salón”: lo dejamos explícito en el presupuesto.',
      },
      {
        heading: 'Nueva iluminación',
        body: 'Puntos, circuitos y metros de roza. Las franjas de ruido de la finca mandan el calendario tanto como el plano de luces.',
      },
      {
        heading: 'Cambio de suelo',
        body: 'Nivelación, entrega de tarima y protección de portal. En trama densa la ventana de carga pesa en las jornadas.',
      },
    ],
    districts: barcelonaGeoDistricts('reformas-salones', {
      title: 'Situaciones de salón que cambian el alcance',
      intro:
        'Reformamos salones en los diez distritos de Barcelona. Estas cuatro situaciones son las que más cambian el alcance, ya sea por abrir a la cocina o por el acceso del material; en el resto aplicamos la misma visita y el mismo presupuesto por partidas.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Se puede reformar el salón con la vivienda habitada?',
        answer:
          'En la visita vemos si hay derribo, qué electricidad hace falta y qué suelos y paredes se tocan. El desglose separa los acabados de cualquier apertura, así comparas partidas reales.',
      },
      {
        question: '¿Se puede reformar solo el suelo y la pintura?',
        answer:
          'Sí. Preparamos el soporte, protegemos el resto del piso y ejecutamos los acabados sin tocar la distribución. Si hacen falta rozas, te lo decimos antes de ampliar.',
      },
      {
        question: '¿Podéis abrir el salón a la cocina?',
        answer:
          'Sí, si la estructura y el régimen de obra lo permiten. Entonces ya no es solo un salón: lo evaluamos en visita y queda explícito en el alcance.',
      },
      {
        question: '¿Se puede vivir en casa durante la reforma del salón?',
        answer:
          'Con solo acabados, sí: se trabaja por zonas y se protegen los muebles. Con derribo hay días de polvo y ruido fuertes, que van en laborables según la ordenanza y el reglamento de la finca.',
      },
    ],
  },
  {
    citySlug: 'barcelona',
    serviceSlug: 'reformas-habitaciones',
    metaTitle: 'Reformas de habitaciones en Barcelona | Presupuesto | Reformix',
    metaDescription:
      'Reforma de habitaciones en Barcelona: armarios, luz y acabados con presupuesto cerrado. Caso documentado en Sarrià-Sant Gervasi.',
    intro: [
      'Una habitación en Barcelona rara vez es “solo pintar”: armarios que no caben por el ascensor, rozas para enchufes y polvo fino con el piso habitado. Cerramos perímetro y precio sobre la estancia real — una o varias en el mismo bloque de obra.',
      'Medimos el hueco de portal y ascensor antes de cortar tableros, acotamos el polvo a esa habitación y dejamos el resto del piso usable mientras trabajamos.',
    ],
    workAreasIntro:
      'Replanteamos distribución y armarios, actualizamos puntos eléctricos y cerramos con pintura o papel en dormitorios de Barcelona.',
    workAreas: [
      {
        heading: 'Distribución y armarios',
        body: 'Replanteo ligero y armarios empotrados o de tienda. Medimos huecos reales al ascensor y al portal antes de cortar tableros.',
      },
      {
        heading: 'Electricidad y puntos',
        body: 'Tomas, interruptores e iluminación de dormitorio. Rozas acotadas; el resto de la vivienda sigue usable cuando aplica.',
      },
      {
        heading: 'Pintura o papel',
        body: 'Acabados de pared según soporte. Empapelado y pintura se presupuestan aparte si el encargo es solo revestir.',
      },
    ],
    sectionsIntro:
      'El coste de reformar una habitación depende de armarios, electricidad, acabados de pared y el acceso de materiales. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Armario empotrado',
        body: 'Metros lineales, puertas y si el tablero cabe en el ascensor. La subida a mano cambia jornadas aunque el herraje sea el mismo.',
      },
      {
        heading: 'Puntos de luz',
        body: 'Rozas, interruptores y circuitos. Acotamos polvo a la estancia para que el resto del piso siga usable.',
      },
      {
        heading: 'Pintura o papel',
        body: 'El soporte, m² y si hay que retirar papel previo. Empapelado y pintura van en partidas distintas si el encargo lo pide.',
      },
      {
        heading: 'Tabique ligero',
        body: 'Metros, sistema de placa y si hay puerta. Si redistribuís varios dormitorios, valoramos si el régimen municipal cambia.',
      },
    ],
    districts: barcelonaGeoDistricts('reformas-habitaciones', {
      title: 'Tipologías de habitación que sí cambian el planteamiento',
      intro:
        'Reformamos habitaciones en los diez distritos. Estas cuatro tipologías cambian polvo fino, armarios y acceso de tableros; en el resto presupuestamos por la misma visita.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué debería ver escrito para comparar dos presupuestos de habitación?',
        answer:
          'Medimos armarios, puntos eléctricos y acabados de pared en la estancia real. El desglose deja claro qué entra por dormitorio o por bloque de obra.',
      },
      {
        question: '¿Se puede reformar el dormitorio con la vivienda habitada?',
        answer:
          'Sí. Acotamos polvo y materiales a esa habitación, protegemos el pasillo y dejamos el resto usable. Varias habitaciones se unifican solo si el alcance lo pide.',
      },
      {
        question: '¿Montáis armarios de tienda en el dormitorio?',
        answer:
          'Sí, como montaje o dentro de la reforma de la estancia. Medimos el hueco de ascensor o portal antes de subir tableros.',
      },
      {
        question: '¿Hace falta licencia para reformar un dormitorio?',
        answer:
          'Acabados sin cambiar distribución suelen ir por regímenes menores; abrir huecos o mover tabiques puede exigir comunicat. La consulta previa lo confirma.',
      },
    ],
  },
  {
    citySlug: 'barcelona',
    serviceSlug: 'reformas-terrazas-balcones',
    metaTitle: 'Reformas de terrazas y balcones en Barcelona | Reformix',
    metaDescription:
      'Reforma de terrazas y balcones en Barcelona: solados, impermeabilización y acabados con presupuesto cerrado. Encaje a fachada y comunidad.',
    intro: [
      'Reformamos terrazas y balcones en Barcelona: solado, lámina, barandilla, luz exterior según alcance. Precio cerrado tras ver forjado y normas de fachada — no un “cambio de gres” a ciegas.',
      'El piso de abajo es el cliente invisible: filtración, gotelé nuevo y junta de comunidad. Primero diagnóstico; después partidas.',
    ],
    workAreasIntro:
      'Revisamos estanqueidad, solamos con pendiente correcta y cerramos con barandilla o exterior según el alcance visitado en Barcelona.',
    workAreas: [
      {
        heading: 'Lámina y desagües',
        body: 'Revisión de membrana, encuentros y evacuación. Sin soporte sano no tiene sentido el acabado nuevo.',
      },
      {
        heading: 'Solados y pendientes',
        body: 'Pavimento exterior con caída correcta a sumideros. Gres o madera tecnológica solo sobre base comprobada.',
      },
      {
        heading: 'Barandillas y exterior',
        body: 'Barandilla, puntos de luz o toldo si entran en el alcance. Cada partida visible se lista aparte del solado.',
      },
    ],
    sectionsIntro:
      'El coste de reformar una terraza depende de la impermeabilización, el solado, los elementos de fachada y el acceso. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Solado exterior',
        body: 'M², pendiente y si la lámina está sana. Sin membrana en buen estado, un gres nuevo no es comparable a un “cambio de suelo”.',
      },
      {
        heading: 'Lámina y sellado',
        body: 'Encuentros, sumideros y protección del piso inferior. Preferimos decir qué hay debajo antes de vender un acabado que filtre.',
      },
      {
        heading: 'Barandilla nueva',
        body: 'Anclajes, estética de fachada y acuerdo de comunidad. Un cambio visible no se presupuesta como un solado interior.',
      },
      {
        heading: 'Cerrar balcón',
        body: 'Volumen, normativa y viabilidad municipal. Confirmamos permisos antes de dibujar el alzado o pedir carpintería.',
      },
    ],
    districts: barcelonaGeoDistricts('reformas-terrazas-balcones', {
      title: 'Tipologías de terraza que sí cambian el planteamiento',
      intro:
        'Intervenimos en terrazas y balcones en toda Barcelona. Estas cuatro tipologías de fachada y comunidad son las que más cambian el cierre del alcance; en el resto contrastamos igual en visita.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué imprevistos suelen mover el presupuesto de una terraza?',
        answer:
          'Revisamos lámina, pendiente, solado y elementos visibles en visita. El desglose separa impermeabilización de acabado y de barandilla o toldo.',
      },
      {
        question: '¿Qué tengo que contrastar con la comunidad antes de tocar la terraza?',
        answer:
          'Si la membrana está sana, cambiamos pavimento con pendiente a sumideros. Si no lo está, te diremos qué resolver antes — mejor que un gres que filtre abajo.',
      },
      {
        question: '¿Cerráis balcones o terrazas?',
        answer:
          'Solo si alcance, comunidad y Ayuntamiento lo permiten. Confirmamos viabilidad en visita antes de presupuestar el cerramiento.',
      },
      {
        question: '¿Incluye la reforma puntos de luz o toldos?',
        answer:
          'Si está en el alcance, sí. Electricidad exterior, anclajes de toldo o barandilla se presupuestan aparte del solado simple.',
      },
    ],
  },
  {
    citySlug: 'barcelona',
    serviceSlug: 'reformas-recibidores',
    metaTitle: 'Reformas de recibidores en Barcelona | Presupuesto | Reformix',
    metaDescription:
      'Reforma de recibidores en Barcelona: entrada, almacenamiento y acabados con presupuesto cerrado. Obra acotada y poco invasiva.',
    intro: [
      'El recibidor de un piso en Barcelona es corto de metros y largo de uso: abrigos, zapatos y el primer juicio al entrar. Reformamos hall con armario o zapatero, luz y revestimientos — perímetro escrito, precio cerrado, sin abrir el resto del piso.',
      'Portal, escalera y ascensor deciden si el mueble sube entero o en piezas. Medimos ese paso real, protegemos rellano y dejamos el resto de la vivienda usable.',
    ],
    workAreasIntro:
      'Dónde guardar, cómo iluminar y con qué cerrar la entrada en recibidores de Barcelona, con la obra acotada al hall.',
    workAreas: [
      {
        heading: 'Dónde se guarda todo',
        body: 'Abrigos, calzado y paraguas en una solución a medida o de tienda, adaptada al ancho real del hall. Se mide el hueco antes de encargar los tableros.',
      },
      {
        heading: 'Luz y puntos útiles',
        body: 'Un punto de luz bien colocado, interruptores a mano y un enchufe donde hace falta cambian un hall pequeño más que cualquier acabado.',
      },
      {
        heading: 'Cierre y protección',
        body: 'Suelo, rodapié o pintura resistentes al roce de bolsas y carros, y protección del rellano mientras se trabaja.',
      },
    ],
    sectionsIntro:
      'El coste de reformar un recibidor depende del mobiliario, la electricidad, los revestimientos y si el mueble cabe por el portal. Tras la visita dejamos partidas desglosadas — no un “precio de hall” genérico.',
    sections: [
      {
        heading: 'Armario de hall',
        body: 'Metros, puertas y si el tablero pasa por el portal. Sin medir el hueco real, el montaje falla el primer día.',
      },
      {
        heading: 'Luz de entrada',
        body: 'Puntos, interruptores y metros de roza. En un hall pequeño las rozas se acotan para no ensuciar la escalera comunitaria.',
      },
      {
        heading: 'Revestir la entrada',
        body: 'M² del hall y si el pasillo va en el mismo bloque de obra. Ensamblar el mueble y cambiar el solado no comparten la misma partida.',
      },
      {
        heading: 'Abrir al pasillo',
        body: 'Tabiques hacia el salón y el régimen de obras. Si movéis distribución, ya no es solo recibidor: lo marcamos en el alcance.',
      },
    ],
    districts: barcelonaGeoDistricts('reformas-recibidores', {
      title: 'Situaciones de entrada que cambian la logística',
      intro:
        'Cubiertos los distritos. Estas cuatro situaciones (portal estrecho, finca con ascensor pequeño, hall abierto al pasillo, entrada de planta baja) mandan la entrega del mueble; en el resto aplicamos la misma visita y el mismo presupuesto por partidas.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué partidas deberían verse en el presupuesto de un recibidor?',
        answer:
          'Medimos el hall y listamos por partidas: armario o mueble, puntos de luz, suelo o pintura. Si hay obra y montaje, van separados para que veas cuánto es cada cosa.',
      },
      {
        question: '¿Se puede reformar solo el mueble de entrada?',
        answer:
          'Sí. Subimos y montamos el armario el día acordado, lo anclamos y protegemos el portal y el rellano. Sin rozas ni suelo, el resto del piso casi no se entera.',
      },
      {
        question: 'Mi recibidor es muy estrecho, ¿cabe un armario?',
        answer:
          'Casi siempre cabe algo: armarios de poco fondo, zapateros abatibles o bancos con almacenaje. Medimos el fondo y la apertura de puertas para que no choquen con la entrada.',
      },
      {
        question: '¿Podéis combinar recibidor y pasillo?',
        answer:
          'Sí. Si comparten suelo, pintura o armarios, lo tratamos como un solo bloque de entrada y el presupuesto deja claro hasta dónde llega.',
      },
    ],
  },
];
