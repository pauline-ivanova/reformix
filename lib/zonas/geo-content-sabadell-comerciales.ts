/**
 * Geo-service landing copy for Sabadell — servicios comerciales (phase E3).
 * 6 leaf services: reformas-oficinas · locales-comerciales-retail ·
 * restaurantes-bares · clinicas-centros-sanitarios ·
 * gimnasios-centros-deportivos · hoteles-alojamientos
 *
 * No districts block: Sabadell has no 10-district grid; copy stays on
 * municipal régimen (comunicació prèvia), Punts Blaus and Vallès building stock.
 */
import type { GeoPageContent } from './types';

export const GEO_PAGE_CONTENT_SABADELL_COMERCIALES: GeoPageContent[] = [
  // 1 ─ REFORMAS-OFICINAS
  {
    citySlug: 'sabadell',
    serviceSlug: 'reformas-oficinas',
    metaTitle: 'Reforma de oficinas en Sabadell | Presupuesto | Reformix',
    metaDescription:
      'Reforma de oficinas en Sabadell: distribución, instalaciones y acabados con presupuesto desglosado. Obra por fases y trámite municipal contrastado en visita.',
    intro: [
      'Reformamos oficinas en Sabadell y el Vallès: redistribuir una planta, ordenar el cableado o renovar acabados de trabajo. Primero medimos el espacio y dejamos por escrito qué entra y qué queda fuera, antes de mover nada.',
      'Si el equipo sigue trabajando durante la obra, hace falta planificar zonas, accesos y franjas de ruido. Tenemos sede en Sabadell, así que la visita y la logística de carga se organizan con rutas cortas.',
    ],
    workAreasIntro:
      'Qué hacemos en oficinas y despachos de Sabadell: la planta se reparte, se cablea y se acaba según cómo trabaja el equipo, no según un modelo de vivienda.',
    workAreas: [
      {
        heading: 'Planta y puestos',
        body: 'Abrir una sala diáfana o cerrar despachos y salas de reunión. En edificios antiguos confirmamos qué tabique es de carga antes del primer derribo.',
      },
      {
        heading: 'Luz y cableado',
        body: 'Cuadro, líneas, tomas por puesto y canalización de red. Se calcula según el número de equipos, no según los enchufes de un piso.',
      },
      {
        heading: 'Techos y suelos',
        body: 'Falso techo registrable, suelo de uso intenso y pintura lavable. Se eligen antes del pedido para no cambiar partidas con la obra empezada.',
      },
    ],
    sectionsIntro:
      'El coste de reformar una oficina depende de los m², de cuánto se redistribuye y de si se puede parar la actividad. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Planta completa',
        body: 'Metros útiles, altura libre, derribo previo y número de puestos. Una planta vacía y una con mobiliario en uso no se presupuestan igual.',
      },
      {
        heading: 'Despacho o suite',
        body: 'Las particiones ligeras, los puntos de red y el acabado. Hay menos m², pero el acceso y el horario cuentan más si el edificio mezcla vivienda y despacho.',
      },
      {
        heading: 'Oficina abierta',
        body: 'Las zonas que deben seguir operativas, el acceso de obra separado y la franja de ruido. Cada fase suma logística y queda escrita en el presupuesto.',
      },
      {
        heading: 'Trámite municipal',
        body: 'Si la reforma se queda en acabados o si cambia distribución, uso o instalaciones. Lo contrastamos con el Ayuntamiento (comunicació prèvia u otro régimen) y lo planificamos en el alcance.',
      },
    ],
    faq: [
      {
        question: '¿Qué debería incluir un presupuesto de oficina para poder comparar?',
        answer:
          'Contamos m², cuánto se redistribuye, electricidad y datos, techos y suelos, y si la obra va por fases. Tras la visita recibes partidas desglosadas por escrito, no un precio por metro genérico.',
      },
      {
        question: '¿Podéis reformar solo una sala o un despacho?',
        answer:
          'Sí. Acotamos el perímetro a esa zona, protegemos el resto de la planta y cerramos con el espacio listo para usar. Lo que no está en el alcance escrito queda fuera de la obra.',
      },
      {
        question: '¿Se puede trabajar con la oficina abierta?',
        answer:
          'Casi siempre con fases: zonas independientes, acceso de obra aparte y ruido en franjas acordadas con quien lleva el espacio. El calendario se cierra antes de empezar.',
      },
      {
        question: '¿Hace falta algún trámite en el Ayuntamiento?',
        answer:
          'Depende del alcance. Renovar acabados no es lo mismo que mover tabiques o tocar instalaciones. Contrastamos el régimen que corresponde (comunicació prèvia u otro) con la documentación del edificio antes de proyectar.',
      },
    ],
  },

  // 2 ─ LOCALES-COMERCIALES-RETAIL
  {
    citySlug: 'sabadell',
    serviceSlug: 'locales-comerciales-retail',
    metaTitle: 'Reforma de locales comerciales en Sabadell | Reformix',
    metaDescription:
      'Reforma de locales y tiendas en Sabadell: distribución, fachada e instalaciones con presupuesto desglosado. Trámite municipal y retirada de obra planificados.',
    intro: [
      'Reformamos locales comerciales y tiendas en Sabadell: la distribución de venta, el escaparate y las instalaciones del negocio. Es obra de uso comercial, no de vivienda, y el alcance sale del brief del comercio.',
      'Antes de abrir o renovar conviene tener claro qué documentación pide el Ayuntamiento y cómo entra y sale el material. Lo contrastamos en la visita y lo dejamos en el alcance; tampoco damos por hecha una extracción de humos que un comercio puro no necesita.',
    ],
    workAreasIntro:
      'Qué hacemos en locales de Sabadell: ordenamos la zona de venta, cuidamos la imagen desde la calle y adaptamos las instalaciones a un negocio abierto al público.',
    workAreas: [
      {
        heading: 'Zona de venta y almacén',
        body: 'En bajos del Centre o naves del Vallès trazamos recorrido de cliente, mostrador y trastienda según el brief del comercio. El layout sale de la visita al local, no de un plano tipo de retail.',
      },
      {
        heading: 'Fachada y escaparate',
        body: 'Carpintería, rótulo e iluminación se cierran tras ver la calle y el edificio. Si el cambio afecta a la comunidad de vecinos, lo contrastamos antes de fabricar — con sede en Sabadell volvemos al bajo si hace falta.',
      },
      {
        heading: 'Luz, clima y seguridad',
        body: 'Cuadro, iluminación de producto, clima y alarma se dimensionan al aforo y al horario del negocio. La carga de material y la runa se planifican con Punts Blaus o gestor desde el alcance, no al final.',
      },
    ],
    sectionsIntro:
      'El coste de reformar un local depende de los m² de venta, de si se toca la fachada y del nivel de instalaciones. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Interior sin fachada',
        body: 'M² de venta, tabiquería, iluminación y acabados. Sin tocar la calle, el presupuesto es otro que con un escaparate nuevo completo.',
      },
      {
        heading: 'Imagen exterior',
        body: 'Carpintería, rótulo, luz de escaparate y si hace falta acuerdo de comunidad. El pedido va después de revisar qué se puede cambiar en el edificio.',
      },
      {
        heading: 'Nueva actividad',
        body: 'Aforo, accesibilidad y documentación municipal. Lo contrastamos en la visita, porque reformar primero y tramitar después puede obligar a rehacer obra.',
      },
      {
        heading: 'Residuos de obra',
        body: 'Escombros, embalajes y voluminosos. Planificamos la salida con contenedor o gestor, o con los Punts Blaus (deixalleries municipales) cuando el residuo es admisible, en vez de dejarlo para el final.',
      },
    ],
    faq: [
      {
        question: '¿Qué partidas separáis en un local comercial?',
        answer:
          'Contamos m² de venta, si hay fachada o escaparate, instalaciones y la logística de carga y residuos. Con la visita hecha recibes el desglose escrito, sin precio tipo de catálogo.',
      },
      {
        question: '¿Hacéis un encargo puntual, solo escaparate o mostrador?',
        answer:
          'Sí. Limitamos la obra a la fachada o a la zona de caja, protegemos el resto del local y entregamos el acabado listo para usar. No abrimos el almacén si no está en el alcance.',
      },
      {
        question: '¿Qué trámite pide el Ayuntamiento para reformar un local?',
        answer:
          'Depende de si cambia la actividad, el aforo o solo el interior. Contrastamos con el Ayuntamiento si basta una comunicació prèvia u otro régimen, y lo planificamos antes de demoler. No damos la licencia por hecha.',
      },
      {
        question: '¿La reforma de una tienda incluye extracción de humos?',
        answer:
          'No por defecto. La extracción es propia de hostelería. En una tienda presupuestamos distribución, fachada e instalaciones comerciales; si el local suma obrador o barra, lo vemos en la visita y lo separamos.',
      },
    ],
  },

// 3 ─ RESTAURANTES-BARES
  {
    citySlug: 'sabadell',
    serviceSlug: 'restaurantes-bares',
    metaTitle: 'Reforma de restaurantes y bares en Sabadell | Reformix',
    metaDescription:
      'Reforma de bares y restaurantes en Sabadell: cocina, sala y salida de humos con presupuesto desglosado. Viabilidad in situ y escombros planificados.',
    intro: [
      'Reformamos bares, cafeterías y restaurantes de Sabadell, desde el bar de menú de barrio hasta un local con cocina completa. Una cocina profesional no se parece a la de una casa: el aforo, la salida de humos y los vecinos de los pisos de arriba pesan más en el presupuesto que el mobiliario.',
      'En la primera visita miramos hacia arriba: patio, cubierta o fachada trasera deciden si la cocina es viable. Con sede en Sabadell volvemos al local las veces que haga falta antes de cerrar precio, y comprobamos con el Ayuntamiento de Sabadell qué documentación pide la reforma.',
    ],
    workAreasIntro:
      'Qué hacemos en bares y restaurantes de Sabadell: la cocina con su conducto, la sala con la barra y los servicios que aguantan el día a día del local.',
    workAreas: [
      {
        heading: 'Cocina y conducto',
        body: 'Campana, motor, filtros de grasa y recorrido hasta la cubierta o el patio. Dimensionamos tras ver por dónde puede subir el conducto en ese edificio, no sobre un plano tipo.',
      },
      {
        heading: 'Sala y barra',
        body: 'Distribución según las mesas que caben, la altura de la barra y la iluminación. Suelos y paramentos fáciles de limpiar se eligen antes del pedido para no rehacer partidas.',
      },
      {
        heading: 'Aseos y agua',
        body: 'Aseos acordes al aforo, desagües de cocina con separador de grasas y electricidad de hostelería. Medimos el local antes de confirmar cuántas mesas admite.',
      },
    ],
    sectionsIntro:
      'El coste de reformar un bar o un restaurante depende de si hay salida de humos viable, de los m² de sala y de lo que pida el uso del local. Tras ver el bajo o la nave desglosamos partidas — no un paquete cerrado de hostelería.',
    sections: [
      {
        heading: 'Cocina con humos',
        body: 'El diámetro del conducto, los metros hasta la cubierta y el aire de reposición. Si el edificio no deja subir, la cocina se replantea antes de hablar de precio.',
      },
      {
        heading: 'Bar sin cocina',
        body: 'La barra, los suelos, la iluminación y los aseos. Sin cocina de fuego el alcance es más corto, aunque el local siga necesitando su documentación.',
      },
      {
        heading: 'Papeles del local',
        body: 'El aforo, la extracción y los aseos que pida el uso. Lo contrastamos con el Ayuntamiento de Sabadell y lo fijamos en el alcance para no rectificar obra ya hecha.',
      },
      {
        heading: 'Vecinos y escombros',
        body: 'Las franjas laborales que admite la ciudad, los vecinos de arriba y la salida de escombros. Contenedor o gestor, y Punt Blau solo para lo admisible.',
      },
    ],
    faq: [
      {
        question: '¿Qué entra en el presupuesto de un bar o un restaurante?',
        answer:
          'Salida de humos, m² de cocina y de sala, aseos, instalaciones y acabados, cada uno en su partida. Si el conducto no tiene un recorrido claro, no cerramos el precio de la cocina hasta resolverlo.',
      },
      {
        question: '¿Podéis reformar solo la barra o los aseos?',
        answer:
          'Sí. Acotamos la obra a esa zona, protegemos lo que siga abierto y entregamos el local utilizable. Cocina y sala quedan fuera si no entran en el alcance escrito.',
      },
      {
        question: '¿Y si el edificio no tiene dónde sacar los humos?',
        answer:
          'Miramos patio, cubierta o fachada trasera durante la visita. Si no hay recorrido viable, te lo decimos antes de presupuestar, en lugar de venderte una cocina que luego no se pueda encender.',
      },
      {
        question: '¿Quién se ocupa de la documentación de un bar o restaurante?',
        answer:
          'Nosotros ejecutamos la obra; la licencia de actividad la tramita tu técnico o gestor. Contrastamos con el Ayuntamiento de Sabadell si el aforo, la extracción o los aseos piden comunicació prèvia, y lo recogemos en el alcance antes de empezar.',
      },
    ],
  },

  // 4 ─ CLINICAS-CENTROS-SANITARIOS
  {
    citySlug: 'sabadell',
    serviceSlug: 'clinicas-centros-sanitarios',
    metaTitle: 'Reforma de clínicas y centros sanitarios en Sabadell | Reformix',
    metaDescription:
      'Reforma de clínicas en Sabadell: revestimientos, agua, ventilación y recorridos con presupuesto desglosado. Obra en pisos y bajos con comunidad vecina.',
    intro: [
      'Reformamos consultas, clínicas dentales, centros de fisioterapia y otros espacios sanitarios de Sabadell. El material cambia respecto a una vivienda: suelos y paredes que se desinfectan sin deteriorarse, un lavabo en cada box y una ventilación pensada para quien pasa horas dentro.',
      'Muchas consultas ocupan un piso o un bajo dentro de un edificio de viviendas, y ahí la comunidad y el calendario de ruido municipal cuentan tanto como el material. Vemos el local desde nuestra sede en Sabadell, revisamos con el Ayuntamiento el régimen de la obra y dejamos con tu técnico los requisitos sanitarios del uso.',
    ],
    workAreasIntro:
      'Qué hacemos en clínicas de Sabadell: acabados que aguantan la limpieza, agua y aire en cada consulta y recorridos pensados para quien entra y para quien trabaja.',
    workAreas: [
      {
        heading: 'Suelos y paredes',
        body: 'Revestimientos poco porosos, juntas que soportan desinfectantes y encuentros sin esquinas donde se acumule suciedad. La recepción y la sala de esterilización no llevan el mismo acabado.',
      },
      {
        heading: 'Lavabos y ventilación',
        body: 'Lavabo con agua caliente en cada box y renovación de aire acorde con las horas de uso. No se traslada el esquema de un baño de piso.',
      },
      {
        heading: 'Puertas y recorridos',
        body: 'Puertas con paso suficiente, acceso para silla de ruedas y, si el centro lo pide, entrada de pacientes separada de la de material. Se fija antes de levantar tabiques.',
      },
    ],
    sectionsIntro:
      'El coste de reformar una consulta o una clínica depende de cuántos boxes tenga, de lo técnico que sea el acabado y de cómo se accede al local. Tras medir el espacio desglosamos partidas — no una tarifa por box.',
    sections: [
      {
        heading: 'Box individual',
        body: 'El lavabo, la ventilación y el revestimiento de esa sala. Son pocos metros, pero el material sanitario pesa más que la superficie.',
      },
      {
        heading: 'Centro con boxes',
        body: 'El número de salas, el pasillo, la recepción y la zona de instrumental. Cada box añade lavabo y puntos de agua, y el desglose los muestra por separado.',
      },
      {
        heading: 'Zona de limpieza',
        body: 'La impermeabilización, el sumidero y el revestimiento hasta el techo. Se presupuesta aparte de una sala de espera, que es una zona seca.',
      },
      {
        heading: 'Acceso y vecinos',
        body: 'El ascensor o la escalera para subir material, la comunidad y el horario. Una consulta en un piso se organiza distinto que un bajo a pie de calle.',
      },
    ],
    faq: [
      {
        question: '¿Qué incluye el presupuesto de reformar una clínica?',
        answer:
          'Revestimientos técnicos, agua, ventilación y el número de consultas, cada cosa en su partida. Tras ver el local recibes el desglose por escrito, no un precio por metro.',
      },
      {
        question: '¿Se puede reformar una consulta sin cerrar el resto del centro?',
        answer:
          'Sí. Aislamos esa sala, mantenemos el paso de pacientes por otro recorrido y la entregamos lista para reabrir. Lo que no esté en el alcance escrito queda fuera.',
      },
      {
        question: '¿Qué materiales cambian respecto a una vivienda?',
        answer:
          'Suelos y paredes poco porosos, juntas que aguantan la desinfección y techos que se limpian bien. Se eligen por sala: la espera no lleva lo mismo que la zona de lavado.',
      },
      {
        question: '¿Hace falta un técnico para abrir la clínica?',
        answer:
          'Lo habitual es que sí. Nosotros ejecutamos la obra y nos coordinamos con el técnico que designes; el expediente de actividad no lo tramitamos nosotros. La comunicació prèvia de la obra la contrastamos con el Ayuntamiento de Sabadell.',
      },
    ],
  },

  // 5 ─ GIMNASIOS-CENTROS-DEPORTIVOS
  {
    citySlug: 'sabadell',
    serviceSlug: 'gimnasios-centros-deportivos',
    metaTitle: 'Reforma de gimnasios y centros deportivos en Sabadell | Reformix',
    metaDescription:
      'Reforma de gimnasios en Sabadell: suelo técnico, ventilación y vestuarios con presupuesto desglosado. Naves y bajos del Vallès; forjado y vecinos en visita.',
    intro: [
      'Reformamos gimnasios, boxes de crossfit, estudios de yoga y centros deportivos en Sabadell. Mandan el suelo, el aire y los vestuarios más que la decoración, y el peso de las máquinas se estudia antes de dibujar la sala.',
      'Lo que más cambia el proyecto es qué hay encima y debajo: en una nave diáfana sobra altura y falta aire; en un bajo con viviendas, el impacto de las pesas y las horas de obra las decide el vecino. Lo medimos en visita y contrastamos con el Ayuntamiento qué trámite pide la obra antes de cerrar la distribución.',
    ],
    workAreasIntro:
      'Qué hacemos en gimnasios de Sabadell: un suelo que aguante carga e impacto, aire que se renueva con la sala llena y vestuarios para un uso diario.',
    workAreas: [
      {
        heading: 'Suelo técnico',
        body: 'Caucho, tarima flotante o vinílico de alto tránsito según se levante peso o se salte. La capa inferior amortigua el impacto y baja el ruido que llega al vecino.',
      },
      {
        heading: 'Aire de la sala',
        body: 'Más caudal de renovación que en una tienda. Se calcula con el aforo y las clases: una sala de ciclo indoor no pide lo mismo que una de pesas.',
      },
      {
        heading: 'Duchas y taquillas',
        body: 'Duchas según aforo, suelo antideslizante y extracción en la zona húmeda. Impermeabilización y pendientes se tratan como obra húmeda de uso público.',
      },
    ],
    sectionsIntro:
      'El coste de reformar un gimnasio depende de lo que aguante el forjado, del suelo técnico y de cómo se ventilan sala y vestuarios. Tras medir el local desglosamos por zona — no una tarifa por m² de centro deportivo.',
    sections: [
      {
        heading: 'Peso y forjado',
        body: 'Cargas puntuales de las máquinas y metros de sala. Si el forjado no las admite, se reparten equipos o se refuerza, y el precio cambia.',
      },
      {
        heading: 'Nave diáfana',
        body: 'Altura libre, superficie a ventilar y eco de la sala. Sin vivienda encima el aislamiento pesa menos, pero climatizar un volumen grande suma.',
      },
      {
        heading: 'Bajo con vecinos',
        body: 'Losa flotante, aislamiento hacia el piso de arriba y horas en que se puede hacer ruido. El vecino condiciona tanto el suelo como el calendario.',
      },
      {
        heading: 'Zona vestuarios',
        body: 'Número de duchas, impermeabilización y extracción. Es una partida propia, aparte de la sala de máquinas.',
      },
    ],
    faq: [
      {
        question: '¿De qué depende el presupuesto de un box o un gimnasio?',
        answer:
          'De los m², el suelo técnico, la ventilación, los vestuarios y si hay que comprobar o reforzar el forjado. Tras la visita desglosamos las partidas; no hay tarifa por metro de centro deportivo.',
      },
      {
        question: '¿Puedo mantener las clases mientras se reforma?',
        answer:
          'Sí. Se libera una zona, se mantiene un paso seguro para los socios y se cierra cada fase antes de abrir la siguiente. El calendario lo acordamos con la dirección del centro.',
      },
      {
        question: '¿Se comprueba el forjado antes de colocar las máquinas?',
        answer:
          'Es lo primero del diseño de la sala. Si la capacidad no encaja con las cargas previstas, lo dejamos documentado y proponemos otra distribución antes de pedir el suelo.',
      },
      {
        question: '¿Todo gimnasio necesita losa flotante?',
        answer:
          'No. Depende de si hay vivienda debajo o al lado y de lo que pida la documentación del local; en una nave aislada puede bastar un suelo técnico sin capa flotante. Se decide caso por caso.',
      },
    ],
  },

  // 6 ─ HOTELES-ALOJAMIENTOS
  {
    citySlug: 'sabadell',
    serviceSlug: 'hoteles-alojamientos',
    metaTitle: 'Reforma de hoteles y alojamientos en Sabadell | Reformix',
    metaDescription:
      'Reforma de hoteles y hostales en Sabadell: habitaciones, acústica e instalaciones con presupuesto desglosado. Obra por plantas con el alojamiento abierto.',
    intro: [
      'Reformamos hoteles, hostales y pensiones en Sabadell por plantas: se libera un bloque de habitaciones, se aísla entre cuartos con la tabiquería abierta y se devuelven unidades a servicio antes de pasar a la siguiente. No es una reforma de piso a mayor escala.',
      'Lo que marca el plan es la ocupación: cada habitación parada es ingreso perdido, y si el alojamiento comparte edificio con viviendas o locales, el ruido de obra se pacta con los vecinos. Cerramos el calendario con la dirección y fijamos qué documentación de actividad u obras acompaña al alcance; sin ese marco, un precio “por habitación” engaña.',
    ],
    workAreasIntro:
      'Qué hacemos en alojamientos de Sabadell: habitaciones y zonas comunes, aislamiento entre unidades e instalaciones renovadas sin parar el servicio más de lo necesario.',
    workAreas: [
      {
        heading: 'Habitaciones y pasillos',
        body: 'Se reforman cuartos, pasillos, recepción y zonas de servicio. La categoría marca los materiales y cuántas unidades se hacen en cada fase.',
      },
      {
        heading: 'Sonido entre cuartos',
        body: 'Aislamiento entre habitaciones y hacia el pasillo. Se proyecta antes de cerrar tabiques; añadido al final rinde mucho menos.',
      },
      {
        heading: 'Agua, aire y seguridad',
        body: 'Fontanería en cada baño, climatización silenciosa, detección y luz de emergencia según el brief. No se traslada el esquema de un piso de vivienda.',
      },
    ],
    sectionsIntro:
      'El coste de reformar un hotel o un hostal depende de cuántas habitaciones se renuevan, de cuánto aislamiento acústico pide la categoría y de si hay huéspedes durante la obra. Desglosamos por planta sobre el plan de ocupación — no un precio fijo por habitación.',
    sections: [
      {
        heading: 'Habitación piloto',
        body: 'Suelo, paredes, baño e instalaciones de un cuarto. Se mide una habitación piloto y se multiplica por unidades, con el ajuste de cada caso.',
      },
      {
        heading: 'Planta liberada',
        body: 'Unidades por planta, pasillo y zonas comunes. Cerrar una planta entera se presupuesta distinto que reformar cuartos sueltos.',
      },
      {
        heading: 'Con huéspedes',
        body: 'Turnos, entrada de huéspedes y protección de lo que sigue abierto. Cada restricción del calendario se anota y se refleja en el presupuesto.',
      },
      {
        heading: 'Categoría y papeles',
        body: 'Aislamiento que pida la categoría, acabados y documentación municipal. No damos cifras de aislamiento sin proyecto técnico: las contrastamos antes de cerrar obra.',
      },
    ],
    faq: [
      {
        question: '¿Cómo se pone precio a una reforma por habitaciones?',
        answer:
          'Se parte de una habitación piloto (acabados, baño, instalaciones), se multiplica por las unidades y se suman acústica y logística. Tras la visita desglosamos por planta, sin precio fijo por habitación.',
      },
      {
        question: '¿Puedo seguir alojando mientras se reforma?',
        answer:
          'Sí, planta a planta: se libera una, se reforma y se devuelve al servicio antes de pasar a la siguiente. Los accesos de huéspedes y de obra quedan separados, y el plan lo cierra la dirección.',
      },
      {
        question: '¿Quién tramita la licencia de actividad del alojamiento?',
        answer:
          'No la tramitamos nosotros: suele requerir un técnico competente y un proyecto firmado. Ejecutamos la obra según ese proyecto y nos coordinamos con él; lo aclaramos en la visita.',
      },
      {
        question: '¿Dónde se va más presupuesto en un hostal antiguo?',
        answer:
          'Depende del brief. En un edificio antiguo el aislamiento entre habitaciones suele mover más el presupuesto que cambiar acabados. Tras medir, ordenamos las partidas en el desglose.',
      },
    ],
  },
];
