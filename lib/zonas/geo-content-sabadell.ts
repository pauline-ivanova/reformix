import type { GeoPageContent } from './types';

/**
 * Unique geo-service copy for Sabadell (E3, Wave 1+2 core) — pladur / integrales editorial roles.
 * Local angles: sede en Sabadell, Vallès Occidental, comunicació prèvia, Punts Blaus.
 */
export const GEO_PAGE_CONTENT_SABADELL: GeoPageContent[] = [
  {
    citySlug: 'sabadell',
    serviceSlug: 'reformas-integrales-pisos',
    metaTitle: 'Reformas integrales de pisos en Sabadell | Reformix',
    metaDescription:
      'Reforma integral de pisos en Sabadell: redistribución, instalaciones y acabados con presupuesto desglosado. Sede en Sabadell y comunicació prèvia contrastada.',
    intro: [
      'Reformamos pisos en Sabadell de arriba abajo: redistribución, cocina y baños, instalaciones y acabados con presupuesto cerrado. Tenemos la sede en la ciudad, así que visita, rutas de obra y entregas de material se organizan sin desplazamientos largos.',
      'Antes de derribar dejamos claro qué régimen toca (muchas reformas interiores van por comunicació prèvia al Ayuntamiento de Sabadell), en qué horario se puede hacer ruido y por dónde salen los escombros: contenedor o Punt Blau (deixalleria municipal) según el volumen.',
    ],
    workAreasIntro:
      'Redistribuimos la planta, renovamos instalaciones y cerramos con acabados en pisos de Sabadell y del Vallès Occidental, con el alcance escrito antes del primer derribo.',
    workAreas: [
      {
        heading: 'Redistribución de planta',
        body: 'Unimos cocina y salón o reordenamos dormitorios cuando la estructura lo permite. Comprobamos qué tabiques son de carga antes de dibujar la nueva planta.',
      },
      {
        heading: 'Instalaciones nuevas',
        body: 'Electricidad y fontanería dimensionadas al uso real del piso: circuitos, puntos de luz y tomas donde se necesitan, y bajantes revisados antes de cerrar.',
      },
      {
        heading: 'Acabados y carpintería',
        body: 'Suelos, alicatados, pintura y armarios a medida. Calidades y marcas se fijan en el presupuesto para que el total no se mueva a mitad de obra.',
      },
    ],
    sectionsIntro:
      'El coste de una reforma integral depende de la redistribución, las instalaciones, los acabados y el acceso al edificio. Tras visitar el piso desglosamos partidas por escrito — no un precio por metro cuadrado genérico.',
    sections: [
      {
        heading: 'Redistribución',
        body: 'Los metros de tabique a derribar, los muros de carga y si se unen cocina y salón. Sin revisar la estructura, el precio de “abrir todo” no es fiable.',
      },
      {
        heading: 'Instalaciones',
        body: 'El estado del cuadro eléctrico, los circuitos nuevos, las tuberías y si el bajante admite el nuevo trazado de baño y cocina en el piso.',
      },
      {
        heading: 'Calidad de acabados',
        body: 'Suelos, alicatados, pintura y carpintería. Pasar de una gama a otra mueve el total más que los metros cuadrados de la vivienda.',
      },
      {
        heading: 'Acceso y retirada',
        body: 'Las plantas sin ascensor, la subida de material y el escombro. Dimensionamos contenedor o viaje a Punt Blau según el volumen de derribo.',
      },
    ],
    districts: {
      title: 'Tipologías de piso que cambian el planteamiento',
      intro:
        'Trabajamos en toda la ciudad. Estas son tres situaciones habituales, desde fincas del centro hasta bloques de otros barrios; en cualquier otra aplicamos la misma lógica de visita y alcance escrito.',
      items: [
        {
          name: 'Piso de finca antigua',
          note: 'En fincas antiguas del centro conviene revisar el estado de bajantes y cuadro eléctrico antes de fijar la nueva distribución.',
        },
        {
          name: 'Piso sin ascensor',
          note: 'Si el edificio no tiene ascensor, la subida de material y la bajada de escombro pesan en jornadas y se reflejan en el presupuesto.',
        },
        {
          name: 'Vivienda ya reformada',
          note: 'Cuando solo se renueva parte del piso, acotamos el alcance a lo pedido y reaprovechamos lo que esté en buen estado, tras comprobarlo.',
        },
      ],
    },
    faq: [
      {
        question: '¿Qué partidas deben aparecer para comparar dos presupuestos de reforma integral?',
        answer:
          'Partimos de los metros, derribos, instalaciones y acabados que vemos en visita. Te dejamos partidas desglosadas (redistribución, gremios y acabados), sin un total opaco ni tarifa por metro cuadrado.',
      },
      {
        question: '¿Se puede hacer una integral por fases con la vivienda habitada?',
        answer:
          'Acotamos el alcance a las estancias que pides y lo dejamos por escrito. Si la redistribución afecta a medio piso, valoramos contigo si compensa plantearlo como integral.',
      },
      {
        question: '¿Se puede tirar cualquier pared de un piso?',
        answer:
          'No. Distinguimos tabiques de muros de carga antes de demoler. Revisamos estructura y planos en visita, y no abrimos huecos que comprometan el edificio.',
      },
      {
        question: '¿Hace falta comunicació prèvia o licencia para reformar un piso?',
        answer:
          'Muchas reformas interiores que no tocan estructura ni patrimonio van por comunicació prèvia al Ayuntamiento de Sabadell. Contrastamos el caso con tu croquis antes de empezar; un cambio estructural o de fachada puede exigir otro régimen.',
      },
    ],
  },
  {
    citySlug: 'sabadell',
    serviceSlug: 'montaje-muebles-cocinas',
    metaTitle: 'Montaje de muebles y cocinas en Sabadell | Reformix',
    metaDescription:
      'Montaje de muebles y cocinas en Sabadell y el Vallès: presupuesto cerrado, anclajes seguros y retirada de embalaje. Alcance por escrito antes de empezar.',
    intro: [
      'Montamos cocinas y muebles en Sabadell y el Vallès tras tu compra en IKEA, Leroy Merlin, Conforama u online. Antes de empezar dejamos por escrito qué se monta, qué anclajes entran y el precio cerrado.',
      'Con sede en Sabadell coordinamos el día de instalación con tu entrega o recogida y la subida al piso. Si el alcance lo incluye, cartón y embalaje salen hacia un Punt Blau o gestor, no se quedan en el portal.',
    ],
    workAreasIntro:
      'Montamos módulos, anclamos con seguridad y dejamos la vivienda recogida en Sabadell y el Vallès Occidental, según el acceso real de cada casa o piso.',
    workAreas: [
      {
        heading: 'Cocinas y módulos',
        body: 'Tras tu compra en Via Sabadell (IKEA, Leroy Merlin, Conforama) u online, montamos la cocina con el inventario cerrado: qué módulos entran, qué herrajes y en qué orden se abren las cajas.',
      },
      {
        heading: 'Armarios y dormitorios',
        body: 'En pisos del Centre o casas del Vallès montamos armarios, camas y estanterías midiendo el hueco real. Subimos el material el día acordado desde la sede local, sin stock improvisado en el portal.',
      },
      {
        heading: 'Anclajes y retirada',
        body: 'Taladramos solo tras comprobar el soporte; si el alcance incluye embalaje, cartón y porexpan salen hacia Punts Blaus o gestor — no quedan en el rellano al cerrar la jornada.',
      },
    ],
    sectionsIntro:
      'El coste de montar muebles y cocinas depende del número de piezas, el acceso a la vivienda, el tipo de anclaje y la retirada del embalaje. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Cocina completa',
        body: 'El número de módulos, la encimera, los electrodomésticos a integrar y las paredes irregulares. Una cocina entera no se presupuesta como un armario suelto.',
      },
      {
        heading: 'Armario a medida',
        body: 'Los metros lineales, las puertas correderas o abatibles y los herrajes. Un frente largo lleva más jornadas que dos módulos sueltos.',
      },
      {
        heading: 'Subida al piso',
        body: 'Las escaleras, el ascensor y el espacio para descargar. Si la caja no cabe, subirla pieza a pieza cambia el tiempo de montaje.',
      },
      {
        heading: 'Soporte de pared',
        body: 'Tabiques huecos, yeso débil o instalaciones ocultas. Si el soporte no aguanta el anclaje previsto, lo anotamos antes de taladrar.',
      },
    ],
    faq: [
      {
        question: '¿Qué partidas separáis al comparar dos montajes de cocina?',
        answer:
          'Contamos piezas, anclajes, acceso a la vivienda y si retiramos embalaje. Con fotos o tras ver el portal te dejamos el desglose escrito, sin tarifa plana por “cocina tipo”.',
      },
      {
        question: '¿Se puede montar con nosotros viviendo en el piso?',
        answer:
          'Medimos el hueco, montamos y anclamos solo esa unidad el día acordado, y recogemos el cartón si está en el alcance. El resto de la casa queda fuera del encargo.',
      },
      {
        question: '¿Montáis muebles comprados en tienda o por internet?',
        answer:
          'Sí, de cualquier marca. Nos pasas la lista de la compra y fijamos en el presupuesto qué se monta, con qué anclajes y quién se encarga de las sobras de embalaje.',
      },
      {
        question: '¿Qué hacéis con el cartón y el embalaje?',
        answer:
          'Si lo incluimos, planificamos su salida hacia un Punt Blau o gestor en lugar de dejarlo en el rellano. El volumen se acuerda antes, no al terminar el montaje.',
      },
    ],
  },
  {
    citySlug: 'sabadell',
    serviceSlug: 'reformas-cocinas',
    metaTitle: 'Reformas de cocinas en Sabadell | Presupuesto | Reformix',
    metaDescription:
      'Reforma de cocinas en Sabadell: derribo, instalaciones, alicatado y montaje (IKEA, Leroy u otra tienda) con presupuesto desglosado y trámite contrastado.',
    intro: [
      'Reformamos cocinas en Sabadell con el alcance cerrado antes de empezar: derribo, fontanería y electricidad, alicatado, encimera y montaje. Muchos clientes llegan con la cocina ya diseñada en IKEA Via Sabadell o con material de Leroy Merlin; la integramos sin obligarte a comprar nada con nosotros.',
      'El calendario de una cocina depende de cuánto se derriba, de cuándo se puede picar según la ordenanza de ruido y de si se abre al salón, porque entonces el trámite en el Ayuntamiento de Sabadell puede pasar de nada a comunicació prèvia. Con sede en la ciudad vemos la cocina antes de que pidas el mobiliario.',
    ],
    workAreasIntro:
      'Qué hacemos en cocinas de Sabadell y del Vallès Occidental: la obra que queda detrás del mueble, el revestimiento que se ve y el montaje final, en ese orden.',
    workAreas: [
      {
        heading: 'Derribo y tuberías',
        body: 'Derribo controlado del alicatado o del tabique, y fontanería y electricidad a la medida de la nueva distribución. Si cambias de sitio el fregadero o la placa, lo aclaramos antes de picar.',
      },
      {
        heading: 'Alicatado y encimera',
        body: 'Alicatado, suelo y encuentros con la encimera. Puedes traer la cerámica de Leroy Merlin u otra tienda, o pedirnos que la integremos en el presupuesto.',
      },
      {
        heading: 'Mobiliario y luz',
        body: 'Montaje de módulos, encimera y puntos de luz bajo mueble. Obra y montaje van en partidas separadas, así ves lo que cuesta cada bloque.',
      },
    ],
    sectionsIntro:
      'El coste de reformar una cocina depende de cuánto se derriba, de si se tocan desagües y de la gama de muebles y encimera. Tras ver la cocina desglosamos partidas — sin paquete cerrado de «cocina estándar».',
    sections: [
      {
        heading: 'Solo renovar',
        body: 'El alicatado, el cambio de aparatos y la fontanería puntual cuando los desagües se quedan donde están. Es un ritmo muy distinto al de abrir una pared.',
      },
      {
        heading: 'Cocina abierta',
        body: 'El tabique a derribar, si lleva carga y el trámite municipal. Mientras eso no esté claro, dos ofertas de cocina abierta no se pueden comparar.',
      },
      {
        heading: 'Desagües nuevos',
        body: 'Los metros de roza, los puntos de agua y luz y si el bajante admite otro trazado. En un piso antiguo es lo primero que se comprueba.',
      },
      {
        heading: 'Retirada de obra',
        body: 'Los escombros y el mueble y los electrodomésticos viejos. Contenedor o gestor, y Punts Blaus para lo admisible; sin ascensor, la bajada suma jornadas.',
      },
    ],
    faq: [
      {
        question: '¿Qué partidas separa el presupuesto de una cocina?',
        answer:
          'Derribo, instalaciones, alicatado y montaje, cada uno aparte y tras ver la cocina. Si llegas con el mobiliario de IKEA o Leroy Merlin, el montaje se presupuesta con tu lista de módulos.',
      },
      {
        question: '¿Puedo encargar solo el alicatado de la cocina?',
        answer:
          'Sí, si la fontanería ya está lista. Acotamos revestimientos y encuentros a esa estancia; el resto de gremios queda fuera salvo que lo pidas por escrito.',
      },
      {
        question: '¿Hace falta comunicació prèvia para reformar una cocina?',
        answer:
          'Renovar acabados en el mismo perímetro suele ir por régimen menor. Abrir al salón o mover desagües puede pedir comunicació prèvia al Ayuntamiento de Sabadell; lo contrastamos con tu croquis antes de picar.',
      },
      {
        question: '¿Puedo vivir en casa durante la obra?',
        answer:
          'Con la cocina cerrada a veces sí, por fases y con el polvo controlado. Si se abre al salón o se tocan instalaciones pesadas, valoramos en la visita desalojar la zona unos días.',
      },
    ],
  },
  {
    citySlug: 'sabadell',
    serviceSlug: 'reformas-banos',
    metaTitle: 'Reformas de baños en Sabadell | Presupuesto | Reformix',
    metaDescription:
      'Reforma de baños en Sabadell: fontanería, impermeabilizado y alicatado con presupuesto desglosado. Picado ordenado para no alargar el ruido en la finca.',
    intro: [
      'Reformamos baños en Sabadell: derribo controlado, fontanería, electricidad, alicatado, sanitarios y mampara. Precio cerrado sobre el alcance visitado, no un “baño tipo” de catálogo.',
      'Picar alicatado es la fase ruidosa: la concentramos en pocos días laborables y la pactamos con el reglamento de la finca. Los escombros salen del piso sin acumularse en el rellano.',
    ],
    workAreasIntro:
      'Replanteamos agua y desagües, impermeabilizamos y cerramos con sanitarios y mampara en baños de Sabadell y del Vallès Occidental, según el alcance visitado.',
    workAreas: [
      {
        heading: 'Fontanería y desagües',
        body: 'Revisamos tuberías, bajante y pendientes antes de colocar nada. Si mover el inodoro o la ducha cambia el trazado, se explica por escrito.',
      },
      {
        heading: 'Impermeabilizado y alicatado',
        body: 'Sellamos la zona húmeda antes del revestimiento y respetamos tiempos de secado. Los remates y juntas se cuidan donde más agua llega.',
      },
      {
        heading: 'Sanitarios y mampara',
        body: 'Instalamos sanitarios, grifería, mueble y mampara según el alcance. Las medidas se toman en obra para que cierre sin holguras.',
      },
    ],
    sectionsIntro:
      'El coste de reformar un baño lo mueven cuánto cambia de sitio el agua, el formato del alicatado y lo que hay que subir al piso. Por eso presupuestamos por partidas tras ver el baño real.',
    sections: [
      {
        heading: 'Bañera por ducha',
        body: 'El plato, el desagüe, la mampara y el alicatado afectado. Es un encargo más acotado que un baño entero, pero no un simple cambio de pieza.',
      },
      {
        heading: 'Mover sanitarios',
        body: 'Las nuevas tuberías, la pendiente del desagüe y las rozas. Cambiar el inodoro de pared altera más que reponer el existente.',
      },
      {
        heading: 'Alicatado y suelo',
        body: 'El formato de pieza, el diseño de juntas y las superficies a revestir. Una pieza grande o un dibujo complejo piden más tiempo.',
      },
      {
        heading: 'Acceso y ruido',
        body: 'El peso de sanitarios, las escaleras y las franjas de picado. Concentrar el derribo en laborables ayuda a no alargar molestias.',
      },
    ],
    faq: [
      {
        question: '¿Qué partidas debería ver en un presupuesto de baño?',
        answer:
          'Contamos fontanería, impermeabilizado, alicatado, sanitarios y mampara después de verlo. El desglose escrito corresponde a tu baño real, no a una medida estándar.',
      },
      {
        question: '¿Se puede reformar el baño sin desalojar el piso?',
        answer:
          'Acotamos el trabajo a retirar la bañera, ajustar el desagüe, reparar el alicatado afectado y colocar plato y mampara. El resto del baño queda como está.',
      },
      {
        question: '¿Qué trámite necesita reformar un baño?',
        answer:
          'Un baño en el mismo perímetro suele ir por régimen menor; mover sanitarios o tocar tabiques puede cambiar el trámite. Lo revisamos antes de picar el alicatado.',
      },
      {
        question: '¿Se puede usar el baño durante la obra?',
        answer:
          'Con un solo baño en casa es complicado: hay días sin agua y sin sanitarios. Lo planificamos en visita para acortar ese periodo y avisarte con antelación.',
      },
    ],
  },
  {
    citySlug: 'sabadell',
    serviceSlug: 'rehabilitacion-casas',
    metaTitle: 'Rehabilitación de casas en Sabadell y Vallès | Reformix',
    metaDescription:
      'Rehabilitación de casas en Sabadell y el Vallès: envolvente, estructura y confort con presupuesto desglosado. Diagnóstico en visita y trámite contrastado.',
    intro: [
      'Rehabilitamos casas y unifamiliares en Sabadell y el Vallès Occidental cuando el encargo va más allá de un piso: cubierta, envolvente, refuerzos o actualización integral. Precio cerrado sobre lo visitado.',
      'Una casa suma andamio, patio, cubierta y más volumen de residuos que un piso. Con sede en Sabadell, vemos el solar en la primera visita y dejamos escrito cómo se organiza el acceso y la retirada.',
    ],
    workAreasIntro:
      'Trabajamos envolvente, estructura y confort interior en casas de Sabadell y el Vallès Occidental, dimensionando andamio y residuos al solar real.',
    workAreas: [
      {
        heading: 'Envolvente y cubierta',
        body: 'Revisamos fachada, cubierta y carpinterías exteriores. Reparamos o renovamos lo que está en mal estado y cerramos las entradas de agua.',
      },
      {
        heading: 'Estructura y patologías',
        body: 'Diagnosticamos fisuras, humedades y forjados en visita. Si hace falta técnico, lo decimos antes de presupuestar cualquier refuerzo.',
      },
      {
        heading: 'Confort interior',
        body: 'Aislamiento, instalaciones y acabados para que la casa viva mejor todo el año. Se ordena en fases cuando se habita durante la obra.',
      },
    ],
    sectionsIntro:
      'El coste de rehabilitar una casa depende de la envolvente, la estructura, el aislamiento y el acceso a la parcela. Tras la visita desglosamos según el estado real del edificio — no una tarifa por m² de casa.',
    sections: [
      {
        heading: 'Fachada y cubierta',
        body: 'Los metros de cubierta, el estado de las tejas o la impermeabilización y el andamio. Sin ver el tejado, un precio cerrado no es fiable.',
      },
      {
        heading: 'Refuerzos y patologías',
        body: 'Fisuras, humedades por capilaridad y el estado de vigas. Cada patología lleva su solución antes de acabar interiores.',
      },
      {
        heading: 'Aislamiento y confort',
        body: 'El sistema de aislamiento, las ventanas y las instalaciones nuevas. Mejorar el confort pesa más que el metro cuadrado de la casa.',
      },
      {
        heading: 'Andamio y residuos',
        body: 'La altura, el acceso de camión y el volumen de escombro. En una casa elegimos contenedor o gestor y reservamos Punt Blau para lo admisible.',
      },
    ],
    districts: {
      title: 'Tipologías de casa que cambian el planteamiento',
      intro:
        'Atendemos casas en toda la ciudad y el Vallès Occidental. Estas tres situaciones aparecen a menudo; en las demás aplicamos la misma visita y el mismo alcance escrito.',
      items: [
        {
          name: 'Casa adosada del Vallès',
          note: 'Suele pedir revisar cubierta y medianeras con los vecinos, y cuidar el acceso de material por un frente estrecho.',
        },
        {
          name: 'Casa con patio o jardín',
          note: 'El patio facilita contenedor y acopio de material, pero exige proteger el terreno y planificar las entregas.',
        },
        {
          name: 'Casa con ampliación previa',
          note: 'Si ya se amplió, comprobamos qué es estructura original y qué se añadió después antes de abrir muros o forjados.',
        },
      ],
    },
    faq: [
      {
        question: '¿Qué trámite suele mirarse antes de tocar fachada o cubierta?',
        answer:
          'Tras la visita separamos cubierta, fachada, estructura, instalaciones y acabados. Cada partida se desglosa por escrito, para que veas qué pesa más en el total.',
      },
      {
        question: '¿Dónde acaba la rehabilitación de casa y empieza el interior?',
        answer:
          'Acotamos el trabajo a esa envolvente, con andamio y protecciones incluidos. El interior queda fuera, salvo que se acuerde ampliar el alcance por escrito.',
      },
      {
        question: '¿Qué diferencia hay entre reformar una casa y un piso?',
        answer:
          'La casa suma cubierta, fachada, patio y mayor volumen de residuos. Cambian el andamio, el acceso del camión y, a veces, el régimen municipal, por eso se ve en el solar.',
      },
      {
        question: '¿Hace falta técnico o proyecto para rehabilitar una casa?',
        answer:
          'Si tocamos estructura, fachada o cubierta puede hacer falta técnico y otro régimen que el de un interior. Lo contrastamos con el Ayuntamiento de Sabadell tras la visita.',
      },
    ],
  },
  {
    citySlug: 'sabadell',
    serviceSlug: 'interiorismo-colaboracion',
    metaTitle: 'Interiorismo en colaboración en Sabadell | Reformix',
    metaDescription:
      'Ejecutamos en Sabadell el proyecto de tu arquitecto o interiorista: fidelidad al plano, un solo interlocutor y presupuesto desglosado sobre el detalle técnico.',
    intro: [
      'Ejecutamos en Sabadell y el Vallès los proyectos de arquitectos e interioristas independientes. El diseño es del estudio; nosotros construimos lo que dibuja, sin reinterpretar el plano ni competir con el profesional.',
      'Lo que suele torcer un proyecto en un piso de Sabadell no es el diseño sino el edificio: un muro que no es como en el plano, la comunidad que limita los trabajos ruidosos y la comunicació prèvia del Ayuntamiento, que hay que repartir entre estudio y obra. Fijamos por escrito quién aporta qué y, con sede en la ciudad, acudimos a la obra con el proyectista cuando una duda lo requiere.',
    ],
    workAreasIntro:
      'Construimos lo que el estudio dibuja, con los oficios coordinados y un único canal de comunicación, sin rediseñar en obra.',
    workAreas: [
      {
        heading: 'Fiel al plano',
        body: 'Trabajamos con vuestras mediciones y detalles constructivos. Lo que no cuadra en obra se consulta al estudio, no se resuelve a nuestro criterio.',
      },
      {
        heading: 'Oficios en orden',
        body: 'Encadenamos albañilería, fontanería, electricidad y carpintería según el planning del proyecto y los horarios de la finca. Los imprevistos se documentan antes de improvisar.',
      },
      {
        heading: 'Un solo canal',
        body: 'Una vía única entre obra, estudio y cliente. Protegemos la relación del estudio con su cliente: nada se decide de forma unilateral en obra.',
      },
    ],
    sectionsIntro:
      'El coste de ejecutar un proyecto de interiorismo depende del detalle constructivo, los oficios que intervienen, los materiales prescritos y los cambios en obra. Presupuestamos sobre la documentación del estudio, partida a partida.',
    sections: [
      {
        heading: 'Detalle a medida',
        body: 'Carpinterías a medida, remates y soluciones singulares del plano. Cuanto más detalle trae el proyecto, más ajustada sale la partida.',
      },
      {
        heading: 'Oficios implicados',
        body: 'Cuántos oficios entran y cuánto se solapan en el calendario. Coordinar muchos a la vez pesa en el plazo cuando la finca limita las horas de obra.',
      },
      {
        heading: 'Materiales prescritos',
        body: 'Piezas de importación, plazos de fábrica y calidades que fija el estudio. El pedido se confirma antes de programar la colocación.',
      },
      {
        heading: 'Cambios sobre plano',
        body: 'Modificaciones sobre el plano aprobado. Se presupuestan aparte, con el visto bueno del estudio y antes de ejecutarlas, no al final.',
      },
    ],
    faq: [
      {
        question: '¿Qué documentación necesitáis del estudio para dar precio?',
        answer:
          'Planos, mediciones y memoria de calidades. Te devolvemos un desglose por oficios y partidas que el estudio puede revisar y cuadrar con su documentación.',
      },
      {
        question: '¿Se puede ejecutar el proyecto por fases?',
        answer:
          'Sí. Acotamos el alcance a la estancia acordada y dejamos escrito qué queda fuera. Las fases siguientes se presupuestan por separado.',
      },
      {
        question: '¿Qué pasa si en obra algo no cuadra con el plano?',
        answer:
          'Paramos esa partida, lo documentamos con fotos y medidas y lo consultamos al estudio antes de seguir. Nada se resuelve a nuestro criterio, y el cambio, si lo hay, se presupuesta aparte.',
      },
      {
        question: '¿Quién prepara la comunicació prèvia de la obra?',
        answer:
          'Se reparte según el encargo: Reformix alinea obra y plazos con el trámite ante el Ayuntamiento y el proyectista aporta lo que corresponde a su firma. Lo fijamos por escrito al inicio.',
      },
    ],
  },
  {
    citySlug: 'sabadell',
    serviceSlug: 'reformas-salones',
    metaTitle: 'Reformas de salones en Sabadell | Presupuesto | Reformix',
    metaDescription:
      'Reforma de salones en Sabadell: suelos, paredes, iluminación y carpintería con presupuesto desglosado. Rozas, lijado y suelo agrupados en días laborables.',
    intro: [
      'Reformamos salones en Sabadell: suelos, paredes, iluminación y carpintería, o apertura hacia la cocina cuando la estructura lo permite. Precio cerrado sobre el alcance que vemos en visita.',
      'Rozas, lijado y colocación de suelo hacen ruido y polvo; los agrupamos en pocos días laborables para que el salón vuelva a usarse cuanto antes. Si tiras un tabique a cocina, contrastamos antes el trámite con el Ayuntamiento de Sabadell.',
    ],
    workAreasIntro:
      'Renovamos suelos y paredes, replanteamos la iluminación y cerramos con carpintería a medida en salones de Sabadell y del Vallès Occidental.',
    workAreas: [
      {
        heading: 'Suelos y paredes',
        body: 'Cambiamos el pavimento, reparamos y alisamos paredes y pintamos. Dejamos el nivel preparado antes de colocar suelo para evitar sorpresas después.',
      },
      {
        heading: 'Luz y electricidad',
        body: 'Replanteamos puntos de luz, enchufes y regulación según cómo se usa el salón. Las rozas se acotan y se tapan antes de pintar.',
      },
      {
        heading: 'Carpintería a medida',
        body: 'Estanterías, muebles de TV y zócalos que encajan con el salón. Se miden en obra para aprovechar cada rincón sin holguras.',
      },
    ],
    sectionsIntro:
      'El coste de reformar un salón lo mueven el suelo, si se abre a la cocina, la iluminación y la carpintería a medida. Presupuestamos por partidas después de ver la estancia.',
    sections: [
      {
        heading: 'Abrir a la cocina',
        body: 'El tabique a derribar, si hay carga estructural y el trámite municipal. Sin esto cerrado, el precio de un salón abierto no es comparable.',
      },
      {
        heading: 'Cambio de suelo',
        body: 'Los metros, el tipo de pavimento y si hay que retirar el existente y nivelar. Cambiar suelo con muebles dentro suma jornadas.',
      },
      {
        heading: 'Iluminación y rozas',
        body: 'Los puntos nuevos, el cuadro y las rozas necesarias. Una iluminación empotrada no cuesta igual que cambiar lámparas.',
      },
      {
        heading: 'Mueble a medida',
        body: 'Los metros lineales, los acabados y los herrajes del mueble. Medir en obra afecta a la precisión de la partida.',
      },
    ],
    faq: [
      {
        question: '¿Se puede reformar el salón con la casa habitada?',
        answer:
          'Separamos suelo, paredes, iluminación y carpintería después de verlo. Te dejamos el desglose por escrito para que compares cada partida con otras ofertas.',
      },
      {
        question: '¿Qué pasa si al abrir al salón el muro no es el esperado?',
        answer:
          'Acotamos el trabajo a retirar el suelo viejo, nivelar y colocar el nuevo, con zócalos. Pintura, luz y mobiliario quedan fuera salvo que los añadas.',
      },
      {
        question: '¿Se puede cambiar el suelo sin sacar todos los muebles?',
        answer:
          'Lo habitual es despejar la estancia, o hacerlo por zonas si el espacio lo permite. Lo vemos en visita para evitar polvo y golpes a lo que se queda.',
      },
      {
        question: '¿Podéis unir el salón y la cocina?',
        answer:
          'Primero miramos si la pared que los separa sostiene el forjado. Con eso claro presupuestamos la apertura y contrastamos con el Ayuntamiento de Sabadell el régimen que corresponde.',
      },
    ],
  },
  {
    citySlug: 'sabadell',
    serviceSlug: 'reformas-habitaciones',
    metaTitle: 'Reformas de habitaciones en Sabadell | Presupuesto | Reformix',
    metaDescription:
      'Reforma de habitaciones y dormitorios en Sabadell: suelos, armarios, iluminación y pintura con presupuesto desglosado y alcance escrito antes de empezar.',
    intro: [
      'Una habitación en Sabadell con la casa habitada: armarios que deben pasar por el portal, rozas para enchufes y polvo fino acotado a esa estancia. Precio cerrado sobre el dormitorio (o bloque) que medimos en visita — no un “paquete habitación” genérico.',
      'Ordenamos fases para que puedas seguir durmiendo en casa: lijado, rozas y montaje del armario en días laborables, empezando por lo más ruidoso.',
    ],
    workAreasIntro:
      'Renovamos paredes y suelo, instalamos armarios empotrados y replanteamos la luz en habitaciones de Sabadell y del Vallès Occidental.',
    workAreas: [
      {
        heading: 'Pintura y paredes',
        body: 'Reparamos fisuras, alisamos y pintamos o empapelamos. Si hay humedad visible, la revisamos antes de tapar con acabado nuevo.',
      },
      {
        heading: 'Armarios empotrados',
        body: 'Armarios a medida con puertas, baldas y cajoneras que aprovechan el hueco. Medimos en obra para que cierren sin holguras.',
      },
      {
        heading: 'Luz y electricidad',
        body: 'Puntos de luz, enchufes junto a la cama y mecanismos nuevos donde hacen falta. Las rozas se cierran antes del acabado final.',
      },
    ],
    sectionsIntro:
      'El coste de reformar una habitación depende del armario, el suelo, cuánta electricidad se añade y si se une con otra estancia. Presupuestamos cada bloque por separado, tras medir.',
    sections: [
      {
        heading: 'Unir dos habitaciones',
        body: 'El tabique a derribar, la carga estructural y el trámite municipal. Sin ver el muro, un precio cerrado sería una conjetura.',
      },
      {
        heading: 'Armario a medida',
        body: 'Los metros lineales, las puertas y el interior. Un armario de suelo a techo lleva más carpintería que uno bajo.',
      },
      {
        heading: 'Suelo y rodapié',
        body: 'Los metros, el tipo de pavimento y si se retira el existente. Una tarima flotante cuesta distinto que un suelo cerámico.',
      },
      {
        heading: 'Electricidad nueva',
        body: 'Los puntos añadidos, el cuadro y las rozas. Cambiar mecanismos pesa menos que tender circuitos nuevos.',
      },
    ],
    faq: [
      {
        question: '¿Cuánto tarda una habitación desde la visita hasta la entrega?',
        answer:
          'Contamos paredes, suelo, armario y electricidad tras verla. Te dejamos un desglose escrito de cada partida, no un total único para toda la habitación.',
      },
      {
        question: '¿Qué partidas separáis si solo hago el armario y la pintura?',
        answer:
          'Medimos el hueco, fabricamos o montamos el armario y rematamos pared y suelo del entorno. El resto de la habitación queda como está.',
      },
      {
        question: '¿Puedo dormir en casa mientras reformáis la habitación?',
        answer:
          'Normalmente sí, usando otra estancia. Ordenamos las fases por días y te avisamos de las jornadas más ruidosas para que puedas organizarte.',
      },
      {
        question: '¿Se pueden unir dos dormitorios en uno?',
        answer:
          'Es una redistribución: se revisa el muro que separa ambos cuartos y se estudia cómo quedan puertas, luz y armarios. El régimen lo contrastamos con el Ayuntamiento de Sabadell.',
      },
    ],
  },
  {
    citySlug: 'sabadell',
    serviceSlug: 'reformas-terrazas-balcones',
    metaTitle: 'Reformas de terrazas y balcones en Sabadell | Reformix',
    metaDescription:
      'Reforma de terrazas y balcones en Sabadell: suelo exterior, impermeabilización y cerramientos con presupuesto desglosado y trámite contrastado.',
    intro: [
      'Reformamos terrazas y balcones en Sabadell: suelo exterior, impermeabilizado, barandillas y cerramientos ligeros. Precio cerrado sobre lo que vemos en visita, con pendientes y desagües revisados.',
      'Una terraza mal sellada acaba en humedad en el piso de abajo. Revisamos el estado real antes de levantar el suelo y, si el cambio altera la imagen del edificio, contrastamos antes el trámite con el Ayuntamiento de Sabadell y la comunidad.',
    ],
    workAreasIntro:
      'Renovamos el solado, impermeabilizamos y cerramos con barandillas o cerramientos en terrazas y balcones de Sabadell y del Vallès Occidental.',
    workAreas: [
      {
        heading: 'Solado y pendientes',
        body: 'Retiramos el suelo dañado, rehacemos pendientes hacia el desagüe y colocamos un pavimento exterior adecuado al uso de la terraza.',
      },
      {
        heading: 'Impermeabilización',
        body: 'Aplicamos membrana en suelo, encuentros con pared y sumideros antes de volver a solar. Es lo que evita filtraciones en el piso inferior.',
      },
      {
        heading: 'Barandillas y cierres',
        body: 'Barandillas, celosías o cerramientos ligeros que encajan con la fachada. Se concretan con la comunidad antes de pedir material.',
      },
    ],
    sectionsIntro:
      'El coste de reformar una terraza o un balcón depende de lo que haya bajo el suelo, de la impermeabilización y de la barandilla o el cierre. Presupuestamos tras ver el estado del soporte.',
    sections: [
      {
        heading: 'Suelo exterior',
        body: 'Los metros, el tipo de pavimento y si hay que retirar el existente. Un suelo antideslizante pesa distinto que una tarima exterior.',
      },
      {
        heading: 'Impermeabilización',
        body: 'La membrana, los encuentros con pared y el estado del soporte. Sin sellar bien, el resto de la obra pierde sentido.',
      },
      {
        heading: 'Cerrar o proteger',
        body: 'El tipo de cerramiento, la altura de barandilla y los permisos. Un cierre acristalado se estudia aparte del resto.',
      },
      {
        heading: 'Acceso y vecinos',
        body: 'El peso del material, las escaleras y las franjas de ruido. Trabajar en exterior implica avisar a los vecinos de abajo.',
      },
    ],
    faq: [
      {
        question: '¿Qué imprevistos suelen mover el presupuesto de una terraza?',
        answer:
          'Contamos suelo, impermeabilización, remates y barandillas tras ver la terraza. El desglose escrito corresponde al estado real del soporte, no a un precio por metro.',
      },
      {
        question: '¿Qué tengo que contrastar con la comunidad antes de tocar la terraza?',
        answer:
          'Si el suelo está sano, acotamos el trabajo a membrana y encuentros con pared. Se decide en visita si basta o conviene renovar el solado a la vez.',
      },
      {
        question: '¿Puedo cerrar el balcón o la terraza?',
        answer:
          'Depende del tipo de cerramiento, de la comunidad y del Ayuntamiento, porque cambia la imagen del edificio. Lo contrastamos antes de presupuestar.',
      },
      {
        question: '¿Cómo evitáis humedades en el piso de abajo?',
        answer:
          'Comprobamos pendientes, sumideros y membrana antes de volver a colocar suelo. Una terraza bien sellada es lo que protege al vecino de abajo y a tu techo.',
      },
    ],
  },
  {
    citySlug: 'sabadell',
    serviceSlug: 'reformas-recibidores',
    metaTitle: 'Reformas de recibidores en Sabadell | Presupuesto | Reformix',
    metaDescription:
      'Reforma de recibidores y entradas en Sabadell: suelo, armarios, iluminación y revestimientos con presupuesto desglosado y obra rápida.',
    intro: [
      'El recibidor en Sabadell es la primera imagen y el paso diario de bolsas y zapatos: armario o banco a medida, luz y revestimientos con perímetro escrito. Obra corta, precio cerrado, sin abrir el resto del piso.',
      'Aunque sea pequeña, suena en el portal: concentramos demoliciones y solado en pocos días laborables y avisamos a la comunidad antes de picar. Si abres el tabique al salón, contrastamos el trámite antes de demoler.',
    ],
    workAreasIntro:
      'Renovamos suelo y paredes, instalamos armarios a medida y cuidamos la luz en recibidores de Sabadell y del Vallès Occidental.',
    workAreas: [
      {
        heading: 'Suelo y paredes',
        body: 'Suelos resistentes al paso y paredes que aguantan roces. El suelo se coloca nivelado con la puerta de entrada y con el resto de la casa.',
      },
      {
        heading: 'Armarios y bancos',
        body: 'Armarios, zapateros y bancos a medida que aprovechan el hueco. Se miden en obra para que cierren sin holguras.',
      },
      {
        heading: 'Luz y remates',
        body: 'Puntos de luz, apliques y pintura final. Una entrada bien iluminada se nota más que otras mejoras de mayor coste.',
      },
    ],
    sectionsIntro:
      'El coste de reformar un recibidor depende del armario, el suelo, la luz y si se abre al salón. Es una obra corta; presupuestamos cada partida tras medir el hueco.',
    sections: [
      {
        heading: 'Armario a medida',
        body: 'Los metros lineales, las puertas y el interior del mueble. Un armario hasta el techo pide más carpintería que uno bajo.',
      },
      {
        heading: 'Suelo y zócalo',
        body: 'Los metros, el tipo de pavimento y si hay desnivel con el resto de la casa. Cambiarlo suele implicar mover la puerta de entrada.',
      },
      {
        heading: 'Abrir al salón',
        body: 'El tabique a derribar, la carga estructural y el trámite municipal. Es un cambio de distribución, no un simple retoque.',
      },
      {
        heading: 'Iluminación nueva',
        body: 'Los puntos adicionales, el cuadro y las rozas necesarias. Una luz empotrada pide más trabajo que una lámpara de techo.',
      },
    ],
    faq: [
      {
        question: '¿Qué partidas deberían verse en el presupuesto de un recibidor?',
        answer:
          'Contamos suelo, paredes, armario e iluminación después de verlo. Te dejamos un desglose por escrito, porque un recibidor pequeño puede ser muy distinto de otro.',
      },
      {
        question: '¿Cómo es un encargo puntual de solo un banco con perchero?',
        answer:
          'Acotamos el trabajo a ese mueble: medida del hueco, fijación a pared y retoque de pintura alrededor. Suelo e iluminación se quedan como están salvo que los añadas.',
      },
      {
        question: '¿Compensa reformar solo el recibidor?',
        answer:
          'Sí si la entrada está desgastada o no tiene almacenaje. Es una obra corta que se nota cada día, y se puede hacer sin tocar el resto de la vivienda.',
      },
      {
        question: '¿Se puede abrir el recibidor al salón?',
        answer:
          'Es una apertura de tabique, y eso pide ver antes si hay carga. Con la visita hecha te decimos si es viable y qué trámite aplica ante el Ayuntamiento de Sabadell.',
      },
    ],
  },
];
