/**
 * Extra BCN leaf angles for técnicos + comerciales geo (E2 wave).
 * Merged into BCN_ENTITY_ANGLES — keys must stay ⊆ relatedServices.
 */
export const BCN_ENTITY_ANGLES_E2: Record<string, Record<string, string>> = {
  'bcn-ajuntament-eobres': {
    ventanas:
      'Cambio de carpintería de fachada puede pedir régimen distinto al de un interior. La consulta previa aclara si hace falta comunicat o acuerdo de comunidad antes del pedido a fábrica.',
    'aislamiento-termico-acustico':
      'Trasdosado interior suele ser régimen menor; intervenir fachada o cubierta ya no. Contrastamos el sistema con eObres antes de taladrar o inyectar.',
    impermeabilizaciones:
      'Cubierta o terraza comunitaria no se presupuesta a ciegas: la consulta previa y el acuerdo de finca marcan si es privativo o elemento común.',
    albanileria:
      'Derribo de tabique ≠ muro de carga. eObres orienta el régimen cuando la albañilería toca distribución o estructura; lo cerramos antes del primer pico.',
    'calefaccion-climatizacion':
      'Unidad exterior en fachada o cubierta puede salir del régimen de un interior. Confirmamos viabilidad municipal/comunidad antes de pedir el equipo.',
  },

  'bcn-regimen-obras': {
    ventanas:
      'Sustituir ventana “como la anterior” ≠ cambiar estética de fachada. El régimen sigue a lo visible al exterior, no solo al vidrio.',
    'pintura-interior':
      'Pintar sin tocar distribución suele ser régimen menor. Si el brief mezcla pintura con derribo, el régimen ya no es el de “solo manos de pintura”.',
    pladur:
      'Cerrar o mover tabiques cambia la distribución: en Barcelona suele tramitarse como comunicación de obra menor, no como un aviso genérico. Contrastamos el régimen (consulta previa si hace falta) antes de atornillar.',
    electricidad:
      'Rozas y cuadro en el mismo perímetro ≠ redistribuir el piso. Marcamos en el alcance qué es instalación y qué sería obra de distribución.',
    fontaneria:
      'Reparar ramal o cambiar desagüe puntual ≠ reforma de baño completa. El régimen lo marca el perímetro real abierto.',
    'aislamiento-termico-acustico':
      'Trasdosado por dentro ≈ menor; SATE o cubierta es otro marco. No mezclamos etiquetas en el presupuesto.',
    impermeabilizaciones:
      'Lámina en terraza privativa vs cubierta comunitaria cambian el encaje. Lo dejamos escrito antes de picar el solado.',
  },

  'bcn-horarios-ruido-obras': {
    'pintura-interior':
      'Lijado y preparación suenan más que la mano final. Acotamos picos de ruido; la pintura en sí molesta menos a vecinos.',
    carpinteria:
      'Corte y montaje de tableros en finca: ruido corto pero intenso. Coordinamos franja con la comunidad si el taller improvisado es el piso.',
    electricidad:
      'Rozas para cableado son el pico ruidoso. Las concentramos; el resto (puntos, cuadro) molesta menos.',
    impermeabilizaciones:
      'Picar solado o levantar lámina en terraza/cubierta: ruido hacia vecinos abajo. Franjas laborales y aviso previo.',
    'reformas-oficinas':
      'Tabiquería y falsos techos en edificio mixto: horario de obra acotado si hay viviendas encima. Lo cerramos con la finca.',
    'locales-comerciales-retail':
      'Obra en local a pie de calle: ruido hacia vecinos del inmueble y peatones. Franjas y protección de escaparate en el planning.',
    'restaurantes-bares':
      'Demoliciones de cocina y rozas de extracción: picos de ruido. Calendarizamos para no alargar semanas de martillo.',
    'gimnasios-centros-deportivos':
      'Refuerzos y pavimento técnico generan ruido de impacto. Horario y vecinos del edificio mandan el calendario.',
    'hoteles-alojamientos':
      'Obra planta a planta con huéspedes o vecinos: ruido acotado y fases cortas. Sin eso el planning hotelero no cierra.',
    'clinicas-centros-sanitarios':
      'Picos de rozas y demoliciones fuera de horario de pacientes cuando es posible, siempre dentro de la ordenanza de ruido.',
  },

  'bcn-zbe-rondas': {
    ventanas:
      'Entrega de carpinterías y medios de fachada dentro de las rondas: franja y distintivo. Sin logística ZBE el montaje se atrasa el mismo día.',
    'calefaccion-climatizacion':
      'Unidades exteriores y furgoneta de gasista/climatización en ZBE: acceso planificado, no improvisado en doble fila.',
    carpinteria:
      'Tableros y puertas a medida llegan en furgoneta dentro de las rondas. Coordinamos descarga con el hueco real del portal.',
    impermeabilizaciones:
      'Materiales de lámina y retirada de solado viejo: carga dentro de ZBE con franja. No dejamos runa en la vía bajo la terraza.',
    'reformas-oficinas':
      'Falsos techos, suelo técnico y mobiliario de oficina entran por ZBE. El planning de obra incluye acceso de furgoneta.',
    'locales-comerciales-retail':
      'Descarga en calle comercial densa + ZBE: franja corta. Sin eso el montaje de escaparate o góndolas se bloquea.',
    'restaurantes-bares':
      'Equipos de cocina y extracción son voluminosos: ZBE y reserva de carga van antes del día de izado.',
    'hoteles-alojamientos':
      'Reformas hoteleras con entregas frecuentes dentro de rondas: distintivo y franjas en el planning por planta.',
    'clinicas-centros-sanitarios':
      'Material sanitario y residuos de obra en clínica dentro de las rondas: franja de carga con distintivo, no doble fila delante de la consulta.',
    'gimnasios-centros-deportivos':
      'Pavimento técnico y maquinaria de obra en gimnasio: acceso ZBE planificado antes del día de izado.',
  },

  'bcn-puntos-verdes-zona': {
    'pintura-interior':
      'Envases, plásticos y restos de preparación no van al contenedor de barrio. Si el alcance incluye retirada, lo planificamos.',
    carpinteria:
      'Serrín, recortes y embalaje de tableros: salida a punto verde de zona si está en el alcance.',
    impermeabilizaciones:
      'Solado y lámina vieja son residuos de obra: gestor o punto verde de zona, no la calle bajo la cubierta.',
    'locales-comerciales-retail':
      'Desmontaje de mobiliario comercial y runa de local: retirada planificada, no “al final como se pueda”.',
    'restaurantes-bares':
      'Demolición de cocina y equipos fuera de uso: residuos específicos. Lo encajamos con la logística de obra, no con el contenedor de barrio.',
  },

  'bcn-housing-eixample': {
    alicatado:
      'Baños y cocinas a patio en trama consolidada: pendientes y bajantes irregulares mandan el replanteo del alicatado.',
    pladur:
      'En trama consolidada el brief típico es cerrar o forrar sin abrir el piso entero: pladur encaja si no hay carga ni humedad de medianera que pida otra solución.',
    'aislamiento-termico-acustico':
      'Puentes térmicos y ruido lateral entre pisos son el brief típico en trama densa. Diagnosticamos la vía antes del sistema.',
    albanileria:
      'Tabique vs muro de carga en finca de manzana: cata antes de derribo. Tipología manda el alcance de albañilería.',
  },

  'bcn-peuat-allotjaments': {
    'hoteles-alojamientos':
      'Hotel, hostal o ampliación de plazas puede exigir informe previo PEUAT aparte de eActivitats. Contrastamos ese hito con el técnico del cliente; el planning de habitaciones no lo sustituye.',
  },

  'bcn-salut-centres': {
    'clinicas-centros-sanitarios':
      'Centro o servicio sanitario: la autorización del Departament de Salut fija requisitos técnico-sanitarios. Alineamos obra y planos a ese marco; no emitimos la autorización.',
  },

  'bcn-fitxa-accessibilitat': {
    'gimnasios-centros-deportivos':
      'Gimnasio o centro deportivo de cierta superficie puede exigir Fitxa de accesibilidad. Si tocamos accesos, vestuarios o circulación, el alcance se alinea a lo declarado — sin inventar el cumplimiento.',
    'reformas-oficinas':
      'Oficina de uso público: la Fitxa de accesibilidad puede entrar con cambio de uso o de obra. Coordinamos con el técnico qué partidas afectan rampas, puertas o aseos.',
    'locales-comerciales-retail':
      'Local comercial por encima del umbral normativo: la Fitxa acompaña actividad u obras que toquen accesibilidad. No la confundimos con el escaparate.',
    'restaurantes-bares':
      'Hostelería con aforo relevante: accesos y aseos pesan en la Fitxa. El derribo de cocina no sustituye ese documento.',
    'hoteles-alojamientos':
      'Hotel / hotel-apartamento: la Fitxa de accesibilidad es un hito distinto del PEUAT y de la obra por plantas. Lo separamos en el planning.',
  },

  'bcn-leroy-merlin-urban': {
    fontaneria:
      'Grifería o tubería de Urban cuando el cliente aporta producto: Reformix diagnostica y ejecuta el ramal. El ticket no sustituye el replanteo.',
    electricidad:
      'Puntos, mecanismos o cableado aportados por el cliente desde Fontanella: instalamos según cuadro y normativa, no según el ticket solo.',
    carpinteria:
      'Herrajes o tableros de Urban: útiles si medimos el hueco real antes. Montaje profesional ≠ bricolaje de fin de semana.',
    'aislamiento-termico-acustico':
      'Material de aislamiento comprado en Urban: lo aplicamos solo tras diagnosticar la vía de frío o ruido.',
    impermeabilizaciones:
      'Complementos de impermeabilización de tienda: el sistema y la garantía los fija el alcance técnico, no el lineal del hiper.',
    'instalacion-papel-pintado':
      'Papel o cola de Fontanella: Reformix prepara soporte y tiende. Sin pared sana el rollo no salva el acabado.',
  },

  'bcn-bauhaus-zona-franca': {
    fontaneria:
      'Material de fontanería desde Zona Franca cuando aportas producto y nosotros ejecutamos. Diagnóstico de fuga antes de comprar “por si acaso”.',
    electricidad:
      'Mecanismos y material eléctrico de BAUHAUS: instalación profesional sobre el cuadro real del piso.',
    'aislamiento-termico-acustico':
      'Aislantes de gran superficie: encajan si el sistema ya está prescrito tras visita — no al revés.',
    impermeabilizaciones:
      'Láminas y morteros de BAUHAUS: los integramos solo con diagnóstico de cubierta/terraza previo.',
    ventanas:
      'Complementos o sellados de bricolaje no sustituyen la carpintería a medida. Si aportas material, medimos hueco igual.',
    'calefaccion-climatizacion':
      'Accesorios de clima desde Zona Franca: la máquina y la ubicación exterior se cierran en visita, no en el pasillo del hiper.',
  },

  'bcn-eactivitats': {
    'reformas-oficinas':
      'Oficina con cambio de uso o de distribución: la consulta previa de actividades fija epígrafe y papeles aparte de la obra. Encajamos ambos hitos en el planning.',
    'locales-comerciales-retail':
      'Retail no es solo obra: eActivitats orienta el régimen de la actividad según emplazamiento y superficie. Lo contrastamos antes de montar el local.',
    'restaurantes-bares':
      'Hostelería suma actividad (extracción, aforo, epígrafe) a la reforma. La consulta de actividades va en paralelo al alcance de cocina — no después del derribo.',
    'clinicas-centros-sanitarios':
      'Consulta o clínica: el trámite de actividad/sanitario no se sustituye con “pintar el local”. Alineamos obra al resultado de eActivitats y al plano funcional.',
    'gimnasios-centros-deportivos':
      'Gimnasio con carga de forjado y horario de público: la actividad y la obra se miran juntas. eActivitats marca documentación; nosotros el perímetro de obra.',
    'hoteles-alojamientos':
      'Alojamiento: actividad turística y obra por plantas son hitos distintos. eActivitats / licencia aplicable se separan del planning de habitaciones.',
  },

  'bcn-housing-unifamiliar': {
    'rehabilitacion-casas':
      'Casa o unifamiliar no se presupuesta como un piso de Eixample: cubierta, fachada y acceso de obra mandan el alcance. Tipología primero, partidas después.',
    'reformas-terrazas-balcones':
      'En casa, terraza o cubierta suele ser elemento de la propia vivienda: filtración y acceso cambian frente a un balcón de finca. Lo diagnosticamos en visita.',
    impermeabilizaciones:
      'Cubierta de unifamiliar vs terraza compartida de bloque: distinto acceso y responsabilidad. La tipología fija el planteamiento de lámina.',
    ventanas:
      'Huecos en casa (a menudo más fachada y menos portal estrecho) cambian logística de carpintería frente a un piso. Medimos el hueco real igual.',
    'calefaccion-climatizacion':
      'Unidades en cubierta o jardín de casa: viabilidad y ruido hacia el vecino de parcela. No copiamos el esquema de un piso a patio.',
    'aislamiento-termico-acustico':
      'Envolvente de casa (cubierta, medianeras) no es el mismo brief que un trasdosado de piso. Diagnosticamos la vía antes del sistema.',
  },

  'bcn-porcelanosa-diagonal': {
    alicatado:
      'Si eliges cerámica en Diagonal, Reformix coloca sobre soporte saneado: el showroom fija el material; la visita fija pendientes y juntas.',
    'reformas-banos':
      'Sanitarios y revestimientos del showroom se ejecutan en el baño real tras medir desagües y platos. El catálogo no sustituye el replanteo.',
    'reformas-cocinas':
      'Encimeras o alicatado de cocina elegidos en showroom: los integramos al alcance de obra húmeda y montaje, con medidas tomadas en el piso.',
  },
};
