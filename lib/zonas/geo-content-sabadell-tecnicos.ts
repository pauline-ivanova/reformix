/**
 * Geo-service landing copy for Sabadell — servicios técnicos (phase E3).
 * 12 leaf services: alicatado · pladur · ventanas · pintura-interior ·
 * instalacion-papel-pintado · aislamiento-termico-acustico · fontaneria ·
 * electricidad · calefaccion-climatizacion · carpinteria · albanileria ·
 * impermeabilizaciones
 *
 * H2 maps live in geo-content-barcelona-tecnicos.ts (city-parametric).
 * `districts` intentionally omitted — no verified district grid for Sabadell.
 */
import type { GeoPageContent } from './types';

export const GEO_PAGE_CONTENT_SABADELL_TECNICOS: GeoPageContent[] = [
  // 1 ─ ALICATADO
  {
    citySlug: 'sabadell',
    serviceSlug: 'alicatado',
    metaTitle: 'Alicatado y solados en Sabadell | Presupuesto | Reformix',
    metaDescription:
      'Alicatado y solados en Sabadell con presupuesto desglosado. Qué mueve el precio, cómo preparamos el soporte y qué pasa con el escombro cerámico.',
    intro: [
      'Alicatamos baños, cocinas y suelos en Sabadell como partida propia: preparación del soporte, colocación y rejuntado. Si solo quieres renovar el revestimiento sin mover fontanería, este es el servicio.',
      'En un piso ocupado el problema es el polvo fino de la maquineta y la subida de cajas pesadas. Concentramos el corte cerámico en la mañana laboral — la ordenanza acorta antes el uso de maquinaria — y dejamos el escombro planificado desde el presupuesto.',
    ],
    workAreasIntro:
      'Soporte, colocación y rejuntado en viviendas de Sabadell, ajustando el trabajo al estado del muro y al acceso de la finca.',
    workAreas: [
      {
        heading: 'Soporte y nivelación',
        body: 'Antes de pegar comprobamos humedad, planeidad y desplome con regla y nivel. Si la pared no está sana el adhesivo no agarra, y esa preparación entra como partida propia.',
      },
      {
        heading: 'Colocación y cortes',
        body: 'Partimos de la pieza que hayas elegido, la compres en Leroy Merlin o en otra tienda: marcamos la distribución de juntas y los cortes antes de abrir la primera caja.',
      },
      {
        heading: 'Rejuntado y sellado',
        body: 'Rejuntado del color pactado y silicona en los encuentros con plato, bañera y encimera. Repasamos el acabado contigo antes de quitar las protecciones.',
      },
    ],
    sectionsIntro:
      'El coste de alicatar en Sabadell lo mueven el estado de la pared, la pieza elegida y cómo llega el material al piso. Por eso desglosamos las partidas después de verlo.',
    sections: [
      {
        heading: 'Baño puntual',
        body: 'Los m², los encuentros con plato o bañera y si hay que picar azulejo viejo. Sin tocar la fontanería, el alcance se queda en revestir.',
      },
      {
        heading: 'Cocina o office',
        body: 'La banda sobre la encimera, los recortes en enchufes y la altura hasta el mueble alto. Con la cocina abierta al salón, el solado se alarga y el presupuesto también.',
      },
      {
        heading: 'Gran formato',
        body: 'El peso por pieza, la subida por escalera o ascensor y el tiempo de corte. En fincas sin ascensor, cada caja suma jornada de carga.',
      },
      {
        heading: 'Muro irregular',
        body: 'El picado, el enfoscado de nivelación y la humedad que pueda salir tras el azulejo viejo. Una pared sana, lista para pegar, se presupuesta mucho más corta.',
      },
    ],
    faq: [
      {
        question: '¿Cómo se calcula el precio de alicatar mi baño o cocina?',
        answer:
          'Suma m² reales, formato de pieza, estado de la pared y acceso desde el portal. Tras la visita recibes cada partida por separado, sin tarifa por metro.',
      },
      {
        question: '¿Puedo encargar solo una estancia?',
        answer:
          'Sí. Medimos, pactamos soporte y pieza, colocamos y rejuntamos únicamente esa estancia y sacamos el escombro según lo acordado. El resto del piso no entra en obra.',
      },
      {
        question: '¿Se puede renovar el revestimiento sin tocar tuberías?',
        answer:
          'Sí, mientras tomas y desagües se queden donde están y la pared aguante. Si al picar sale humedad, paramos, te lo enseñamos y acordamos el siguiente paso.',
      },
      {
        question: '¿Dónde se tira la cerámica rota?',
        answer:
          'Cerámica y mortero son escombros de obra: no van al contenedor de barrio. Planificamos Punts Blaus o contenedor según el volumen y lo dejamos en el alcance.',
      },
    ],
  },

  // 2 ─ PLADUR
  {
    citySlug: 'sabadell',
    serviceSlug: 'pladur',
    metaTitle: 'Pladur y falsos techos en Sabadell | Presupuesto | Reformix',
    metaDescription:
      'Tabiquería, trasdosados y falsos techos de pladur en Sabadell. Factores de precio y retirada de recortes: los Punts Blaus no admiten pladur.',
    intro: [
      'Montamos tabiques de pladur, trasdosados y falsos techos en Sabadell como partida propia, sin convertirlo en reforma integral. Si solo necesitas cerrar una estancia o forrar una pared, es este servicio.',
      'El pladur deja recortes y polvo fino, y hay un detalle que conviene saber antes de firmar: los Punts Blaus de Sabadell no admiten pladur. En el presupuesto fijamos saco, contenedor o gestor autorizado para esa fracción.',
    ],
    workAreasIntro:
      'Tabiques, forros y techos de placa en Sabadell: el sistema se cierra tras ver el piso, y la retirada de recortes se planifica porque los Punts Blaus no admiten pladur.',
    workAreas: [
      {
        heading: 'Cerrar o mover estancias',
        body: 'Placa sobre perfilería para redistribuir sin obra húmeda de ladrillo. Espesor, aislante y puertas se fijan en la visita al piso del Vallès.',
      },
      {
        heading: 'Forrar paredes frías o ruidosas',
        body: 'Trasdosado sobre fachada o medianera según el muro real. En finca de Sabadell contrastamos régimen si el alcance deja de ser un acabado superficial.',
      },
      {
        heading: 'Bajar techo u ocultar instalaciones',
        body: 'Techo continuo o registrable midiendo forjado y paso de instalaciones. La cota final no se improvisa el día del montaje.',
      },
    ],
    sectionsIntro:
      'El coste depende del sistema de placa, las medidas, el estado del soporte y los acabados. Por eso presupuestamos por partidas, tras ver el piso.',
    sections: [
      {
        heading: 'Tabique interior',
        body: 'Los metros lineales, la altura, las capas de placa, el aislante interior y si lleva puerta. Un derribo previo se presupuesta aparte.',
      },
      {
        heading: 'Techo y registros',
        body: 'Los m², el salto de cota, los puntos de luz y los registros. Lo que pase por encima o por debajo se mide antes de cerrar cifra.',
      },
      {
        heading: 'Trasdosado de muro',
        body: 'El estado del muro, la humedad y el tipo de lana. Si la base está dañada, se sanea o se cambia de sistema antes de forrar.',
      },
      {
        heading: 'Residuo de placa',
        body: 'El volumen de recortes y su destino: al no admitirse pladur en Punts Blaus, el saco o el gestor entran como partida del presupuesto.',
      },
    ],
    faq: [
      {
        question: '¿Qué partidas deben figurar para comparar dos presupuestos de pladur?',
        answer:
          'Del sistema de placa, los metros, la altura y el estado de lo que hay. Tras la visita recibes partidas escritas en lugar de una tarifa fija por m².',
      },
      {
        question: '¿Podéis hacer solo un tabique o un techo?',
        answer:
          'Sí: montaje acotado a esa estancia, juntas listas para pintar y retirada de recortes según el alcance acordado. El resto de la vivienda sigue en uso.',
      },
      {
        question: '¿Hace falta permiso para un tabique de pladur?',
        answer:
          'Depende: forrar una pared no es lo mismo que cerrar o mover estancias. Contrastamos con el Ayuntamiento si procede comunicació prèvia antes de atornillar la primera placa.',
      },
      {
        question: '¿Qué hago con los restos de pladur?',
        answer:
          'No los lleves al punto limpio: los Punts Blaus (deixalleries) de Sabadell no admiten pladur. Si la retirada está en el alcance, sacamos los recortes con saco, contenedor o gestor autorizado.',
      },
    ],
  },

  // 3 ─ VENTANAS
  {
    citySlug: 'sabadell',
    serviceSlug: 'ventanas',
    metaTitle: 'Cambio de ventanas en Sabadell | Presupuesto | Reformix',
    metaDescription:
      'Cambio de ventanas y balconeras en Sabadell: medición hueco a hueco, pedido a fábrica y montaje. Qué mueve el precio y qué revisar con la comunidad.',
    intro: [
      'Cambiamos ventanas y balconeras en Sabadell con medición hueco a hueco, pedido a fábrica y montaje. Es una partida propia: no obliga a reformar el resto del piso.',
      'Aquí la obra se juega en la fachada y la comunidad: si el nuevo perfil cambia la imagen del edificio, se revisa antes del pedido. Montamos en día laborable y avisamos al portal antes de la retirada y la descarga.',
    ],
    workAreasIntro:
      'Medición, suministro y montaje de carpintería exterior en pisos y casas de Sabadell, ajustados al hueco real de cada ventana.',
    workAreas: [
      {
        heading: 'Medición del hueco',
        body: 'Tomamos cotas en cada hueco, no en el plano. Con eso se pide a fábrica y se evita el reajuste con la ventana ya fabricada.',
      },
      {
        heading: 'Perfil y estilo',
        body: 'Elegimos perfil, color y rotura térmica según fachada y lo que admita la comunidad. Se confirma con muestra antes de fabricar.',
      },
      {
        heading: 'Montaje y remate',
        body: 'Retirada de la ventana vieja, colocación, sellado y remates interiores. El día de montaje se acota a franja laboral para no alargar molestias.',
      },
    ],
    sectionsIntro:
      'El coste depende del número de huecos, el tamaño, el vidrio, la altura de montaje y los remates. Por eso presupuestamos después de medir cada ventana.',
    sections: [
      {
        heading: 'Tamaño y hojas',
        body: 'Las medidas, las hojas oscilobatientes o correderas y la persiana integrada. Una balconera grande no cuesta lo que una ventana de baño.',
      },
      {
        heading: 'Vidrio y confort',
        body: 'El doble o triple vidrio, el laminado acústico y la orientación. Mejorar el aislamiento de calle sube el precio y se acuerda antes de pedir.',
      },
      {
        heading: 'Altura y acceso',
        body: 'La planta, el uso de elevador o andamio y la descarga por portal. Improvisar el medio el día de montaje alarga la obra y el coste.',
      },
      {
        heading: 'Remates y retirada',
        body: 'El remate de albañilería, la persiana y la salida de la carpintería vieja. Vidrio plano y marcos van a Punts Blaus cuando son admisibles.',
      },
    ],
    faq: [
      {
        question: '¿Qué debería incluir un presupuesto de ventanas para compararlo?',
        answer:
          'Medimos cada hueco y sumamos perfil, vidrio, persiana, montaje y remates. Te entregamos el desglose por escrito, no un precio por ventana estándar.',
      },
      {
        question: '¿Cómo funciona un encargo puntual de una sola ventana?',
        answer:
          'Visita y medidas, confirmación de perfil y color, pedido a fábrica y un día de montaje. Con una ventana no hace falta tocar el resto de la carpintería del piso.',
      },
      {
        question: '¿Cuánto tarda el cambio de ventanas?',
        answer:
          'Son dos fases: fabricación y montaje. El montaje en sí es corto; la fecha exacta se cierra cuando el taller confirma la entrega tras las cotas finales.',
      },
      {
        question: '¿Tengo que avisar a la comunidad para cambiar las ventanas?',
        answer:
          'Si el perfil o el color cambian la imagen de la fachada, conviene consultarlo antes de pedir. Lo revisamos en visita y contrastamos con el Ayuntamiento si el cambio sale del perímetro de un piso interior.',
      },
    ],
  },

  // 4 ─ PINTURA INTERIOR
  {
    citySlug: 'sabadell',
    serviceSlug: 'pintura-interior',
    metaTitle: 'Pintura interior en Sabadell | Presupuesto | Reformix',
    metaDescription:
      'Pintura interior en Sabadell con presupuesto por estancia. Preparación de paredes, masillado y acabado: qué mueve el precio en un piso habitado.',
    intro: [
      'Pintamos pisos y casas en Sabadell como partida propia: preparación de paredes y techos, masillado y capas de acabado. Es el servicio para renovar el color sin abrir paredes ni cambiar instalaciones.',
      'En casa habitada lo que más pesa es el lijado: polvo fino y ruido. Encadenamos el lijado en un bloque corto de jornada, protegemos suelos y mobiliario y retiramos botes y restos según la lista de los Punts Blaus (punto limpio municipal).',
    ],
    workAreasIntro:
      'Preparación del soporte y capas de acabado en pisos y casas de Sabadell, estancia por estancia.',
    workAreas: [
      {
        heading: 'Preparación del soporte',
        body: 'Revisamos grietas, humedad y pintura suelta antes de abrir un bote. Lijado, masilla y sellado según el estado real de cada pared.',
      },
      {
        heading: 'Imprimación y capas',
        body: 'Imprimación acorde al soporte y manos de acabado con rodillo o airless según la estancia. Color y tipo de pintura se cierran contigo en visita.',
      },
      {
        heading: 'Remates y limpieza',
        body: 'Cortes limpios en rodapiés y marcos, retirada de protecciones y limpieza de obra. Repasamos con luz natural antes de dar la estancia por cerrada.',
      },
    ],
    sectionsIntro:
      'El coste depende de los m², la altura de los techos, el estado de las paredes y el tipo de acabado. Por eso presupuestamos por estancia, con el soporte a la vista.',
    sections: [
      {
        heading: 'Paredes y techos',
        body: 'Los m² reales, la altura y si los techos entran en el encargo. Pintar solo paredes cuesta menos que sumar techos y molduras.',
      },
      {
        heading: 'Estado del soporte',
        body: 'Las grietas, las manchas y el yeso suelto. El masillado puede pesar más que las manos de pintura y va en partida aparte.',
      },
      {
        heading: 'Color y acabado',
        body: 'El cambio radical de color, el mate o el satinado y las capas de cobertura. Pasar de oscuro a claro suma manos.',
      },
      {
        heading: 'Casa habitada',
        body: 'La protección de suelos y muebles, el movimiento de enseres y el ritmo por estancias. No es igual vaciar el piso que pintar con la familia dentro.',
      },
    ],
    faq: [
      {
        question: '¿Qué partidas mueven de verdad un presupuesto de pintura?',
        answer:
          'Por estancia o por metros, según el estado de paredes y techos. Tras la visita separamos preparación y acabado, de modo que ves cuánto mueve cada partida.',
      },
      {
        question: '¿Cómo funciona un encargo puntual de una habitación?',
        answer:
          'Visita al soporte, acuerdo de color y acabado, protección y pintura solo de esa estancia. Lo demás del piso queda como está.',
      },
      {
        question: '¿Hace falta vaciar la habitación para pintar?',
        answer:
          'Apartamos y protegemos lo que se pueda y agrupamos los muebles grandes en el centro. Vaciar del todo solo hace falta si hay obra previa o techos con mucha preparación.',
      },
      {
        question: '¿Qué hacéis con los botes de pintura sobrantes?',
        answer:
          'Pintura y disolventes son residuo especial: van a un Punt Blau (punto limpio) según la lista municipal, no al contenedor del barrio. Si la retirada entra en el alcance, nos encargamos nosotros.',
      },
    ],
  },

  // 5 ─ INSTALACIÓN DE PAPEL PINTADO
  {
    citySlug: 'sabadell',
    serviceSlug: 'instalacion-papel-pintado',
    metaTitle: 'Instalación de papel pintado en Sabadell | Reformix',
    metaDescription:
      'Colocación de papel pintado en Sabadell: preparación de la pared, dibujo bien casado y presupuesto por estancia. Qué mueve el precio de empapelar.',
    intro: [
      'Colocamos papel pintado en Sabadell como encargo propio: preparar la pared, replantear el dibujo y encolar. Es para quien ya ha elegido el papel o el mural — en Leroy Merlin, tienda especializada o a medida — y quiere un acabado alineado, sin burbujas ni juntas abiertas.',
      'En pisos de trama del centro o de Creu Alta lo que suele fallar es el muro, no el papel: yeso que chupa la cola, gotelé o paredes con desplome. Hacemos una prueba de absorción en visita; si hay que alisar, esa partida va aparte y los restos salen del piso el mismo día, sin quedar en el portal.',
    ],
    workAreasIntro:
      'Soporte preparado, replanteo y colocación en estancias de Sabadell, con el papel o mural que ya hayas elegido.',
    workAreas: [
      {
        heading: 'Preparación de pared',
        body: 'Reparamos grietas, retiramos papel viejo y sellamos el yeso poroso. Sin una pared uniforme el papel se marca o se despega con el tiempo.',
      },
      {
        heading: 'Replanteo y plomada',
        body: 'Marcamos la línea de plomo y calculamos cómo casa el dibujo entre paños para no desperdiciar rollos. El primer paño decide la alineación de toda la pared.',
      },
      {
        heading: 'Colocación y remates',
        body: 'Encolado, corte en esquinas, enchufes y rodapié, y repaso de juntas. Entregamos la estancia limpia y sin restos de cola a la vista.',
      },
    ],
    sectionsIntro:
      'El coste de empapelar no se ve en el rollo: lo mueven el estado del muro, cuánto papel pide el dibujo al casar y los recortes de la estancia. Se presupuesta tras medir y probar el soporte.',
    sections: [
      {
        heading: 'Tipo de papel',
        body: 'Vinilo, tejido o mural piden cola, herramienta y tiempos distintos. El mural a medida es el que menos margen de error deja en cada paño.',
      },
      {
        heading: 'Dibujo y consumo',
        body: 'Un módulo grande o geométrico obliga a pedir rollos de más para casar; un liso casi no desperdicia. Calculamos el consumo antes de que compres.',
      },
      {
        heading: 'Estado del muro',
        body: 'Papel viejo que retirar, gotelé, grietas o yeso poroso pasan por imprimación o alisado. Sobre muro firme se acorta; sobre yeso irregular, no.',
      },
      {
        heading: 'Huecos y esquinas',
        body: 'Techos altos, ventanas y enchufes multiplican los cortes. Una pared lisa y corta no cuesta como una estancia llena de recortes.',
      },
    ],
    faq: [
      {
        question: '¿Cómo calculáis cuánto papel necesito?',
        answer:
          'Medimos alto y ancho útiles y sumamos el sobrante que pide el dibujo al casar. Con ese consumo y el estado del muro, el desglose separa preparación, material y colocación.',
      },
      {
        question: '¿Puedo empapelar solo la pared del cabecero?',
        answer:
          'Sí: prueba de absorción en una zona oculta, preparación de esa pared, colocación y limpieza. El resto de la habitación queda como está.',
      },
      {
        question: '¿Se puede empapelar sobre gotelé o pintura vieja?',
        answer:
          'Depende del soporte: el gotelé suele alisarse antes y la pintura brillante se lija o se sella. Lo decidimos con una prueba en visita para que el papel no se despegue.',
      },
      {
        question: '¿Traigo yo el papel o lo compráis vosotros?',
        answer:
          'Puedes traerlo o lo compramos según tu elección. Fijamos metros y consumo en visita para que no falte ni sobre material; el estado real de la pared manda sobre la ficha del papel.',
      },
    ],
  },

  // 6 ─ AISLAMIENTO TÉRMICO Y ACÚSTICO
  {
    citySlug: 'sabadell',
    serviceSlug: 'aislamiento-termico-acustico',
    metaTitle: 'Aislamiento térmico y acústico en Sabadell | Reformix',
    metaDescription:
      'Aislamiento térmico y acústico en Sabadell: diagnóstico del origen, trasdosados y techos. Factores de precio antes de forrar una pared.',
    intro: [
      'Mejoramos el aislamiento térmico y acústico de pisos y casas en Sabadell como encargo propio: trasdosados, techos y puntos débiles por donde se escapan el calor o el ruido. Primero se averigua de dónde viene el problema; el sistema se elige después.',
      'En un piso de bloque el ruido suele entrar por la medianera o el forjado del vecino y el frío por la fachada; en una casa adosada del Vallès pesa también la cubierta. Pactamos cuántos centímetros pierdes en planta y reservamos el corte de placa a las horas que admite la finca, para no sumar ruido al que quieres quitar.',
    ],
    workAreasIntro:
      'Diagnóstico, sistema y montaje de aislamiento en viviendas de Sabadell, según si el problema viene de fachada, medianera o forjado.',
    workAreas: [
      {
        heading: 'Diagnóstico previo',
        body: 'Buscamos el origen: pared fría, humedad, puente térmico o ruido por forjado y medianera. El sistema solo se elige cuando se conoce la causa.',
      },
      {
        heading: 'Trasdosado y lana',
        body: 'Placa sobre perfilería con lana mineral o similar, adaptada al espesor que admita la estancia. Cada centímetro perdido en planta se pacta antes.',
      },
      {
        heading: 'Ruido entre pisos',
        body: 'Techo aislado o suelo flotante para ruido de impacto y aéreo cuando aplica. La solución depende de lo que haya arriba y de las alturas libres.',
      },
    ],
    sectionsIntro:
      'El coste de aislar depende del problema que se trata (frío de fachada, ruido de medianera o de forjado), del espesor que admite la estancia y de los acabados que toca rehacer. Se presupuesta por partidas tras la visita.',
    sections: [
      {
        heading: 'Fachada fría',
        body: 'Superficie, espesor de lana y humedad previa son lo que más pesa. Si el muro tiene patología se sanea antes de forrar; si no, la lana solo tapa el problema.',
      },
      {
        heading: 'Ruido de medianera',
        body: 'La masa de la pared existente, la doble placa y los pasos de instalaciones deciden cuánto se corta. No todo sistema atenúa igual el ruido aéreo y el de impacto.',
      },
      {
        heading: 'Techo o forjado',
        body: 'Altura libre, tipo de forjado y puntos de luz a rehacer. Bajar el techo para aislar a veces compensa y a veces cuesta más de lo que mejora.',
      },
      {
        heading: 'Acabados finales',
        body: 'Pintura, rodapiés y mecanismos que hay que recolocar tras forrar. Esa partida puede pesar tanto como la propia lana.',
      },
    ],
    faq: [
      {
        question: '¿Cómo sé qué sistema necesito antes de forrar?',
        answer:
          'Primero se localiza el origen: fachada fría, medianera o forjado. Con eso y los m² a tratar, el desglose separa sistema, espesor y acabados, sin una tarifa por m² que ignore el muro.',
      },
      {
        question: '¿Puedo aislar solo el dormitorio que da a la calle?',
        answer:
          'Sí: diagnóstico de esa pared, sistema acordado para esa superficie, montaje y acabado hasta dejarla lista para pintar. El resto de la casa no entra en obra.',
      },
      {
        question: '¿Cuánto espacio pierdo al trasdosar una pared?',
        answer:
          'Depende del sistema y del aislante: lo habitual son unos pocos centímetros de pared. Medimos en planta para ver si compensa o si conviene otra solución.',
      },
      {
        question: '¿Aislar quita la humedad de la pared?',
        answer:
          'No: si hay humedad activa hay que tratar la causa antes. Aislar sobre un muro húmedo atrapa el problema; lo diagnosticamos y, si hace falta, saneamos o cambiamos de sistema.',
      },
    ],
  },

  // 7 ─ FONTANERÍA
  {
    citySlug: 'sabadell',
    serviceSlug: 'fontaneria',
    metaTitle: 'Fontanería y reformas en Sabadell | Presupuesto | Reformix',
    metaDescription:
      'Fontanería en Sabadell: averías, sustitución de tuberías y cambio de aparatos con corte de agua mínimo. Presupuesto desglosado tras la visita.',
    intro: [
      'Hacemos fontanería en pisos y casas de Sabadell: averías, sustitución de tuberías y llaves, ampliación de ramal y cambio de aparatos. Es el servicio cuando el problema está en el agua, no en el alicatado.',
      'En finca antigua el bajante compartido y el corte de agua pesan más que el propio cambio. Avisamos a la comunidad, acotamos el corte a las horas necesarias y retiramos los aparatos viejos según la lista municipal.',
    ],
    workAreasIntro:
      'Avería, sustitución y ampliación de instalaciones de agua en viviendas de Sabadell, con corte mínimo y prueba antes de cerrar.',
    workAreas: [
      {
        heading: 'Avería y localización',
        body: 'Localizamos la fuga o el fallo antes de romper. Si basta con reparar un tramo se hace; si la tubería está al final de su vida lo decimos con claridad.',
      },
      {
        heading: 'Sustitución de ramal',
        body: 'Cambio de tuberías viejas por material actual en el tramo acordado, con llaves de corte donde faltan. Dejamos el recorrido anotado para futuras obras.',
      },
      {
        heading: 'Aparatos y llaves',
        body: 'Grifería, inodoro, termo o fregadero, y tomas nuevas para lavadora o lavavajillas. Se prueba todo antes de cerrar y retirar protecciones.',
      },
    ],
    sectionsIntro:
      'El coste depende del acceso a la tubería, el material, la longitud del tramo y la obra que quede por rematar. Por eso presupuestamos tras localizar el origen.',
    sections: [
      {
        heading: 'Fuga o avería',
        body: 'La dificultad de localizar la fuga, si hay que picar y el acceso al bajante. Una reparación puntual no se mide como un cambio de ramal.',
      },
      {
        heading: 'Tubería nueva',
        body: 'Los metros de ramal, el material y las llaves de corte. En finca antigua el recorrido real puede diferir del que se ve.',
      },
      {
        heading: 'Aparatos y tomas',
        body: 'El número de aparatos, las tomas nuevas y el desagüe a reubicar. Cambiar un inodoro por otro no suma lo mismo que moverlo de sitio.',
      },
      {
        heading: 'Remate de obra',
        body: 'El picado, el tapado y el alicatado que haya que reponer tras la tubería. Esa partida va separada de la de fontanería.',
      },
    ],
    faq: [
      {
        question: '¿Cómo diferenciáis una fuga puntual de una reforma de baño en el presupuesto?',
        answer:
          'Vemos la instalación, el acceso y el tramo a cambiar. Después te damos partidas separadas de fontanería y de obra, para que sepas qué parte es agua y cuál es remate.',
      },
      {
        question: '¿Y si hay una fuga y no sé de dónde viene?',
        answer:
          'Visita, localización del problema, reparación o cambio acotado a ese tramo y prueba antes de cerrar. Cortamos el agua solo el tiempo necesario y avisamos antes.',
      },
      {
        question: '¿Hay que avisar a la comunidad si cortáis el agua?',
        answer:
          'Si el corte afecta a la columna o al bajante compartido, sí: te ayudamos a coordinar el aviso. Si solo se cierra la llave del piso, el corte queda dentro de tu vivienda.',
      },
      {
        question: '¿Qué hacéis con el aparato viejo?',
        answer:
          'Lo retiramos si está en el alcance y lo separamos de los escombros. Los aparatos voluminosos pueden ir a Punt Blau si aplica; no al contenedor de barrio.',
      },
    ],
  },

  // 8 ─ ELECTRICIDAD
  {
    citySlug: 'sabadell',
    serviceSlug: 'electricidad',
    metaTitle: 'Electricista y reformas eléctricas en Sabadell | Reformix',
    metaDescription:
      'Instalación eléctrica en Sabadell: cuadro, circuitos, rozas e iluminación. Qué mueve el precio y cómo acotamos el ruido de las rozas.',
    intro: [
      'Renovamos instalaciones eléctricas en Sabadell: cuadro, circuitos, mecanismos e iluminación. Es el encargo para que el piso aguante lo que enchufas hoy (horno, aire, inducción, cargador) sin mezclarlo con una reforma integral.',
      'En un piso antiguo lo que más complica el plan está detrás de la pared: líneas mezcladas, sin diferencial o con poca sección. Abrimos rozas en una secuencia corta acordada con la comunidad — no a lo largo de toda la obra — y el cable viejo sale a Punts Blaus o gestor, nunca al contenedor de la calle.',
    ],
    workAreasIntro:
      'Cuadro, circuitos e iluminación en viviendas de Sabadell, dimensionados al uso real del piso.',
    workAreas: [
      {
        heading: 'Cuadro eléctrico',
        body: 'Sustituimos o ampliamos el cuadro con protecciones acordes a lo que enchufas hoy. Dejamos los circuitos etiquetados para quien venga detrás.',
      },
      {
        heading: 'Circuitos y rozas',
        body: 'Tendido de líneas para cocina, horno, climatización o cargas nuevas. Las rozas se acotan al recorrido necesario para no abrir más pared de la cuenta.',
      },
      {
        heading: 'Puntos de luz',
        body: 'Enchufes, interruptores e iluminación con la distribución pensada para cada estancia. Se prueba todo y se entrega con la documentación que corresponda.',
      },
    ],
    sectionsIntro:
      'El coste de una instalación eléctrica lo marcan cuántos circuitos hay que tender, cuánta pared se abre para hacerlo y qué mecanismos eliges. Se presupuesta tras revisar el cuadro y el recorrido de las líneas.',
    sections: [
      {
        heading: 'Cuadro y potencia',
        body: 'Protecciones, diferencial y, si hace falta, ajustar la potencia contratada. Un cuadro retocado no se compara con uno renovado entero.',
      },
      {
        heading: 'Piso completo',
        body: 'Circuitos totales, rozas y reposición de pared. Renovar toda la instalación no se presupuesta como añadir un par de enchufes.',
      },
      {
        heading: 'Cocina y cargas',
        body: 'Líneas independientes para horno, placa y lavadora, y si va aire o punto de carga. Cada línea suma material y roza hasta el cuadro.',
      },
      {
        heading: 'Mecanismos y diseño',
        body: 'Gama del mecanismo, reguladores y tipo de luminaria. El acabado visible puede mover el precio más que el propio cable.',
      },
    ],
    faq: [
      {
        question: '¿Por qué no dais un precio por punto de luz?',
        answer:
          'Porque un punto sale distinto según la roza, la distancia al cuadro y el tipo de pared. Revisamos cuadro y recorrido y te entregamos un desglose por circuitos, rozas y mecanismos.',
      },
      {
        question: '¿Hay que vaciar la estancia para abrir rozas?',
        answer:
          'Se aparta y protege lo que se pueda; luego se traza la línea, se abre la roza justa, se conecta al cuadro y se prueba. El resto de la instalación queda como está, salvo que veamos un riesgo y lo hablemos contigo.',
      },
      {
        question: '¿Un piso antiguo necesita siempre cableado nuevo?',
        answer:
          'No siempre. Si el cuadro y las líneas están en buen estado se renueva solo lo que falla o limita. Lo vemos en visita con una revisión del estado real, no por la edad del piso.',
      },
      {
        question: '¿Qué papeles recibo al terminar la instalación?',
        answer:
          'Cuando el alcance lo requiere, la instalación se entrega con la documentación que corresponde a un instalador autorizado. Lo acordamos antes de empezar para no cerrar la obra sin papeles.',
      },
    ],
  },

  // 9 ─ CALEFACCIÓN Y CLIMATIZACIÓN
  {
    citySlug: 'sabadell',
    serviceSlug: 'calefaccion-climatizacion',
    metaTitle: 'Calefacción y climatización en Sabadell | Reformix',
    metaDescription:
      'Calefacción, aerotermia y aire acondicionado en Sabadell: diseño, equipo e instalación. Qué mueve el precio y qué consultar con la comunidad.',
    intro: [
      'Instalamos y sustituimos calefacción y climatización en Sabadell: caldera, radiadores, suelo radiante, aerotermia y aire acondicionado. Es el encargo cuando el confort térmico del piso o la casa es lo principal, no un añadido a otra obra.',
      'En un piso la decisión difícil no es la máquina sino dónde va: la unidad exterior en fachada o terraza común, el desagüe de condensados y lo que diga la comunidad. En una casa del Vallès el emplazamiento es más libre, pero cuentan la salida de humos o el espacio de la aerotermia. Lo resolvemos antes de pedir el equipo.',
    ],
    workAreasIntro:
      'Diseño, equipo e instalación de calefacción y clima en viviendas de Sabadell, según el piso y la comunidad.',
    workAreas: [
      {
        heading: 'Diseño y potencia',
        body: 'Dimensionamos según metros, orientación y aislamiento real. Un equipo sobredimensionado consume más y rinde peor; lo ajustamos al uso de cada estancia.',
      },
      {
        heading: 'Equipo y emisores',
        body: 'Caldera, radiadores, suelo radiante o equipos de aire: se elige según tu uso y lo que permita el edificio. Las diferencias quedan claras antes de pedir.',
      },
      {
        heading: 'Instalación y prueba',
        body: 'Montaje, conexión, desagüe y puesta en marcha con prueba de funcionamiento. Las partes de gas o refrigerante las ejecuta personal habilitado.',
      },
    ],
    sectionsIntro:
      'El coste de climatizar depende del tipo de equipo, de la potencia que pide la vivienda, del recorrido de tuberías o líneas y de dónde se coloca la unidad. Se presupuesta tras visitar el piso y ver el emplazamiento.',
    sections: [
      {
        heading: 'Calefacción nueva',
        body: 'Tipo de caldera o aerotermia, número de radiadores y longitud de tubería. Cambiar solo la caldera cuesta menos que renovar todo el circuito.',
      },
      {
        heading: 'Suelo radiante',
        body: 'Recrecido, altura que se pierde y colector. En un piso con poca altura libre no siempre es viable, y lo decimos antes de presupuestar.',
      },
      {
        heading: 'Aire acondicionado',
        body: 'Número de unidades, distancia entre interior y exterior y desagüe. Cada split extra suma línea, soporte y mano de obra.',
      },
      {
        heading: 'Comunidad y trámite',
        body: 'Acuerdo de vecinos, estatutos si la unidad va en fachada y legalización del equipo. Se aclara en visita, antes del pedido.',
      },
    ],
    faq: [
      {
        question: '¿Qué tiene que estar decidido antes de pedir el equipo?',
        answer:
          'Dónde va la unidad exterior, por dónde sale el desagüe y qué potencia pide el piso. Con eso el presupuesto separa equipo, instalación y remates, no una tarifa cerrada por vivienda.',
      },
      {
        question: '¿Cuánto tarda un split desde la visita hasta el montaje?',
        answer:
          'Visita, elección de unidad, ubicación acordada, instalación con desagüe y prueba. Una sola estancia no obliga a tocar el resto del piso.',
      },
      {
        question: '¿Necesito el visto bueno de los vecinos para instalar un split?',
        answer:
          'Depende de los estatutos y de dónde vaya la unidad exterior: en fachada o terraza común suele pedir acuerdo, y en un patio propio puede no hacerlo. Lo consultamos contigo antes de comprar el equipo.',
      },
      {
        question: '¿Aerotermia o caldera en mi vivienda?',
        answer:
          'La aerotermia funciona con electricidad y pide unidad exterior; la caldera depende del combustible y de la salida de humos. Cuál encaja depende de la vivienda, de la comunidad si es un piso y de tu consumo.',
      },
    ],
  },

  // 10 ─ CARPINTERÍA
  {
    citySlug: 'sabadell',
    serviceSlug: 'carpinteria',
    metaTitle: 'Carpintería a medida en Sabadell | Presupuesto | Reformix',
    metaDescription:
      'Carpintería a medida en Sabadell: armarios empotrados, puertas y tableros ajustados al hueco. Qué mueve el precio y cómo entra el material en el piso.',
    intro: [
      'Hacemos carpintería a medida en Sabadell: armarios empotrados, puertas interiores, rodapiés y tableros ajustados al hueco. Es el servicio cuando el mueble o la puerta se piden para encajar en tu piso, no de catálogo.',
      'Lo difícil no es el taller: es que el tablero pase por el portal y el ascensor, y que el hueco real coincida con el plano. Medimos in situ y pactamos con la comunidad el día de subida y montaje.',
    ],
    workAreasIntro:
      'Medición, corte y montaje de carpintería interior en viviendas de Sabadell, ajustada a huecos reales.',
    workAreas: [
      {
        heading: 'Medición del hueco',
        body: 'Tomamos cotas del hueco, no del plano: paredes, techos y suelos no son rectos. Con eso se decide el tablero y el herraje.',
      },
      {
        heading: 'Corte y fabricación',
        body: 'Cortamos en taller o a pie de obra según lo que pase por el portal. Tableros y herrajes se piden con medidas finales, para evitar reajustes en el piso.',
      },
      {
        heading: 'Montaje y ajuste',
        body: 'Montaje, anclaje, ajuste de puertas y cajones, y remate con el entorno. Dejamos el mueble nivelado y probado antes de irnos.',
      },
    ],
    sectionsIntro:
      'El coste depende del material, las medidas, los herrajes y el acabado. Por eso presupuestamos con partidas por mueble o por puerta, después de medir.',
    sections: [
      {
        heading: 'Armario empotrado',
        body: 'La longitud, la altura, el número de puertas y el interior con baldas o cajoneras. Las correderas suman frente a las abatibles.',
      },
      {
        heading: 'Puertas interiores',
        body: 'El tamaño del hueco, la hoja maciza o alveolar y los premarcos. Cambiar solo hojas es distinto a cambiar también marcos.',
      },
      {
        heading: 'Material y acabado',
        body: 'El tablero, el chapado o lacado y los herrajes. El mismo mueble con otro acabado puede cambiar bastante el precio.',
      },
      {
        heading: 'Portal y subida',
        body: 'El ancho de portal, el ascensor y la franja de carga. Un tablero de gran formato no entra en cualquier escalera.',
      },
    ],
    faq: [
      {
        question: '¿Qué partidas deberían verse escritas en un presupuesto de carpintería?',
        answer:
          'Medimos el hueco y definimos material, herrajes y acabado. Tras la visita te damos el desglose por mueble o puerta, no una tarifa por metro lineal.',
      },
      {
        question: '¿Se puede fabricar y montar con el piso habitado?',
        answer:
          'Visita y medidas, diseño acordado, fabricación y montaje en el piso con ajuste final. Solo ese hueco entra en obra.',
      },
      {
        question: '¿Puedo comprar el tablero y que lo montéis vosotros?',
        answer:
          'Sí, si el material encaja con el hueco medido. Cortamos y montamos lo que traigas; avisamos antes si el tablero no cabe por el portal o no sirve para ese uso.',
      },
      {
        question: '¿Qué se hace con los restos de madera?',
        answer:
          'Los restos de tablero y madera se retiran según el volumen. Los Punts Blaus admiten maderas cuando aplica; si hay mucho material, contenedor.',
      },
    ],
  },

  // 11 ─ ALBAÑILERÍA
  {
    citySlug: 'sabadell',
    serviceSlug: 'albanileria',
    metaTitle: 'Albañilería y reformas en Sabadell | Presupuesto | Reformix',
    metaDescription:
      'Albañilería en Sabadell: derribos controlados, tabiques, rozas y remates. Presupuesto por partidas, con los escombros planificados desde el primer día.',
    intro: [
      'Hacemos albañilería en Sabadell: derribos controlados, rozas, tabiques de ladrillo, regularizado de paredes y remates. Es el servicio base cuando la reforma pide abrir, cerrar o reparar con obra tradicional.',
      'La albañilería es la fase más ruidosa: la planificamos dentro del horario municipal y, si la comunidad aprieta más, dentro de ese tope. Maquinaria de corte y picado se reserva a la primera mitad de la jornada. Los escombros salen a Punts Blaus o contenedor según el volumen.',
    ],
    workAreasIntro:
      'Derribo, cerramiento y remate en viviendas de Sabadell, con una secuencia clara de gremios.',
    workAreas: [
      {
        heading: 'Derribo controlado',
        body: 'Derribos acotados con protección de zonas comunes. Antes de picar comprobamos si es muro de carga o tabique y qué hay detrás.',
      },
      {
        heading: 'Cerramientos y rozas',
        body: 'Tabiques de ladrillo, cerramientos y pasos de instalaciones. Se ejecutan tras revisar el croquis real de cada pared, no solo el plano.',
      },
      {
        heading: 'Regularizado y remate',
        body: 'Enlucido, regularizado y remates con acabado listo para pintar o alicatar. La pared queda plana y limpia para el siguiente gremio.',
      },
    ],
    sectionsIntro:
      'El coste depende del volumen de derribo, el tipo de muro, la obra a rehacer y la retirada de escombros. Por eso presupuestamos por partidas, tras ver la vivienda.',
    sections: [
      {
        heading: 'Derribo y escombros',
        body: 'Los metros cúbicos de escombro, el acceso y el contenedor o Punt Blau. Sacarlos de un edificio sin ascensor suma jornadas.',
      },
      {
        heading: 'Tabique nuevo',
        body: 'La longitud, el material y los huecos de puerta. Un cerramiento de ladrillo no se compara con uno de placa.',
      },
      {
        heading: 'Rozas y pasos',
        body: 'La longitud de las rozas, el material de la pared y los gremios que vienen después. Se cierran tras electricidad y fontanería.',
      },
      {
        heading: 'Muro de carga',
        body: 'El estudio previo, los apuntalamientos y la documentación técnica. Abrir un muro de carga no es una partida de albañilería a secas.',
      },
    ],
    faq: [
      {
        question: '¿Qué debería incluir un presupuesto de albañilería para poder comparar?',
        answer:
          'Contamos derribos, obra nueva, rozas y retirada de escombros. Tras la visita recibes el desglose; no damos precio por m² sin ver qué hay que abrir.',
      },
      {
        question: '¿Qué pasa si al abrir el tabique resulta ser de carga?',
        answer:
          'Visita, comprobación de si es tabique o muro de carga, protección de zonas comunes, derribo, retirada de escombros y remate. El resto del piso queda protegido y sin tocar.',
      },
      {
        question: '¿Hace falta permiso para tirar un tabique?',
        answer:
          'Depende de si es distribución interior o elemento estructural. Contrastamos con el Ayuntamiento si procede comunicació prèvia y, si hay muro de carga, con un técnico.',
      },
      {
        question: '¿Dónde van los escombros de obra?',
        answer:
          'Los Punts Blaus admiten escombros de obra menor, pero con límite de volumen. Si el derribo es grande, planificamos contenedor y lo dejamos en el alcance; no se acumula en el portal.',
      },
    ],
  },

  // 12 ─ IMPERMEABILIZACIONES
  {
    citySlug: 'sabadell',
    serviceSlug: 'impermeabilizaciones',
    metaTitle: 'Impermeabilizaciones en Sabadell | Presupuesto | Reformix',
    metaDescription:
      'Impermeabilización de terrazas, balcones y cubiertas en Sabadell: diagnóstico de la filtración, lámina y remates. Qué mueve el presupuesto.',
    intro: [
      'Impermeabilizamos terrazas, balcones, cubiertas planas y baños en Sabadell como encargo propio: localizar por dónde entra el agua, preparar la base y aplicar lámina o membrana. Es para quien ya ve la mancha en el techo o quiere evitarla antes de solar de nuevo.',
      'En los bloques la gotera aparece en el piso de abajo y el origen puede estar en tu terraza, en la cubierta común o en una bajante: de ahí sale quién actúa y quién paga. Lo separamos antes de levantar nada, y el solado y la membrana vieja se tratan como escombro de obra (Punts Blaus o gestor según volumen), no como basura doméstica.',
    ],
    workAreasIntro:
      'Diagnóstico, preparación y sistema de impermeabilización en terrazas, balcones y cubiertas de Sabadell.',
    workAreas: [
      {
        heading: 'Origen de filtración',
        body: 'Localizamos por dónde entra el agua: junta, sumidero, solado o fachada. Sin diagnóstico se impermeabiliza el sitio equivocado.',
      },
      {
        heading: 'Preparación del soporte',
        body: 'Levantamos solado si hace falta, saneamos, regularizamos y damos pendiente a sumideros. La lámina solo funciona sobre una base seca y firme.',
      },
      {
        heading: 'Lámina y remates',
        body: 'Lámina líquida o en rollo según uso y tránsito, con remates en petos, rodapiés y encuentros. Dejamos el acabado listo para solar de nuevo.',
      },
    ],
    sectionsIntro:
      'El coste de impermeabilizar depende de lo que haya bajo el solado más que de los metros: base, sistema de lámina, desagües y acabado a reponer. Se presupuesta por partidas, tras diagnosticar la filtración.',
    sections: [
      {
        heading: 'Terraza o balcón',
        body: 'Pesan el solado que se retira y la pendiente hacia el sumidero. Un balcón de piso no se presupuesta como la terraza de una casa adosada.',
      },
      {
        heading: 'Cubierta plana',
        body: 'Cuentan el acceso, la lámina que ya hay debajo y si el elemento es de la comunidad. Una cubierta compartida pasa por junta de vecinos antes de dar precio.',
      },
      {
        heading: 'Sistema de lámina',
        body: 'Líquida, asfáltica o sintética: cada una pide un espesor, un curado y un tránsito distintos. El sistema se elige tras ver la base, no antes.',
      },
      {
        heading: 'Residuos de obra',
        body: 'Solado levantado y restos de membrana son escombros de obra. Su salida, por contenedor, gestor o Punt Blau si el volumen lo admite, entra en el alcance desde el principio.',
      },
    ],
    faq: [
      {
        question: '¿Qué suele cambiar el presupuesto una vez abierto el solado?',
        answer:
          'La base: si debajo hay humedad retenida, mortero hueco o pendientes invertidas, la partida de preparación crece. Por eso diagnosticamos antes y separamos levantado, lámina y reposición del acabado.',
      },
      {
        question: '¿Se puede impermeabilizar solo el balcón de mi piso?',
        answer:
          'Sí. Se acota a ese balcón: diagnóstico, levantado del solado, sistema acordado, aplicación y remate listo para solar. El resto de la vivienda no entra en obra.',
      },
      {
        question: '¿Quién asume la gotera si viene de la cubierta de la comunidad?',
        answer:
          'Si el origen es un elemento común, suele corresponder a la comunidad, y mandan los estatutos. Te ayudamos con fotos y medidas para que tengas algo que presentar; ejecutamos lo que sea del piso.',
      },
      {
        question: '¿Cuánto hay que esperar para volver a pisar la terraza?',
        answer:
          'Depende del sistema: la lámina necesita curar o secar antes de solar. Fijamos plazos tras ver la base y los tiempos de cada producto; sin diagnóstico no prometemos fecha.',
      },
    ],
  },
];
