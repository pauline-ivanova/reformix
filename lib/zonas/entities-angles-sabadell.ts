/**
 * Leaf-specific entity blurbs for Sabadell geo-service pages.
 * Keys must be ⊆ entity.relatedServices. Merged in entities-data.ts.
 */

export const SAB_ENTITY_ANGLES: Record<string, Record<string, string>> = {
  'sab-ajuntament-comunicacio-obres': {
    'reformas-integrales-pisos':
      'Antes de una integral en Sabadell contrastamos si la redistribución va por comunicació prèvia u otro régimen. Encajamos documentación y calendario al resultado — no empezamos derribos a ciegas.',
    'reformas-banos':
      'Un baño en el mismo perímetro suele ir por régimen menor; mover inodoro o ducha puede cambiar el trámite. Revisamos con el Ayuntamiento antes de romper alicatado.',
    'rehabilitacion-casas':
      'Fachada, cubierta o cambio estructural no se tratan como un piso interior: contrastamos el régimen y si hace falta técnico en la visita al solar.',
    'interiorismo-colaboracion':
      'Cuando ejecutamos un plano de estudio, acordamos quién aporta qué a la comunicació: Reformix alinea obra y plazos; el proyectista lo que corresponda a su firma.',
    'reformas-terrazas-balcones':
      'Cerramiento o cambio visible al exterior suele salir del régimen de un interior. Contrastamos viabilidad con el Ayuntamiento antes de presupuestar.',
    ventanas:
      'Sustituir huecos en el mismo perímetro no suele ser lo mismo que alterar fachada o volumen. Si la carpintería cambia la imagen del edificio, lo contrastamos antes del pedido.',
    'aislamiento-termico-acustico':
      'Trasdosar o forrar con aislamiento puede cambiar el alcance frente a un acabado superficial. Contrastamos si hace falta comunicació antes de forrar.',
    albanileria:
      'Rozas y derribos de albañilería se planifican con el régimen real: contrastamos comunicació prèvia cuando el alcance lo pide.',
    impermeabilizaciones:
      'Impermeabilizar terraza o cubierta puede salir del marco de un interior. Contrastamos documentación antes de levantar el solado.',
  },

  'sab-horarios-ruido-obras': {
    'reformas-integrales-pisos':
      'En una integral las demoliciones concentran el ruido: las acotamos a laborables (obra 8–21 h; maquinaria hasta 20 h) y al reglamento de la finca.',
    'reformas-banos':
      'Picar alicatado y forjar desagües es la fase ruidosa del baño. La calendarizamos en franjas laborales; el resto molesta menos a vecinos.',
    'reformas-salones':
      'Rozas e iluminación en el estar se hacen en franjas cortas dentro del horario de obra de Sabadell.',
    'reformas-habitaciones':
      'Lijado, rozas o montaje ruidoso en dormitorio se acotan a laborables para no alargar molestias en casa habitada.',
    'reformas-recibidores':
      'Obra de hall es corta pero suena en el portal. Concentramos demoliciones o solado en franjas que admita la comunidad.',
    'reformas-terrazas-balcones':
      'Trabajo exterior también tiene límite de ruido. Franjas laborales y protección de vecinos abajo van en el planning.',
    ventanas:
      'Retirada y montaje de carpintería generan picos de ruido y polvo: los acotamos al horario de obra de Sabadell.',
    'aislamiento-termico-acustico':
      'Corte de placa y atornillado de trasdosados se calendarizan en franjas laborales; el polvo fino no se improvisa.',
    albanileria:
      'Rozas y demoliciones se acotan al horario de obra ruidosa de Sabadell; el reglamento de finca puede ser más estricto.',
    pladur:
      'Corte y atornillado de pladur tienen picos de ruido: los metemos en franjas laborales y protegemos zonas comunes del polvo fino.',
    alicatado:
      'Picar y cortar cerámica se concentra en laborables; el resto (nivelación, junta) molesta menos.',
    'pintura-interior':
      'Lijado y preparación son el pico de ruido/polvo de una pintura. Los acotamos a franjas laborales.',
    'instalacion-papel-pintado':
      'Preparación de pared (lijado, masilla) molesta más que el tendido. Acotamos picos; el encolado es más silencioso.',
    carpinteria:
      'Corte y anclaje de carpintería se planifican dentro del horario de obra; avisamos a vecinos si hay portal compartido.',
    electricidad:
      'Rozas eléctricas son la fase ruidosa; el cableado y mecanismos molestan menos. Calendarizamos el pico.',
    impermeabilizaciones:
      'Levantar solado o membrana genera ruido exterior. Lo acotamos a laborables según la ordenanza.',
    'reformas-oficinas':
      'Obra en oficina con vecinos o locales contiguos: demoliciones en franjas laborales acordadas.',
    'locales-comerciales-retail':
      'Retail con obra diurna: maquinaria y derribos dentro del horario municipal y del centro comercial si aplica.',
    'restaurantes-bares':
      'Hostelería con vecinos arriba: picos de obra ruidosa en laborables, no en horario de servicio si se puede evitar.',
    'gimnasios-centros-deportivos':
      'Forjado y maquinaria de obra se calendarizan para no solapar con actividad del local ni con vecinos.',
    'hoteles-alojamientos':
      'En alojamiento ocupado, demoliciones se concentran en franjas que reduzcan molestias a huéspedes.',
    'clinicas-centros-sanitarios':
      'Obra en clínica o consulta: picos de ruido fuera de horarios de pacientes cuando es posible, siempre dentro de la ordenanza.',
    'calefaccion-climatizacion':
      'Taladro de fachada y arranque de unidades generan picos de ruido: los acotamos al horario de obra de Sabadell.',
    'interiorismo-colaboracion':
      'Cuando el plano del estudio incluye demoliciones, calendarizamos el ruido con la ordenanza y con la finca — no a mitad de montaje.',
  },

  'sab-punts-blaus': {
    'montaje-muebles-cocinas':
      'Cartón, porexpan y voluminosos del montaje no van al contenedor de barrio. Si el alcance incluye retirada, planificamos salida a Punts Blaus / gestor.',
    'reformas-integrales-pisos':
      'Runa de una integral no se deja en el portal: Punts Blaus admiten runes; pladur y uralitas no. La retirada se planifica con las demoliciones.',
    'reformas-banos':
      'Alicatado roto y escombro de baño salen del piso sin acumularse en el portal. Encaja con Punts Blaus fijos cuando el residuo es admisible.',
    'rehabilitacion-casas':
      'En casa unifamiliar el volumen de residuos suele ser mayor: contenedor o gestor según tipología; Punts Blaus para fracciones admitidas.',
    'reformas-habitaciones':
      'Suelo levantado, restos de armarios o embalaje de dormitorio: si el alcance incluye retirada, salen a Punts Blaus / gestor, no al contenedor del rellano.',
    'reformas-recibidores':
      'Demolición de solado o banco del hall genera runa corta pero visible en el portal: planificamos salida a deixalleria, no acumulación en zona común.',
    pladur:
      'Atención: Punts Blaus de Sabadell no admiten pladur. En el alcance fijamos saco/contenedor o gestor autorizado para recortes de placa.',
    albanileria:
      'Runa de albañilería: Punts Blaus admiten runes; planificamos contenedor si el volumen supera lo razonable para deixalleria.',
    alicatado:
      'Cerámica rota y restos de mortero salen del piso con la misma lógica de Punts Blaus / gestor, no al contenedor de barrio.',
    impermeabilizaciones:
      'Restos de membrana y solado levantado se planifican como residuos de obra, no como basura doméstica.',
    fontaneria:
      'Aparatos viejos y restos de obra de fontanería se retiran según lista municipal; voluminosos a Punt Blau si aplica.',
    'pintura-interior':
      'Botes, rodillos y restos de masilla no van al contenedor de barrio. Si el alcance incluye retirada, planificamos Punts Blaus / gestor según fracción.',
    'instalacion-papel-pintado':
      'Restos de papel, cola y embalaje del rollo se retiran con la misma lógica de deixalleria; no se dejan en el portal al terminar el tendido.',
    carpinteria:
      'Recortes de tablero y embalaje de herrajes: Punts Blaus admiten madera/voluminosos según lista; el alcance fija si sale con nosotros o con gestor.',
    'locales-comerciales-retail':
      'Reforma de local genera runa y embalaje: planificamos retirada con Punts Blaus o gestor según tipología y volumen.',
    'restaurantes-bares':
      'Derribo de cocina o barra genera residuos de obra: salida controlada en el alcance, no improvisada al portal.',
  },

  'sab-housing-valles': {
    'reformas-integrales-pisos':
      'En Sabadell mezclamos pisos de ensanche (Centre, Eixample) con tipologías más abiertas. Redistribuir implica qué se puede abrir y cómo entra material por portal y ascensor.',
    'rehabilitacion-casas':
      'Casas y adosados en el Vallès cambian andamio, acceso de camión y residuos frente a un piso. El solar manda el alcance exterior.',
    'reformas-banos':
      'Baños en finca antigua del Centre suelen compartir bajante e irregularidades; en casa unifamiliar el acceso de material es otro. El replanteo parte de eso.',
    'reformas-salones':
      'Estares a patio o a calle en trama densa limitan aperturas; en tipologías más abiertas del Vallès el forjado y la luz pesan distinto.',
    'reformas-habitaciones':
      'Dormitorio en finca del Centre (ascensor estrecho, vecinos) ≠ habitación en casa del Vallès: acceso de armarios y horario de obra se fijan según tipología visitada.',
    'reformas-recibidores':
      'Hall de finca densa con portal compartido vs entrada de casa: el perímetro de obra y la protección de zona común cambian el planteamiento del recibidor.',
    'interiorismo-colaboracion':
      'Ejecutar un plano de estudio en piso de ensanche no es lo mismo que en casa: acceso, residuos y tipología condicionan la secuencia.',
    'reformas-terrazas-balcones':
      'Balcón de piso vs terraza de casa: impermeabilización, barandilla y acceso de material cambian el planteamiento.',
    'aislamiento-termico-acustico':
      'Trasdosar fachada o medianera en piso de ensanche ≠ forrar en casa: el soporte y el acceso mandan el sistema.',
    impermeabilizaciones:
      'Terraza de piso vs cubierta de casa: acceso y responsabilidad del elemento mandan el planteamiento de lámina.',
    fontaneria:
      'Bajantes compartidos en finca antigua vs instalaciones de casa: el replanteo parte de la tipología visitada.',
    electricidad:
      'Rozas en finca compartida vs casa: el ruido y el acceso al cuadro se planifican según tipología visitada.',
    'calefaccion-climatizacion':
      'Unidad exterior en fachada de piso vs patio de casa del Vallès: el soporte, el acceso y el acuerdo de comunidad se cierran tras ver la tipología.',
    'pintura-interior':
      'Paredes de finca antigua (irregularidades, gotelé) vs vivienda más reciente: la preparación manda más que el color elegido.',
    'instalacion-papel-pintado':
      'Empapelar en piso de ensanche con molduras o boiserie ≠ pared lisa de casa: el soporte visitado fija metros y remates.',
    carpinteria:
      'Armario o puerta en finca con huecos descuadrados vs casa con forjado más regular: medimos el hueco real antes de fabricar.',
  },

  'sab-sede-logistics': {
    'montaje-muebles-cocinas':
      'Base en Sabadell: coordinamos visita, Click & Collect o domicilio y franja de carga desde aquí, sin depender de logística metropolitana lejana.',
    'reformas-integrales-pisos':
      'Desde nuestra sede en Sabadell planificamos acceso, contenedor y gremios en el municipio con rutas cortas — plazos más predecibles que una obra “desde fuera”.',
    'rehabilitacion-casas':
      'Andamio, runa y materiales de casa se coordinan desde Sabadell: el solar del Vallès entra en el calendario desde la primera visita.',
    'reformas-oficinas':
      'Obra en oficina del municipio: visita y logística salen de Sabadell con acceso y horarios acordados antes de demoler.',
    'locales-comerciales-retail':
      'Local comercial: carga de material y residuos se planifican con la sede local, no a mitad de obra.',
    'restaurantes-bares':
      'Cocina y extracción de un bar: carga de equipos y residuos se planifican desde la sede en Sabadell con franja acordada.',
    'clinicas-centros-sanitarios':
      'Obra en clínica del municipio: visita y carga se planifican desde la sede sin convoy metropolitano.',
    'gimnasios-centros-deportivos':
      'Pavimento y maquinaria de obra de un gimnasio: carga y residuos se planifican desde la sede local antes de demoler.',
    'hoteles-alojamientos':
      'Fases de habitaciones y zonas comunes: logística y acceso salen de la base en Sabadell con calendario acordado con el alojamiento.',
    'interiorismo-colaboracion':
      'Ejecutar el plano del estudio con sede en Sabadell: visitas conjuntas y franjas de carga locales, sin logística “desde fuera”.',
  },

  'sab-ikea': {
    'montaje-muebles-cocinas':
      'Tras tu compra o Click & Collect en IKEA Sabadell (Via), montamos módulos y anclamos con alcance escrito: piezas, herrajes y retirada de embalaje.',
    'reformas-cocinas':
      'Si la cocina nueva viene de IKEA Sabadell, coordinamos entrega con el derribo y la fontanería/electricidad del alcance — no solo el montaje de cajones.',
  },

  'sab-conforama': {
    'montaje-muebles-cocinas':
      'Tras compra en Conforama Sabadell (Via), montamos sofás, dormitorios o cocinas del cliente con anclajes seguros y piso recogido si está en el alcance.',
    'reformas-cocinas':
      'Si el mobiliario de cocina llega de Conforama, alineamos montaje con obra húmeda y tomas; el catálogo no sustituye la visita al piso.',
  },

  'sab-leroy-merlin': {
    'montaje-muebles-cocinas':
      'Material o módulos de Leroy Merlin Sabadell (Via): coordinamos recogida/entrega con el día de montaje y anclajes según soporte real.',
    'reformas-cocinas':
      'Si compras en Leroy Merlin Sabadell, el derribo y las instalaciones se planifican con la llegada del material — sin stock improvisado en el portal.',
    'reformas-banos':
      'Sanitarios y revestimientos de Leroy Merlin Sabadell entran en el alcance con medidas del baño real, no solo con ficha de tienda.',
    'pintura-interior':
      'Pintura y preparación: si el material sale de Leroy Merlin Sabadell, fijamos litros y acabado tras ver el soporte en visita.',
    alicatado:
      'Cerámica y mortero de Leroy Merlin Sabadell se presupuestan con m² medidos y estado del soporte — no por “baño tipo”.',
    pladur:
      'Placa y perfiles de Leroy Merlin Sabadell: el sistema se cierra tras medir el piso; la tienda no define el tipo de placa hidrófuga.',
    'reformas-salones':
      'Suelos o acabados comprados en Leroy Merlin Sabadell se montan tras comprobar forjado y acceso al estar.',
    'reformas-recibidores':
      'Armario o solado de hall desde Leroy Merlin: medimos el hueco del portal real antes de pedir.',
    'reformas-habitaciones':
      'Acabados o armarios de dormitorio comprados en Leroy Merlin Sabadell se montan tras medir el hueco real.',
    'instalacion-papel-pintado':
      'Papel y cola de Leroy Merlin Sabadell: metros y soporte se cierran en visita; la tienda no sustituye el estado de la pared.',
    albanileria:
      'Materiales de albañilería locales: la logística desde Via Sabadell se alinea al día de rozas, no al revés.',
    carpinteria:
      'Tableros y herrajes de Leroy Merlin Sabadell se cortan/montan según hueco medido en el piso.',
    electricidad:
      'Mecanismos o cableado de Leroy Merlin Sabadell: instalamos según el cuadro real del piso, no solo según el ticket.',
    ventanas:
      'Complementos de sellado o bricolaje de Via no sustituyen la carpintería a medida; si aportas material, medimos el hueco igual.',
    'calefaccion-climatizacion':
      'Accesorios de clima de Leroy Merlin Sabadell: la máquina y la ubicación exterior se cierran en visita.',
    impermeabilizaciones:
      'Láminas o morteros de tienda: el sistema lo fija el diagnóstico de cubierta/terraza, no el lineal del hiper.',
    'locales-comerciales-retail':
      'Acabados o equipamiento de Leroy Merlin para un local: se montan tras medir el local real y el acceso de carga.',
    'gimnasios-centros-deportivos':
      'Pavimento técnico, espejos o acabados de Via Sabadell: se montan tras medir forjado y acceso del centro — el ticket no define el sistema.',
    'hoteles-alojamientos':
      'Acabados de habitación o pasillo comprados en Leroy Merlin Sabadell se ejecutan tras la habitación piloto medida, no por catálogo.',
    fontaneria:
      'Grifería o tubería de Leroy Merlin Sabadell: Reformix diagnostica el ramal real; el ticket no sustituye el replanteo.',
  },

  'sab-comunicacio-activitat': {
    'reformas-oficinas':
      'Oficina con cambio de uso o de instalaciones: la comunicació d’activitat es un hito aparte de la obra. Encajamos ambos en el planning.',
    'locales-comerciales-retail':
      'Retail: la actividad se comunica al Ayuntamiento según epígrafe (a menudo tras las obras). No mezclamos ese trámite con el derribo del local.',
    'restaurantes-bares':
      'Hostelería: cocina y extracción pesan en la actividad. Contrastamos documentación de inicio de actividad con el alcance de obra.',
    'clinicas-centros-sanitarios':
      'Consulta o clínica puede sumar requisitos sanitarios a la comunicació d’activitat. La obra se alinea a ese marco; no la sustituye.',
    'gimnasios-centros-deportivos':
      'Gimnasio con público y cargas: la actividad y la obra se miran juntas. Fijamos el hito de comunicació aparte del forjado.',
    'hoteles-alojamientos':
      'Alojamiento: actividad turística / comunicació aplicable ≠ reforma de habitaciones. Separaremos hitos en el calendario.',
  },
};
