/**
 * Geo-service landing copy for Barcelona — servicios comerciales (phase E).
 * 6 leaf services: reformas-oficinas · locales-comerciales-retail ·
 * restaurantes-bares · clinicas-centros-sanitarios ·
 * gimnasios-centros-deportivos · hoteles-alojamientos
 *
 * Editorial raise: pladur roles (price factors + scenario 4 districts).
 */
import {
  barcelonaGeoDistricts,
  registerBarcelonaDistrictNotes,
} from './geo-districts-barcelona';
import type { GeoPageContent } from './types';

// ---------------------------------------------------------------------------
// H2 helpers (city-parametric headings for page templates)
// ---------------------------------------------------------------------------

export const WORK_AREAS_H2_COMERCIALES: Record<string, (city: string) => string> = {
  'reformas-oficinas': (city) =>
    `Reforma de oficinas en ${city}: distribución, instalaciones y acabados`,
  'locales-comerciales-retail': (city) =>
    `Locales comerciales en ${city}: escaparate, distribución e instalaciones`,
  'restaurantes-bares': (city) =>
    `Restaurantes y bares en ${city}: cocina industrial, sala y extracción`,
  'clinicas-centros-sanitarios': (city) =>
    `Clínicas en ${city}: revestimientos sanitarios, instalaciones y circuitos`,
  'gimnasios-centros-deportivos': (city) =>
    `Gimnasios en ${city}: pavimento técnico, ventilación y vestuarios`,
  'hoteles-alojamientos': (city) =>
    `Hoteles en ${city}: habitaciones, acústica e instalaciones de hostelería`,
};

/** Leaf-tint only — no city (workAreas owns service×city). */
export const COMMERCIAL_H2_COMERCIALES: Record<string, (city: string) => string> = {
  'reformas-oficinas': () => `De qué depende el precio de reforma de oficinas`,
  'locales-comerciales-retail': () =>
    `Qué cambia el coste de un local comercial`,
  'restaurantes-bares': () =>
    `Qué pesa en el presupuesto de restaurantes y bares`,
  'clinicas-centros-sanitarios': () =>
    `Factores que mueven el precio de clínicas`,
  'gimnasios-centros-deportivos': () =>
    `De qué depende el precio de un gimnasio`,
  'hoteles-alojamientos': () => `Qué cambia el coste de reformar un hotel`,
};

/** Leaf-tint + soft city; no licencia/calle-densa promises that leak across cities. */
export const LOCAL_CUES_H2_COMERCIALES: Record<string, (city: string) => string> = {
  'reformas-oficinas': (city) =>
    `Horario de obra, vecinos y acceso en ${city}`,
  'locales-comerciales-retail': (city) =>
    `Descarga, portal y vecinos del local en ${city}`,
  'restaurantes-bares': (city) =>
    `Extracción, vecinos y régimen de actividad en ${city}`,
  'clinicas-centros-sanitarios': (city) =>
    `Acceso de pacientes, ruido de obra y vecinos en ${city}`,
  'gimnasios-centros-deportivos': (city) =>
    `Forjado, vecinos de vivienda y régimen de actividad en ${city}`,
  'hoteles-alojamientos': (city) =>
    `Acústica entre habitaciones y trámites de alojamiento en ${city}`,
};

// ---------------------------------------------------------------------------
// District notes — scenario mode (4 keys each)
// ---------------------------------------------------------------------------

export const DISTRICT_NOTES_COMERCIALES: Record<string, Record<string, string>> = {
  'reformas-oficinas': {
    "l'Eixample":
      'Stock denso de oficina en manzana Cerdà: horario de obra acotado si hay pisos residenciales encima. Tabiquería y falsos techos se coordinan con la comunidad desde el brief, no el día de montaje.',
    'Sant Martí':
      'El 22@ concentra mucha demanda de redistribución: suelo técnico, cableado y climatización de sala de servidores son habituales. Los confirmamos en visita antes de proyectar la planta.',
    'Les Corts':
      'Oficinas en edificios de usos múltiples hacia la Gran Via: contrastamos el régimen de actividad del inmueble en consulta previa si hace falta. Parking de obra, si existe, lo confirmamos en la visita.',
    'Ciutat Vella':
      'Edificio histórico y uso mixto: el régimen del inmueble se aclara en visita antes de mover tabiquería. Acceso de materiales con franja de carga corta en calles del Born o el Gòtic.',
  },
  'locales-comerciales-retail': {
    'Ciutat Vella':
      'Alta rotación de locales con cambio de actividad en Born y Gòtic. Contrastamos aforo y accesibilidad en el brief; no asumimos extracción — eso es típico de hostelería, no de retail puro.',
    "l'Eixample":
      'Ejes como Passeig de Gràcia: fachada y escaparate pueden exigir acuerdo de comunidad si tocan vuelo o fachada catalogada. Lo verificamos antes de pedir carpintería o rótulo.',
    Gràcia:
      'Calles estrechas de la Vila: la descarga limita material por jornada. Proyecto y trámite de actividad se sincronizan antes de abrir la distribución interior.',
    'Sants-Montjuïc':
      'Calle Sants y ejes del Paral·lel: franja de carga y descarga controlada. Fachada del local se revisa con la comunidad antes de proyectar el escaparate nuevo.',
  },
  'restaurantes-bares': {
    'Ciutat Vella':
      'Born y Raval: vecinos encima y patio de luces condicionan el conducto de extracción. Sin salida viable aclarada en visita, no cerramos precio de cocina industrial.',
    "l'Eixample":
      'Planta baja de manzana Cerdà: el recorrido del conducto compartido con vecinos y patio se contrastan antes de proyectar cocina y sala. El trámite de actividad se sincroniza con el alcance.',
    Gràcia:
      'Alta concentración de bares en finca antigua: extracción por patio o cubierta es el primer punto a resolver. Terraza y actividad se coordinan desde el proyecto, no al final.',
    'Sant Martí':
      'Poblenou y 22@: naves reconvertidas vs finca residencial cambian el sistema de extracción. Tipología del local se fija en visita antes de dimensionar campana y conducto.',
  },
  'clinicas-centros-sanitarios': {
    "l'Eixample":
      'Muchas consultas ocupan pisos de oficina en finca de manzana: antes de tabicar se mira por dónde sube el agua a cada box y dónde sale la ventilación hacia el patio. Si hay que abrir hueco en patio o fachada, se consulta a la comunidad.',
    'Sarrià-Sant Gervasi':
      'Consultas en bajos y entresuelos de finca residencial: el acceso desde el portal y el ancho de puerta condicionan camilla y silla de ruedas. Revestimientos y circuitos se definen después de medir el local.',
    'Les Corts':
      'Centros en plantas bajas de bloque residencial y de oficinas: el acceso adaptado y los acabados lavables se comprueban en visita. Si la actividad pide consulta previa de licencia, se aclara antes de presupuestar.',
    'Sant Andreu':
      'Locales de planta baja en bloque plurifamiliar: la entrada de pacientes se separa de la de personal si el encargo lo pide, y el ruido de obra se concentra en franjas acordadas con la comunidad.',
  },
  'gimnasios-centros-deportivos': {
    "l'Eixample":
      'Centros en manzana Cerdà con vecinos encima: pavimento flotante y ventilación mandan el precio. Cargas de máquinas y aforo se contrastan en visita antes de cerrar el sistema.',
    Gràcia:
      'Estudios en finca histórica: forjado y altura libre se verifican antes de proyectar. El plan de ruidos de obra se comunica a la comunidad; no improvisamos el día de entrega de equipos.',
    'Sant Martí':
      'Poblenou y 22@: naves reconvertidas suelen ofrecer más capacidad de carga que un local en finca. Tipología del inmueble cambia pavimento, ventilación y logística de máquinas.',
    'Nou Barris':
      'Centros de proximidad en trama residencial: acústica hacia vecinos y ventilación son los factores críticos. Presupuesto separa pavimento técnico de vestuarios y zonas húmedas.',
  },
  'hoteles-alojamientos': {
    'Ciutat Vella':
      'Muchos hoteles ocupan fincas antiguas del Born, el Gòtic o la Barceloneta, con calles de descarga corta. Se separan accesos de huésped y de obra, y se acuerdan con la dirección los turnos y las plantas libres.',
    "l'Eixample":
      'Hoteles y hostales en plantas de finca de manzana: se reforma planta a planta para mantener servicio parcial. El aislamiento entre habitaciones y hacia el patio se decide antes de cerrar la tabiquería.',
    'Sarrià-Sant Gervasi':
      'Pequeños hoteles y casas reconvertidas en finca residencial: pocas habitaciones, ascensor estrecho y vecinos pegados. Se prevé la subida de material y el horario de ruido antes de liberar la primera planta.',
    'Sant Martí':
      'Hoteles de gran formato en el frente marítimo y el 22@: más habitaciones por planta y más volumen de material. La logística de entregas y el plan de ocupación marcan los acabados y las fases.',
  },
};

registerBarcelonaDistrictNotes(DISTRICT_NOTES_COMERCIALES);

// ---------------------------------------------------------------------------
// GeoPageContent — 6 servicios comerciales en Barcelona
// ---------------------------------------------------------------------------

export const GEO_PAGE_CONTENT_BARCELONA_COMERCIALES: GeoPageContent[] = [
  // 1 ─ REFORMAS-OFICINAS
  {
    citySlug: 'barcelona',
    serviceSlug: 'reformas-oficinas',
    metaTitle: 'Reforma de oficinas en Barcelona | Presupuesto | Reformix',
    metaDescription:
      'Reforma de oficinas en Barcelona: tabiquería, techos e instalaciones con presupuesto cerrado. Factores de precio y obra por fases con el negocio en marcha.',
    intro: [
      'Reformamos oficinas en Barcelona como partida propia: redistribuir una planta, actualizar instalaciones o renovar acabados técnicos. Tabiquería, falsos techos registrables y cableado — alcance escrito antes del primer día de obra.',
      'Quien reforma con la empresa en marcha necesita fases y acceso diferenciado. Horario de finca mixta, ruido y régimen de actividad se aclaran en visita; no improvisamos el calendario el día de montaje.',
    ],
    workAreasIntro:
      'Distribución, instalaciones y acabados técnicos en oficinas y suites profesionales de Barcelona, adaptando el alcance al inmueble y al uso real de cada planta.',
    workAreas: [
      {
        heading: 'Distribución y tabiquería',
        body: 'Abrir o cerrar espacios con pladur o fábrica según el brief. En finca antigua confirmamos muro de carga antes del primer derribo; el sistema queda en el alcance.',
      },
      {
        heading: 'Instalaciones técnicas',
        body: 'Electricidad, datos, clima y fontanería dimensionados a oficina. No trasladamos el esquema de un piso residencial: consumo y puntos de red mandan el diseño.',
      },
      {
        heading: 'Techos, suelos y acabados',
        body: 'Suelo técnico, falso techo registrable y acabados de trabajo durables. Materiales se fijan antes del pedido para no cambiar partidas con la obra avanzada.',
      },
    ],
    sectionsIntro:
      'El coste de reformar una oficina depende de los m², la tabiquería, el nivel de instalaciones y si hay que trabajar por fases con el negocio activo. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Planta completa',
        body: 'Metros útiles, altura libre, número de puestos y si hay derribo previo. Una planta vacía no se presupuesta igual que una suite con mobiliario en uso.',
      },
      {
        heading: 'Suite profesional',
        body: 'Particiones ligeras, puntos de red y acabados. Menos m² pero más detalle de acceso y horario si el edificio mezcla vivienda y despacho.',
      },
      {
        heading: 'Obra por fases',
        body: 'Zonas activas a mantener, accesos diferenciados y franjas de ruido. Cada fase añade logística; lo dejamos escrito, no como sorpresa a mitad de obra.',
      },
      {
        heading: 'Instalaciones densas',
        body: 'Cableado estructurado, clima de sala técnica y suelo registrable. Si el brief incluye servidores o meeting rooms, el precio deja de ser solo tabiquería.',
      },
    ],
    districts: barcelonaGeoDistricts('reformas-oficinas', {
      title: 'Tipologías de reforma de oficinas que sí cambian el planteamiento',
      intro:
        'Reformamos oficinas en los diez distritos. Estas cuatro tipologías de edificio mixto o terciario son las que más cambian horario y acceso; en el resto aplicamos la misma visita previa.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué debería incluir un presupuesto de oficina para poder comparar?',
        answer:
          'Según m², tabiquería, instalaciones (electricidad, datos, clima), techos/suelos y si la obra va por fases. Tras la visita te dejamos partidas desglosadas por escrito, no una tarifa genérica por metro.',
      },
      {
        question: '¿Cómo es un encargo por fases con la empresa en marcha?',
        answer:
          'Definimos zonas independientes, acceso diferenciado de obra y calendario con el responsable del espacio. El resto de la planta sigue operable; no convertimos todo el edificio en obra abierta.',
      },
      {
        question: '¿Hace falta licencia de actividad para reformar la oficina?',
        answer:
          'Depende del alcance y del uso actual. Acabados sin cambio relevante no es lo mismo que redistribuir aforo o uso. Lo contrastamos (consulta previa si hace falta) con la documentación del inmueble antes de proyectar.',
      },
      {
        question: '¿Incluís suelo técnico y falso techo registrable?',
        answer:
          'Sí cuando están en el brief. Se presupuestan como partidas propias con medidas reales; no van de regalo en un precio de “reforma de oficina” sin desglose.',
      },
    ],
  },

  // 2 ─ LOCALES-COMERCIALES-RETAIL
  {
    citySlug: 'barcelona',
    serviceSlug: 'locales-comerciales-retail',
    metaTitle: 'Reforma de locales comerciales en Barcelona | Reformix',
    metaDescription:
      'Reforma de locales y retail en Barcelona: distribución, escaparate e instalaciones con presupuesto cerrado. Factores de precio y descarga en calle densa.',
    intro: [
      'Reformamos locales comerciales y retail en Barcelona: flujo de venta, fachada, escaparate e instalaciones de uso comercial. No es una reforma doméstica — aforo, accesibilidad y horario de descarga condicionan el alcance.',
      'Quien abre o renueva un local necesita trámite de actividad y logística de calle clara. Contrastamos aforo y accesibilidad en visita; no asumimos extracción de cocina — eso pertenece a hostelería, no al retail puro.',
    ],
    workAreasIntro:
      'Distribución de venta, imagen de fachada e instalaciones comerciales en locales de Barcelona, adaptando el proyecto al brief de negocio y al inmueble real.',
    workAreas: [
      {
        heading: 'Distribución y flujo',
        body: 'Entrada, zona de producto, mostrador y almacén según el brief. Una tienda de ropa no comparte layout con una farmacia: el flujo de cliente manda el proyecto.',
      },
      {
        heading: 'Fachada y escaparate',
        body: 'Carpintería, rótulo, iluminación y accesibilidad desde la calle. Si toca fachada o vuelo del edificio, coordinamos con comunidad antes de pedir material.',
      },
      {
        heading: 'Instalaciones comerciales',
        body: 'Electricidad de caja, iluminación de producto, clima y seguridad. Tomas y cuadro se dimensionan al uso del local, no al estándar de un piso residencial.',
      },
    ],
    sectionsIntro:
      'El coste de reformar un local retail depende de los m², la fachada, el nivel de instalaciones y la logística de descarga en calle. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Interior de venta',
        body: 'M² de venta, tabiquería, iluminación y acabados. Sin tocar fachada el precio es distinto al de un escaparate nuevo completo.',
      },
      {
        heading: 'Fachada y rótulo',
        body: 'Carpintería, iluminación de escaparate y si hace falta acuerdo de comunidad. Pedido de fachada va tras verificar régimen del inmueble.',
      },
      {
        heading: 'Cambio de actividad',
        body: 'Aforo, accesibilidad y documentación del trámite. Lo contrastamos en visita; reformar primero y tramitar después puede obligar a rectificar obra.',
      },
      {
        heading: 'Descarga en calle',
        body: 'Franjas de carga, volumen de material y número de jornadas. En ejes densos la logística pesa tanto como la tabiquería del local.',
      },
    ],
    districts: barcelonaGeoDistricts('locales-comerciales-retail', {
      title: 'Tipologías de locales comerciales que sí cambian el planteamiento',
      intro:
        'Reformamos locales retail en toda Barcelona. Estas cuatro tipologías de eje y acceso de carga mandan la logística; en el resto contrastamos actividad y comunidad en la misma visita.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué partidas separáis en un local comercial?',
        answer:
          'Contamos m² útiles, si hay fachada/escaparate, instalaciones (luz, clima, seguridad) y logística de descarga. Tras ver el local te dejamos el desglose escrito, no un precio tipo de catálogo.',
      },
      {
        question: '¿Podéis acotar la obra a solo escaparate o mostrador?',
        answer:
          'Acotamos perímetro a fachada o zona de caja, protegemos el resto del local y cerramos acabados con el espacio usable. No abrimos obra en almacén ni trastienda si no está en el alcance.',
      },
      {
        question: '¿Cuándo basta un comunicat y cuándo hace falta licencia?',
        answer:
          'Depende del impacto y de si cambia el uso o el aforo. Un comunicat simplificado puede bastar en reformas de bajo impacto sin cambio de actividad; un cambio relevante suele exigir expediente completo. Lo verificamos antes de presupuestar.',
      },
      {
        question: '¿La reforma retail incluye extracción de cocina?',
        answer:
          'No por defecto. La extracción industrial es partida de hostelería. En retail presupuestamos distribución, fachada e instalaciones comerciales; si el local mezcla bar o obrador, lo aclaramos en visita y lo separamos en el alcance.',
      },
    ],
  },

  // 3 ─ RESTAURANTES-BARES
  {
    citySlug: 'barcelona',
    serviceSlug: 'restaurantes-bares',
    metaTitle: 'Reforma de restaurantes y bares en Barcelona | Reformix',
    metaDescription:
      'Reforma de restaurantes y bares en Barcelona: cocina, extracción, sala y presupuesto cerrado. Factores de precio y salida de humos contrastada en visita.',
    intro: [
      'Reformamos restaurantes y bares en Barcelona: cocina industrial con extracción, sala y barra, aseos de aforo y fachada si aplica. No es una cocina doméstica — caudal, trampilla de grasas y vecinos condicionan el precio.',
      'El conducto de extracción en trama densa es el primer punto a resolver. Sin salida viable aclarada en visita no cerramos el precio de la cocina; lo contrastamos antes de proyectar.',
    ],
    workAreasIntro:
      'Cocina con extracción, sala y barra, e instalaciones reglamentarias en locales de hostelería de Barcelona, adaptando el sistema al inmueble y al aforo previsto.',
    workAreas: [
      {
        heading: 'Cocina y extracción',
        body: 'Campana industrial, motor, conducto al exterior y trampilla de grasa. Potencia y recorrido se calculan tras ver la salida real del edificio, no sobre plano genérico.',
      },
      {
        heading: 'Sala, barra y acabados',
        body: 'Layout según aforo, barra, iluminación y pavimentos de uso intensivo. Acabados de fácil limpieza se fijan en el alcance antes de pedir material.',
      },
      {
        heading: 'Aseos e instalaciones',
        body: 'Aseos según aforo, fontanería de cocina, electricidad de hostelería y accesibilidad. Contrastamos aforo propuesto con el espacio real antes de presupuestar.',
      },
    ],
    sectionsIntro:
      'El coste de reformar un restaurante o bar depende de la extracción, los m² de sala, el nivel de instalaciones y el trámite de actividad. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Cocina industrial',
        body: 'Caudal, recorrido del conducto, trampilla y reposición de aire. Sin salida viable el precio de cocina no es comparable al de una reforma de sala sola.',
      },
      {
        heading: 'Sala y barra fija',
        body: 'Aforo, acabados de tráfico alto y mobiliario fijo. Una barra completa no se presupuesta como un cambio de pintura de paredes.',
      },
      {
        heading: 'Barra o terraza',
        body: 'Instalaciones puntuales, permisos de terraza si aplican y vecinos. Encargo menor en m² pero con trámite y horario propios.',
      },
      {
        heading: 'Trámite hostelero',
        body: 'Aforo, extracción documentada y aseos reglamentarios. Lo contrastamos (consulta previa si hace falta); no cerramos obra que luego haya que rectificar.',
      },
    ],
    districts: barcelonaGeoDistricts('restaurantes-bares', {
      title: 'Tipologías de restaurantes y bares que sí cambian el planteamiento',
      intro:
        'Reformamos hostelería en los diez distritos. Estas cuatro tipologías de extracción y vecinos son las que más cambian la viabilidad; en el resto visitamos igual antes de presupuestar cocina.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué hace distinto el presupuesto de un bar frente a una cocina doméstica?',
        answer:
          'Partimos de extracción viable, m² de cocina y sala, instalaciones de hostelería y acabados. Tras la visita desglosamos partidas; sin salida de humos clara no hay precio cerrado de cocina.',
      },
      {
        question: '¿Podéis reformar solo la barra o los aseos?',
        answer:
          'Acotamos el perímetro a esa zona, protegemos cocina o sala en uso si siguen abiertas, y cerramos con el local usable. Extracción y sala quedan fuera si no están en el alcance.',
      },
      {
        question: '¿Cómo resolvéis la salida de humos en finca densa?',
        answer:
          'Patio, shunt a cubierta o fachada trasera según el inmueble. La opción disponible se verifica en visita; sin recorrido viable no prometemos una cocina industrial operativa.',
      },
      {
        question: '¿Qué condiciona el trámite de actividad hostelera?',
        answer:
          'Aforo, extracción, aseos y accesibilidad suelen marcar el expediente. Lo contrastamos con el técnico competente antes de empezar obra; el alcance escrito recoge solo lo que aplica a tu local.',
      },
    ],
  },

  // 4 ─ CLINICAS-CENTROS-SANITARIOS
  {
    citySlug: 'barcelona',
    serviceSlug: 'clinicas-centros-sanitarios',
    metaTitle: 'Clínicas y centros sanitarios en Barcelona | Reformix',
    metaDescription:
      'Reforma de clínicas en Barcelona: revestimientos técnicos, instalaciones y circuitos con presupuesto cerrado. Factores de precio y requisitos en visita.',
    intro: [
      'Reformamos clínicas, consultas y centros sanitarios en Barcelona: dentistas, fisioterapia, podología o medicina estética. Frente a un local normal cambian los suelos y paredes lavables, el agua en cada box y los pasos entre sala de espera y consulta.',
      'Antes de proyectar necesitamos saber qué actividad hay en el local y qué técnico firma el expediente. Con eso cerramos materiales y distribución, y el presupuesto sale de ahí, no de un precio por m².',
    ],
    workAreasIntro:
      'Acabados lavables, agua y ventilación por box, y pasos de paciente y de personal en clínicas de Barcelona, según el tipo de consulta y el local.',
    workAreas: [
      {
        heading: 'Suelos y paredes lavables',
        body: 'Pavimento sin juntas abiertas, rodapié sanitario y paredes que aguanten la desinfección. Espera, box e instrumental no llevan el mismo acabado.',
      },
      {
        heading: 'Agua, desagües y aire',
        body: 'Lavabo en cada box con su ramal, agua caliente cercana y renovación de aire que no lleve olores a la espera. Se replantea sobre la planta del local.',
      },
      {
        heading: 'Pasos y accesibilidad',
        body: 'Puertas y pasillos con ancho para camilla o silla de ruedas, y entrada de paciente separada de la de personal cuando el uso lo pide.',
      },
    ],
    sectionsIntro:
      'El coste de reformar una clínica depende de los m², los revestimientos técnicos, el nivel de instalaciones y la segregación de circuitos. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Consulta individual',
        body: 'Un box, lavabo, ventilación y acabados técnicos. Menos m² que un centro completo, pero el material sanitario sigue mandando el precio.',
      },
      {
        heading: 'Varias consultas',
        body: 'Número de boxes, pasillos, espera y zona de instrumental. Más encuentros y más circuitos: el desglose lo deja visible.',
      },
      {
        heading: 'Zona húmeda técnica',
        body: 'Impermeabilización, sumideros y revestimientos de limpieza intensiva. No es comparable al precio de una sala de espera seca.',
      },
      {
        heading: 'Trámite y técnico',
        body: 'eActivitats del local, autorización del Departament de Salut si aplica y el proyecto firmado. Se aclara en visita, antes de pedir material — no sustituimos esos trámites.',
      },
    ],
    districts: barcelonaGeoDistricts('clinicas-centros-sanitarios', {
      title: 'Situaciones de local sanitario que cambian el planteamiento',
      intro:
        'Cubiertos los distritos. Estas cuatro situaciones (piso de oficina, bajo residencial, planta baja de bloque, acceso de pacientes) mandan el alcance; en el resto aplicamos la misma visita previa y el mismo presupuesto por partidas.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué incluye el presupuesto de reformar una clínica?',
        answer:
          'Medimos el local y listamos por partidas: tabiquería, suelos y paredes lavables, fontanería por box, ventilación y accesibilidad. Cada consulta va aparte para que decidas cuántas reformar a la vez.',
      },
      {
        question: '¿Se puede reformar una consulta sin cerrar la clínica?',
        answer:
          'Sí, si hay otra salida para los pacientes y el polvo se puede contener. Aislamos esa zona con un cerramiento provisional, mantenemos el resto en uso y fijamos con el centro las franjas de ruido.',
      },
      {
        question: '¿En qué se diferencia de reformar un baño de vivienda?',
        answer:
          'En el suelo continuo con rodapié sanitario, en paredes que resistan desinfectantes y en un lavabo por box. Los acabados se eligen por estancia: la espera no lleva lo mismo que el box de instrumental.',
      },
      {
        question: '¿Qué trámites suelen ir aparte de la obra?',
        answer:
          'eActivitats (actividad del local) y, si el centro es sanitario, la autorización del Departament de Salut. Nosotros ejecutamos conforme al proyecto de tu técnico y contrastamos esos hitos en visita — no emitimos la autorización.',
      },
    ],
  },

  // 5 ─ GIMNASIOS-CENTROS-DEPORTIVOS
  {
    citySlug: 'barcelona',
    serviceSlug: 'gimnasios-centros-deportivos',
    metaTitle: 'Gimnasios y centros deportivos en Barcelona | Reformix',
    metaDescription:
      'Reforma de gimnasios en Barcelona: pavimento técnico, ventilación y vestuarios con presupuesto cerrado. Cargas de forjado y vecinos contrastados en visita.',
    intro: [
      'Reformamos gimnasios y centros deportivos en Barcelona: pavimento técnico, ventilación de alta demanda, vestuarios y zona de máquinas. No es un local comercial estándar — forjado, impacto y aforo condicionan el precio.',
      'Antes de proyectar musculación verificamos capacidad del forjado e impacto hacia vecinos. Lo contrastamos en visita; no cerramos un layout de máquinas sobre un forjado desconocido.',
    ],
    workAreasIntro:
      'Pavimento técnico, ventilación y vestuarios en centros deportivos de Barcelona, adaptando el sistema a la tipología del inmueble y al aforo previsto.',
    workAreas: [
      {
        heading: 'Pavimento e impacto',
        body: 'Tarima flotante, parquet técnico o vinílico de alto tráfico según uso. Absorbe impacto de máquinas y reduce ruido hacia el piso inferior cuando hay vecinos.',
      },
      {
        heading: 'Ventilación de demanda',
        body: 'Renovaciones de aire superiores a un local retail. El sistema se dimensiona al aforo y al tipo de actividad: clase grupal y musculación no son iguales.',
      },
      {
        heading: 'Vestuarios y duchas',
        body: 'Duchas proporcionales al aforo, pavimento antideslizante y ventilación de zona húmeda. Impermeabilización y pendientes se tratan con rigor de obra húmeda comercial.',
      },
    ],
    sectionsIntro:
      'El coste de reformar un gimnasio depende del pavimento técnico, la ventilación, los vestuarios y la capacidad del forjado. Tras la visita desglosamos partidas por zona — no una tarifa genérica por m² de “centro deportivo”.',
    sections: [
      {
        heading: 'Zona de máquinas',
        body: 'Cargas puntuales, m² y tipo de pavimento flotante mandan el precio. Si el forjado no aguanta, hay que repartir equipos o reforzar — y eso cambia el alcance escrito.',
      },
      {
        heading: 'Sala de clases',
        body: 'Acústica, ventilación y acabados de alto tráfico pesan distinto que un pasillo de vestuarios. Una sala de spinning no se presupuesta como zona seca de circulación.',
      },
      {
        heading: 'Vestuarios húmedos',
        body: 'Número de duchas, impermeabilización y ventilación de zona húmeda van como partida propia frente a musculación seca.',
      },
      {
        heading: 'Aforo y actividad',
        body: 'Aforo, ventilación mínima, aislamiento hacia vecinos y, si aplica, Fitxa de accesibilidad. Contrastamos eActivitats y el plano funcional antes de cerrar distribución.',
      },
    ],
    districts: barcelonaGeoDistricts('gimnasios-centros-deportivos', {
      title: 'Tipologías de gimnasios que sí cambian el planteamiento',
      intro:
        'Cubiertos los distritos de Barcelona. Estas cuatro tipologías de forjado y ruido mandan el alcance; en el resto diagnosticamos impacto en la misma visita previa.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué hay que medir antes de presupuestar un gimnasio?',
        answer:
          'm² por zona, pavimento técnico, ventilación, vestuarios y si hay que verificar o reforzar forjado. Tras la visita desglosamos partidas; no hay tarifa única por metro.',
      },
      {
        question: '¿Cómo es un encargo por fases con el gimnasio abierto?',
        answer:
          'Liberamos zonas, mantenemos circulación segura de socios y cerramos cada fase usable antes de abrir la siguiente. El calendario se fija con la dirección del centro.',
      },
      {
        question: '¿Qué va primero: la actividad o el forjado?',
        answer:
          'El forjado es el primer filtro del layout de máquinas. Si la capacidad no encaja, lo documentamos y proponemos alternativa antes de pedir pavimento o abrir eActivitats sobre un plano inviable.',
      },
      {
        question: '¿El pavimento flotante es siempre obligatorio?',
        answer:
          'Depende de vecinos debajo y del expediente de actividad. En edificios con vivienda encima suele ser la solución habitual; lo contrastamos caso a caso, no como regla absoluta.',
      },
    ],
  },

  // 6 ─ HOTELES-ALOJAMIENTOS
  {
    citySlug: 'barcelona',
    serviceSlug: 'hoteles-alojamientos',
    metaTitle: 'Reforma de hoteles y alojamientos en Barcelona | Reformix',
    metaDescription:
      'Reforma de hoteles en Barcelona: habitaciones, acústica e instalaciones con presupuesto cerrado. Obras en servicio y requisitos contrastados en visita.',
    intro: [
      'Reformar un hotel en Barcelona con huéspedes dentro no es una reforma de piso a mayor escala: se libera planta a planta, se separan accesos de obra y de clientes, y el aislamiento entre habitaciones se decide con la tabiquería abierta — no después de los textiles.',
      'Antes de presupuestar fijamos qué plantas salen de servicio, el orden de fases y si hay cambio de categoría o aforo que pida proyecto. Sin ese marco, un “precio por habitación” engaña.',
    ],
    workAreasIntro:
      'Habitaciones, aislamiento entre unidades e instalaciones de baño y seguridad en hoteles de Barcelona, ejecutadas por plantas según la ocupación.',
    workAreas: [
      {
        heading: 'Habitaciones y pasillos',
        body: 'Suelo, paredes, carpintería y baño de cada unidad, más pasillos y recepción. Se empieza por una habitación piloto para validar materiales antes de repetir.',
      },
      {
        heading: 'Aislamiento entre habitaciones',
        body: 'Trasdosados y doble hoja entre unidades y hacia el pasillo, con puertas y sellados que no deshagan el trabajo. Se ejecuta con la tabiquería abierta.',
      },
      {
        heading: 'Baños e instalaciones',
        body: 'Fontanería por habitación, clima de bajo ruido, detección e iluminación de emergencia. Cada unidad lleva su esquema; no se copia el de una vivienda.',
      },
    ],
    sectionsIntro:
      'El coste de reformar un hotel depende del número de habitaciones, el nivel de acústica, las instalaciones y si la obra va en servicio. Desglosamos por planta o bloque tras medir una habitación piloto — no un “precio por habitación” genérico.',
    sections: [
      {
        heading: 'Habitación tipo',
        body: 'Suelo, paredes, baño e instalaciones por unidad. Multiplicar por planta da el orden de magnitud; el detalle sale de la habitación piloto medida.',
      },
      {
        heading: 'Planta completa',
        body: 'Número de unidades, pasillos y zonas comunes de esa planta. Liberar una planta entera cambia logística frente a habitaciones sueltas.',
      },
      {
        heading: 'Obra en servicio',
        body: 'Turnos, accesos de huéspedes y protección de zonas abiertas. Cada condición de calendario añade horas de coordinación.',
      },
      {
        heading: 'PEUAT, actividad y obra',
        body: 'Tipo de alojamiento, categoría, aforo y si hace falta informe PEUAT o eActivitats aparte de eObres. Con proyecto técnico se fijan valores de aislamiento; antes no damos cifras.',
      },
    ],
    districts: barcelonaGeoDistricts('hoteles-alojamientos', {
      title: 'Situaciones de alojamiento que cambian el planteamiento',
      intro:
        'Cubiertos los distritos. Estas cuatro situaciones (finca antigua, planta liberada, obra con huéspedes, cambio de categoría) mandan fases y accesos; en el resto aplicamos la misma visita previa y el mismo presupuesto por plantas.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Cómo se pone precio a una reforma por habitaciones?',
        answer:
          'Se mide una habitación piloto (acabados, baño, instalaciones) y se multiplica por unidades, sumando pasillos, zonas comunes y el coste de trabajar con el hotel abierto. El desglose queda por planta o bloque.',
      },
      {
        question: '¿Se puede reformar planta a planta con el hotel abierto?',
        answer:
          'Sí. Liberamos una planta o un bloque, reformamos y devolvemos las unidades a servicio antes de pasar a la siguiente. Los accesos de huéspedes y de obra van separados, y el plan lo cierra la dirección.',
      },
      {
        question: '¿Qué diferencia eObres, eActivitats y el PEUAT?',
        answer:
          'eObres mira el régimen de la obra; eActivitats el de la actividad del alojamiento; el informe PEUAT puede ser previo si hay implantación o ampliación de plazas. Nosotros ejecutamos conforme al proyecto y contrastamos esos hitos con tu técnico — no los sustituimos.',
      },
      {
        question: '¿Qué pesa más en el precio: el aislamiento o los acabados?',
        answer:
          'Depende del hotel. En finca antigua, aislar bien entre habitaciones suele mover más el presupuesto que renovar textiles y mobiliario. Tras medir ordenamos las partidas en el desglose.',
      },
    ],
  },
];
