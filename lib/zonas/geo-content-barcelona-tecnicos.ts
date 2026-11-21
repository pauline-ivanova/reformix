/**
 * Geo-service landing copy for Barcelona — servicios técnicos (phase E3).
 * 12 leaf services: alicatado · pladur · ventanas · pintura-interior ·
 * instalacion-papel-pintado · aislamiento-termico-acustico · fontaneria ·
 * electricidad · calefaccion-climatizacion · carpinteria · albanileria ·
 * impermeabilizaciones
 */
import {
  barcelonaGeoDistricts,
  registerBarcelonaDistrictNotes,
} from './geo-districts-barcelona';
import type { GeoPageContent } from './types';

// ---------------------------------------------------------------------------
// H2 helpers (city-parametric headings for page templates)
// ---------------------------------------------------------------------------

export const WORK_AREAS_H2_TECNICOS: Record<string, (city: string) => string> = {
  alicatado: (city) => `Alicatado y solados en ${city}: replanteo, colocación y acabado`,
  pladur: (city) => `Pladur en ${city}: tabiquería ligera, forrado y falsos techos`,
  ventanas: (city) => `Cambio de ventanas en ${city}: medición, suministro y montaje`,
  'pintura-interior': (city) =>
    `Pintura interior en ${city}: preparación de soporte y capas de acabado`,
  'instalacion-papel-pintado': (city) =>
    `Papel pintado en ${city}: soporte preparado, colocación y juntas alineadas`,
  'aislamiento-termico-acustico': (city) =>
    `Aislamiento en ${city}: diagnóstico del origen y sistema prescrito`,
  fontaneria: (city) => `Fontanería en ${city}: avería, sustitución y ampliación de ramal`,
  electricidad: (city) => `Electricidad en ${city}: cuadro, circuitos e iluminación`,
  'calefaccion-climatizacion': (city) =>
    `Calefacción y clima en ${city}: diseño, equipo e instalación`,
  carpinteria: (city) => `Carpintería en ${city}: medición a medida, taller y montaje en piso`,
  albanileria: (city) => `Albañilería en ${city}: derribo controlado, cerramiento y remate`,
  impermeabilizaciones: (city) =>
    `Impermeabilizaciones en ${city}: diagnóstico de lámina y sistema garantizado`,
};

/** Leaf-tint only — no city (workAreas owns service×city). */
export const COMMERCIAL_H2_TECNICOS: Record<string, (city: string) => string> = {
  alicatado: () => `De qué depende el precio del alicatado`,
  pladur: () => `Qué cambia el coste de instalar pladur`,
  ventanas: () => `Qué pesa en el presupuesto de ventanas`,
  'pintura-interior': () => `De qué depende el precio de pintar`,
  'instalacion-papel-pintado': () =>
    `Qué mueve el presupuesto de papel pintado`,
  'aislamiento-termico-acustico': () =>
    `Factores que mueven el precio del aislamiento`,
  fontaneria: () => `Qué cambia el coste de la fontanería`,
  electricidad: () => `De qué depende el precio de la electricidad`,
  'calefaccion-climatizacion': () =>
    `Qué pesa en el presupuesto de calefacción`,
  carpinteria: () => `Cuándo sube el precio de la carpintería`,
  albanileria: () => `Qué mueve el presupuesto de albañilería`,
  impermeabilizaciones: () => `De qué depende impermeabilizar`,
};

/** Leaf-tint + city; not a second exact-match H2. */
export const LOCAL_CUES_H2_TECNICOS: Record<string, (city: string) => string> = {
  alicatado: (city) => `Acceso, cortes y ritmo de comunidad en ${city}`,
  pladur: (city) => `Trámite, residuos y ritmo de obra en ${city}`,
  ventanas: (city) => `Fachada, comunidad y franja de montaje en ${city}`,
  'pintura-interior': (city) => `Soporte real antes de la primera mano en ${city}`,
  'instalacion-papel-pintado': (city) =>
    `Preparación del muro y ventilación del pegamento en ${city}`,
  'aislamiento-termico-acustico': (city) =>
    `Dónde entra el frío y por dónde sale el ruido en ${city}`,
  fontaneria: (city) => `Bajante compartido y corte de agua mínimo en ${city}`,
  electricidad: (city) =>
    `Cuadro de finca y circuitos al uso actual del piso en ${city}`,
  'calefaccion-climatizacion': (city) =>
    `Unidad exterior, comunidad y normativa en ${city}`,
  carpinteria: (city) => `Huecos reales y tablero que cabe por el portal en ${city}`,
  albanileria: (city) =>
    `Muros de carga, secuencia de gremios y polvo acotado en ${city}`,
  impermeabilizaciones: (city) =>
    `Finca, lámina y responsabilidad de cubierta en ${city}`,
};

// ---------------------------------------------------------------------------
// District notes (leaf-specific; consumed by geo-districts-barcelona.ts)
// ---------------------------------------------------------------------------

export const DISTRICT_NOTES_TECNICOS: Record<string, Record<string, string>> = {
  // Scenario mode (4): soporte / acceso / yeso antiguo / stock mixto.
  alicatado: {
    'Ciutat Vella':
      'En finca antigua con bajantes irregulares el replanteo fija la pendiente real antes de pegar. Piezas y maquineta suben con franja de carga corta; sin eso el precio no cierra bien.',
    "l'Eixample":
      'Baños y cocinas a patio de luces: cortamos según el hueco medido, no el plano. La maquineta en el piso exige aviso a la comunidad; lo dejamos en el alcance desde la visita.',
    'Nou Barris':
      'Sobre yeso antiguo de bloques de décadas centrales la preparación del soporte suele pesar más que el pegado. Esa partida va escrita en el presupuesto, no como sorpresa a mitad de obra.',
    'Sant Martí':
      'Entre el Clot consolidado y las promociones de Poblenou el soporte pasa de fábrica a pladur. Comprobamos el sistema adhesivo antes de cerrar precio; no hay tarifa única para todo el distrito.',
  },
  // Scenario mode (4): attributable housing/proof tips — not one vignette per district.
  pladur: {
    "l'Eixample":
      'En trama consolidada (pasillos largos, estancias a patio) el encargo frecuente es cerrar o forrar sin tocar estructura. Si en visita aparece muro de carga, el alcance deja de ser solo pladur y lo dejamos escrito.',
    'Sarrià-Sant Gervasi':
      'En finca residencial de este distrito el encargo frecuente es alisar y rematar pladur (nichos, encuentros) antes del acabado. Medimos acceso y jornadas en visita; un caso no sirve de plantilla para todo Barcelona.',
    'Nou Barris':
      'En bloques de décadas centrales a veces encaja un trasdosado interior para confort térmico sin andamio de fachada — solo si el muro está sano y sin humedad activa. Si hay patología, primero saneamos o cambiamos de sistema.',
    'Sant Martí':
      'Entre el Clot consolidado y las promociones de Poblenou el soporte puede ser fábrica o pladur ya existente. Rehacer techo o tabique sobre sistemas distintos cambia precio y secuencia; lo medimos antes de presupuestar.',
  },
  // Scenario mode (4): patrimonio / trama / acceso / frente marítimo.
  ventanas: {
    'Ciutat Vella':
      'En finca con fachada protegida el cambio de carpintería puede exigir acuerdo de comunidad y régimen de obras antes del pedido. Medimos huecos reales; sin eso no hay cifra cerrada ni fecha de fábrica.',
    "l'Eixample":
      'En manzana Cerdà (patio o calle) el brief frecuente es sustituir huecos sin alterar la línea de fachada. Si el perfil nuevo cambia la estética del edificio, lo dejamos escrito y coordinamos con la comunidad antes de fabricar.',
    'Sarrià-Sant Gervasi':
      'Plantas altas o acceso irregular suelen pedir medios de elevación previstos en visita. Improvisar andamio el día del montaje alarga la obra y el coste; lo fijamos con el alcance.',
    'Sant Martí':
      'Entre el Clot consolidado y Poblenou o Diagonal Mar los huecos no son intercambiables. Medimos unidad a unidad; el pedido a fábrica va tras confirmar cotas reales de cada piso.',
  },
  // Scenario mode (4): finca antigua / altura / molduras / stock mixto.
  'pintura-interior': {
    'Ciutat Vella':
      'En finca antigua las paredes acumulan muchas capas: el masillado y el lijado suelen pesar más que las manos finales. El presupuesto separa preparación y pintura, y no se cierra sin ver cada estancia.',
    "l'Eixample":
      'Techos altos con moldura de escayola: pintar el techo pide torre o andamio bajo y más horas de masilla. Por eso se presupuesta por estancia y no por metro cuadrado.',
    'Sarrià-Sant Gervasi':
      'Pisos amplios con muchas estancias y puertas de madera: conviene pintar por zonas para seguir viviendo en el resto de la casa. El orden de las estancias se acuerda en la visita.',
    'Sant Martí':
      'Del Clot a Poblenou conviven pisos antiguos y obra nueva: en lo antiguo se rasca y se masilla, en lo nuevo basta con imprimar y dar manos. Se mide estancia a estancia antes de dar precio.',
  },
  'instalacion-papel-pintado': {
    "l'Eixample":
      'Techos altos y molduras: la línea de plomo y el encaje del dibujo se fijan midiendo el desplome real, no el plano. La preparación bajo moldura pesa más que el pegado del panel.',
    'Sarrià-Sant Gervasi':
      'Con boiserie, nichos o zócalo alto el papel se corta por tramos y las juntas se alinean con calma. Esa preparación marca las jornadas más que el pegado en sí.',
    'Nou Barris':
      'Yeso antiguo puede absorber el pegamento de forma irregular. Prueba en zona oculta y, si hace falta, imprimación selladora antes de tender el rollo completo.',
    'Sant Martí':
      'Pared de fábrica antigua o pladur de obra nueva: no se prepara igual. Se comprueba qué lleva cada pared antes de presupuestar imprimación y colocación.',
  },
  // Scenario mode (4): fachada protegida / ruido lateral / puentes / frente marítimo.
  'aislamiento-termico-acustico': {
    'Ciutat Vella':
      'Cuando la fachada histórica no se puede tocar, el encargo frecuente es trasdosado o inyección interior. Prescribimos el sistema al soporte visto; el alcance se escribe antes de taladrar.',
    "l'Eixample":
      'En trama consolidada el ruido lateral entre pisos puede pedir doble hoja o trasdosado acústico. Medimos la partición antes de proponer sistema: no hay solución única de catálogo.',
    'Nou Barris':
      'En bloques de décadas centrales los puentes térmicos en pilares a veces se resuelven con trasdosado continuo o inyección si hay cámara. Separamos obra de instalación en el precio.',
    'Sant Martí':
      'Entre el Clot consolidado y Poblenou o Diagonal Mar cambian viento, ruido y soporte. Priorizamos fachada interior o mejora de huecos según el brief; lo medimos antes de presupuestar.',
  },
  // Scenario mode (4): finca antigua / rozas / pendiente / ramal al límite.
  fontaneria: {
    'Ciutat Vella':
      'Bajantes y ramales de finca antigua: separamos avería puntual de renovación de ramal. Acceso al cuarto de contadores y corte de agua se fijan antes de intervenir.',
    "l'Eixample":
      'Reparar fuga o trazar rozas nuevas sin abrir más de lo necesario. El alcance decide si es fontanería puntual o ya entra en reforma de baño o cocina; lo dejamos escrito.',
    'Sarrià-Sant Gervasi':
      'En fincas de ladera o con varias alturas la presión puede variar entre plantas. Se mide en visita antes de cerrar el precio y se ajusta si hace falta.',
    'Nou Barris':
      'En instalaciones originales al límite separamos reparación puntual de sustitución de ramal. El presupuesto deja claro qué se toca y por dónde va el nuevo trazado.',
  },
  // Scenario mode (4): trama / acceso cuadro / fusibles / stock mixto.
  electricidad: {
    "l'Eixample":
      'En trama consolidada con patio de luces diferenciamos puntos de luz de circuitos de potencia. Las rozas se concentran para no destrozar un enlucido nuevo del piso.',
    Gràcia:
      'Acceso y etiquetado del cuadro (a menudo en sótano) se revisan en la visita. No tocamos circuitos fuera del alcance, aunque la instalación de la finca sea antigua.',
    'Nou Barris':
      'En bloques de décadas centrales el paso de fusibles a magnetotérmicos suele ir en el alcance. El presupuesto distingue cuadro de puntos de luz por estancia.',
    'Sant Martí':
      'Entre el Clot antiguo y las promos de Poblenou el brief de consumo no es el mismo. Diseñamos circuitos al uso real del propietario, no a un estándar genérico de distrito.',
  },
  // Scenario mode (4): patio/comunidad, trama histórica, cubierta, frente marítimo.
  'calefaccion-climatizacion': {
    "l'Eixample":
      'Patio de luces y fachada compartida: ubicar la condensadora suele exigir acuerdo de comunidad antes del pedido. Trazamos conductos sin abrir más de lo necesario; sin ubicación exterior no hay equipo cerrado.',
    Gràcia:
      'En calles de trama histórica colocar la unidad exterior sin romper la estética del edificio pide coordinación con la comunidad y, a veces, consulta municipal. Lo resolvemos en visita, no el día del montaje.',
    'Sarrià-Sant Gervasi':
      'Cubierta o patio propio permiten más opciones, pero grúa y acceso de mantenimiento se prevén desde el diseño. Dejarlo para el día de la instalación alarga plazo y coste.',
    'Sant Martí':
      'En frente marítimo la salinidad condiciona el modelo de unidad exterior. Especificamos tratamiento adecuado; Poblenou interior se diagnostica con otro criterio de exposición.',
  },
  // Scenario mode (4): huecos irregulares / ascensor / portal / molduras.
  carpinteria: {
    'Ciutat Vella':
      'En finca antigua los huecos rara vez son estándar: carpintería a medida es la norma. Medimos piso a piso; sin cotas reales no hay pedido a taller ni precio cerrado.',
    "l'Eixample":
      'En pisos altos el ascensor útil manda el largo del tablero. Piezas que no entran se diseñan modulares o se cortan fuera; lo resolvemos en visita, no el día de la entrega.',
    Gràcia:
      'Calles estrechas y portales justos: tableros y puertas llegan en dimensiones que el portal puede asumir. Si no, cortamos fuera y ensamblamos en el piso sin dañar la escalera.',
    'Sarrià-Sant Gervasi':
      'Fincas con altura generosa y molduras: puertas y armarios respetan el detalle o se diseñan en contraste limpio. Cerramos acabado y herraje con el cliente antes del taller.',
  },
  // Scenario mode (4): finca antigua, trama Cerdà, parcelas irregulares, bloques centrales.
  albanileria: {
    'Ciutat Vella':
      'En finca antigua con fábrica de ladrillo macizo el primer paso es separar tabique de muro de carga. Sin esa lectura no hay derribo ni presupuesto válido; lo comprobamos antes del primer golpe.',
    "l'Eixample":
      'En distribuciones de ladrillo el encargo frecuente es derribo parcial y reconstrucción de huecos. La albañilería va antes que el resto de gremios para no abrir el mismo piso dos veces.',
    Gràcia:
      'Parcelas irregulares y medianeras pueden esconder rellenos históricos. Abrimos cata antes de presupuestar un derribo total; la sorpresa al abrir se documenta y no se improvisa en obra.',
    'Nou Barris':
      'En bloques de décadas centrales el brief suele ser tabique nuevo de ladrillo o bloque según uso. Polvo y runa se acotan para no contaminar zonas ya terminadas del piso.',
  },
  // Scenario mode (4): terraza/cubierta finca, patio, pendiente, frente marítimo.
  impermeabilizaciones: {
    'Ciutat Vella':
      'Cubierta plana o terraza de finca histórica: si el elemento es común, la intervención se coordina con la comunidad. Diagnosticamos la lámina antes de proponer sistema o cifra cerrada.',
    "l'Eixample":
      'Filtración lateral o cubierta de patio de luces pide sistema específico. No asumimos que un remiendo de masilla basta; vemos el estado de la lámina existente en visita.',
    'Sarrià-Sant Gervasi':
      'Pendiente, sumideros y acceso irregular mandan el diseño del sistema. Levantamos la cubierta real; no aplicamos un catálogo genérico sin ver lámina y evacuación.',
    'Sant Martí':
      'En el frente marítimo viento y salinidad exigen membrana con especificación adecuada. Poblenou interior se diagnostica con otro criterio de exposición y soporte.',
  },
};

registerBarcelonaDistrictNotes(DISTRICT_NOTES_TECNICOS);

// ---------------------------------------------------------------------------
// GeoPageContent — 12 servicios técnicos en Barcelona
// ---------------------------------------------------------------------------

export const GEO_PAGE_CONTENT_BARCELONA_TECNICOS: GeoPageContent[] = [
  // 1 ─ ALICATADO
  {
    citySlug: 'barcelona',
    serviceSlug: 'alicatado',
    metaTitle: 'Alicatado y solados en Barcelona | Presupuesto | Reformix',
    metaDescription:
      'Alicatado y solados en Barcelona con presupuesto cerrado. Factores de precio, tipologías de soporte y acceso de material en finca.',
    intro: [
      'Alicatamos baños, cocinas y suelos en Barcelona como partida propia: preparación del soporte, colocación y rejuntado. Si solo necesitas nuevo revestimiento sin tocar fontanería, este es el servicio.',
      'Quien alicata en piso habitado suele vivir ya en la finca: el riesgo real es el polvo fino, los cortes ruidosos y la subida de piezas pesadas. Acotamos maquineta, franjas y acceso antes del primer día.',
    ],
    workAreasIntro:
      'Preparación del soporte, colocación con cortes limpios y rejuntado en viviendas de Barcelona, adaptando el trabajo al estado del muro y al acceso de la finca.',
    workAreas: [
      {
        heading: 'Soporte y nivelación',
        body: 'Revisamos humedad, desplome y planeidad de pared o suelo. Sin soporte sano el adhesivo no dura; esa partida queda escrita antes de pegar.',
      },
      {
        heading: 'Colocación y cortes',
        body: 'Replanteo según el diseño, adhesivo al soporte real y cortes limpios. Piezas de gran formato se calculan antes de pedir el material a almacén.',
      },
      {
        heading: 'Rejuntado y sellado',
        body: 'Rejuntado con color elegido, sellado de juntas de movimiento y limpieza final. El acabado visible se cierra antes de retirar protecciones.',
      },
    ],
    sectionsIntro:
      'El coste de alicatar depende del estado del soporte, los m², el formato de pieza y el acceso de material. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Baño puntual',
        body: 'Los m², el formato de pieza, los encuentros con plato o bañera y si el soporte necesita preparación. Sin tocar fontanería el alcance queda acotado a revestimiento.',
      },
      {
        heading: 'Cocina o office',
        body: 'La banda de trabajo, los recortes en enchufes y la unión con encimera. Una cocina abierta al estar no se presupuesta como un baño cerrado.',
      },
      {
        heading: 'Gran formato',
        body: 'El peso de las piezas, la maquineta de corte y la subida por portal o ascensor. Franjas de carga y ruido van en el alcance desde la visita.',
      },
      {
        heading: 'Soporte irregular',
        body: 'El saneado, la nivelación y si hay humedad detrás del alicatado viejo. No es el mismo precio que un muro sano de pladur listo para pegar.',
      },
    ],
    districts: barcelonaGeoDistricts('alicatado', {
      title: 'Tipologías de alicatado que sí cambian el planteamiento',
      intro:
        'Alicatamos en los diez distritos. Estas cuatro tipologías de soporte y acceso mandan el replanteo; en el resto aplicamos la misma visita previa y el mismo desglose por m².',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué debería ver desglosado en un presupuesto de alicatado?',
        answer:
          'Contamos soporte, metros útiles, formato de pieza y acceso de material a la finca. Tras ver el baño o la cocina te dejamos el desglose escrito, no una tarifa genérica por m².',
      },
      {
        question: '¿Qué pasa si al picar el alicatado el soporte sale peor de lo previsto?',
        answer:
          'Visita y medidas, preparación del soporte acordada, colocación y rejuntado acotados a esa estancia, y limpieza final. El resto del piso queda fuera del perímetro de obra.',
      },
      {
        question: '¿Alicatáis sin cambiar la fontanería del baño?',
        answer:
          'Sí, si el soporte está sano y no hace falta mover tomas ni desagües. Si al abrir aparece humedad, lo documentamos antes de ampliar el alcance.',
      },
      {
        question: '¿Qué ocurre si el soporte está en mal estado?',
        answer:
          'Lo diagnosticamos en visita o con cata mínima. Preparar el soporte va en el presupuesto: preferimos decirlo antes que descubrirlo con la pared abierta.',
      },
    ],
  },

  // 2 ─ PLADUR
  {
    citySlug: 'barcelona',
    serviceSlug: 'pladur',
    metaTitle: 'Pladur y falsos techos en Barcelona | Presupuesto | Reformix',
    metaDescription:
      'Tabiquería, trasdosados y falsos techos en Barcelona con presupuesto cerrado. Factores de precio, tipologías de finca y retirada de obra en el alcance.',
    intro: [
      'Montamos tabiques de pladur, trasdosados y falsos techos en Barcelona como partida propia, no como reforma integral. Si solo necesitas cerrar una habitación o forrar una pared, este es el servicio.',
      'Quien pide un tabique suelto suele vivir ya en el piso: el riesgo real es el polvo fino y alargar la obra por varias estancias. Acotamos el perímetro, el sistema de placa y la franja de trabajo antes de pedir el material.',
    ],
    workAreasIntro:
      'Hacemos tabiques, trasdosados y falsos techos en viviendas y locales de Barcelona, adaptando el sistema al estado del inmueble y al uso de cada estancia.',
    workAreas: [
      {
        heading: 'Tabiquería ligera',
        body: 'Cerrar o redistribuir estancias con cartón-yeso cuando el uso lo permite. Menos polvo y obra húmeda que el ladrillo; el sistema concreto se fija en visita.',
      },
      {
        heading: 'Trasdosados y forro',
        body: 'Forro de fachada o medianera para aislamiento térmico o acústico. El sistema sigue al soporte real del muro, no a un trasdosado único de catálogo.',
      },
      {
        heading: 'Falsos techos',
        body: 'Techos registrables o continuos para bajar cota o esconder instalaciones. La altura final se decide midiendo el forjado y lo que ya hay encima, no por ficha de fabricante.',
      },
    ],
    sectionsIntro:
      'El coste de instalar pladur depende del tipo de sistema, las medidas, el estado del soporte y los acabados. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Tabique interior',
        body: 'Metros lineales, altura, número de placas, si lleva lana (acústica o térmica) y si hay puerta o paso. Si hace falta derribo previo, lo presupuestamos como partida aparte.',
      },
      {
        heading: 'Falso techo a cota',
        body: 'Los m², el salto de altura, los puntos de luz, los registros y las instalaciones que haya que esconder o respetar. La cota definitiva sale del piso medido, no de un plano genérico.',
      },
      {
        heading: 'Trasdosado de muro',
        body: 'El estado del soporte, la humedad y el tipo de aislamiento. Si la base está dañada o húmeda, hace falta sanear o cambiar de sistema antes de forrar — no es el mismo precio que un muro sano.',
      },
      {
        heading: 'Baño con pladur',
        body: 'La placa hidrofugada, la impermeabilización bajo el alicatado y los encuentros con plato o bañera. Sin eso, el presupuesto no es comparable al de un dormitorio seco.',
      },
    ],
    districts: barcelonaGeoDistricts('pladur', {
      title: 'Tipologías de pladur que sí cambian el planteamiento',
      intro:
        'Instalamos pladur en toda la ciudad. Estas cuatro tipologías de finca son las que más cambian sistema y polvo fino; en el resto aplicamos la misma lógica de visita y alcance escrito.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué partidas debería ver para comparar dos presupuestos de pladur?',
        answer:
          'Según sistema, medidas, soporte y acabados de tu piso. Tras la visita te dejamos partidas desglosadas por escrito: así ves qué mueve el precio sin una tarifa genérica por m².',
      },
      {
        question: '¿Se puede hacer el pladur con el piso habitado?',
        answer:
          'Visita y medidas, sistema de placa acordado, montaje acotado a la estancia, juntas y preparación para pintura, y retirada de recortes según lo incluido en el alcance. Sin convertir el resto del piso en obra.',
      },
      {
        question: '¿Hace falta permiso para montar un tabique de pladur?',
        answer:
          'Depende: acabar sin cambiar la distribución no es lo mismo que cerrar o mover estancias. En Barcelona la redistribución interior suele ir por comunicación de obra menor; lo contrastamos (consulta previa si hace falta) antes de atornillar.',
      },
      {
        question: '¿Puedo cerrar un baño solo con pladur?',
        answer:
          'Sí, si el uso y la humedad lo permiten: placa hidrofugada e impermeabilización adecuada. Sistema y metros quedan en el alcance; no usamos la misma placa que en un dormitorio.',
      },
    ],
  },

  // 3 ─ VENTANAS
  {
    citySlug: 'barcelona',
    serviceSlug: 'ventanas',
    metaTitle: 'Ventanas y carpintería de aluminio en Barcelona | Reformix',
    metaDescription:
      'Cambio de ventanas en Barcelona con presupuesto cerrado. Factores de precio, tipologías de hueco y montaje tras pedido a fábrica.',
    intro: [
      'Cambiamos ventanas y carpintería de aluminio en Barcelona como partida propia: medición en el piso, pedido a taller o fábrica y montaje con alcance escrito. Si solo necesitas sustituir huecos, este es el servicio.',
      'Quien pide un cambio de ventanas en piso habitado depende del pedido a medida: una vez en fábrica no hay marcha atrás. Si la carpintería altera la fachada, la comunidad entra antes del montaje.',
    ],
    workAreasIntro:
      'Medimos huecos, gestionamos el pedido a fábrica y montamos la carpintería en viviendas de Barcelona, adaptando el perfil al hueco real y a la fachada del edificio.',
    workAreas: [
      {
        heading: 'Medición y pedido',
        body: 'Cada hueco se mide en el piso. Perfil, rotura de puente térmico, persiana y color quedan fijados antes de fabricar; sin cotas reales no hay pedido.',
      },
      {
        heading: 'Retirada y montaje',
        body: 'Desmontamos la carpintería existente, preparamos el recercado y montamos la nueva sin dañar fachada ni alfeizar. Sellados de perímetro van en el alcance.',
      },
      {
        heading: 'Vidrio y sellados',
        body: 'Doble o triple acristalamiento según confort y orientación. El tipo de vidrio se cierra antes del pedido, no cuando llega el material a la finca.',
      },
    ],
    sectionsIntro:
      'El coste de cambiar ventanas depende del número de huecos, el perfil, el vidrio y el acceso al montaje. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Una sola ventana',
        body: 'El hueco medido, el perfil, el vidrio y si hay persiana o tapajuntas a rehacer. Una unidad se presupuesta igual de cerrada que un lote; no usamos tarifa mínima opaca.',
      },
      {
        heading: 'Varias unidades',
        body: 'La repetición de tipologías, el acceso a fachada y si la comunidad debe aprobar el cambio visual. El desglose separa cada hueco cuando las cotas no coinciden.',
      },
      {
        heading: 'Hueco a medida',
        body: 'Jambas irregulares, alfeizar y si hay que adaptar el marco al muro existente. Sin visita o croquis fiable no cerramos el pedido a fábrica.',
      },
      {
        heading: 'Vidrio especial',
        body: 'Acústico, de control solar o triple cámara según orientación y ruido. No es el mismo precio que un doble estándar; queda escrito en el alcance.',
      },
    ],
    districts: barcelonaGeoDistricts('ventanas', {
      title: 'Tipologías de ventanas que sí cambian el planteamiento',
      intro:
        'Sustituimos carpintería en los diez distritos. Estas cuatro tipologías de fachada y portal mandan el montaje; en el resto medimos y pedimos a fábrica tras la misma visita.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Cuánto tarda de verdad el cambio de ventanas desde la medida hasta el montaje?',
        answer:
          'Partimos de huecos medidos, perfil, vidrio, persianas y acceso de montaje. Tras la visita (o croquis fiable) te dejamos unidades desglosadas: sin cotas reales no hay cifra cerrada ni pedido a fábrica.',
      },
      {
        question: '¿Qué tengo que avisar a la comunidad antes de cambiar ventanas?',
        answer:
          'Medimos ese hueco, confirmamos perfil y vidrio, fabricamos solo esa unidad y montamos en franja acordada. El resto de la fachada queda fuera del perímetro de obra.',
      },
      {
        question: '¿Hace falta permiso para cambiar la carpintería de fachada?',
        answer:
          'Depende del edificio: si el modelo es similar a menudo basta avisar a la comunidad; en fachada protegida puede exigir trámite municipal. Lo contrastamos antes de fabricar.',
      },
      {
        question: '¿Cuándo fijáis el día de montaje?',
        answer:
          'Cuando la fábrica confirma la llegada del perfil medido (suele ser varias semanas). No reservamos día en la finca hasta tener fecha real — evita huecos abiertos sin carpintería.',
      },
    ],
  },

  // 4 ─ PINTURA-INTERIOR
  {
    citySlug: 'barcelona',
    serviceSlug: 'pintura-interior',
    metaTitle: 'Pintura interior en Barcelona | Presupuesto | Reformix',
    metaDescription:
      'Pintura interior en Barcelona con presupuesto cerrado. Factores de precio, tipologías de soporte y fases en piso habitado.',
    intro: [
      'Pintamos interiores de vivienda en Barcelona: preparación de paredes y techos, imprimación y manos de acabado. Es el servicio para cuando solo hay que pintar, sin reformar el resto del piso.',
      'Lo que más mueve el precio no es la pintura sino lo que hay debajo: gotelé, techos altos de finca antigua, molduras de escayola o manchas de humedad vieja. Lo vemos en la visita y lo apuntamos por estancia.',
    ],
    workAreasIntro:
      'Preparamos el soporte, imprimimos y damos las manos de acabado en viviendas de Barcelona. Las jornadas dependen de lo que haya debajo de la pintura.',
    workAreas: [
      {
        heading: 'Preparar la pared',
        body: 'Quitar gotelé o pintura suelta, tapar grietas, masillar y lijar. Es la parte que no se ve y la que decide cuánto dura el acabado.',
      },
      {
        heading: 'Imprimar y sellar',
        body: 'Imprimación según el soporte (yeso, pladur o pintura previa) para que el color agarre igual. No se salta para ganar un día.',
      },
      {
        heading: 'Aplicar el color',
        body: 'Una o dos manos según el tono. Cubrir un rojo intenso o un papel anterior pide más capas, y lo decimos antes de empezar.',
      },
    ],
    sectionsIntro:
      'El coste de pintar depende del estado del soporte, los m², la altura libre y si el piso está habitado. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Estancia seca',
        body: 'Los m², el color de base y si el soporte está sano. Un dormitorio de pladur nuevo no se presupuesta como una pared con humedad vieja.',
      },
      {
        heading: 'Techos altos',
        body: 'La altura libre, los medios de trabajo y el tiempo de masillado. En finca antigua el techo suele pesar más que las paredes.',
      },
      {
        heading: 'Molduras y detalle',
        body: 'El repasado de escayola, los encuentros y el lijado fino. La preparación bajo moldura no entra en un precio tipo por metro.',
      },
      {
        heading: 'Piso habitado',
        body: 'La protección de muebles, el orden por estancias y las franjas de trabajo. Coordinamos para dejar zonas habitables entre jornadas.',
      },
    ],
    districts: barcelonaGeoDistricts('pintura-interior', {
      title: 'Tipos de soporte que cambian las jornadas de pintura',
      intro:
        'Pintamos en los diez distritos de Barcelona. Estos cuatro tipos de finca son los que más cambian la preparación; en el resto aplicamos la misma visita previa y el mismo presupuesto por estancia.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué partidas mueven de verdad un presupuesto de pintura?',
        answer:
          'Medimos estancias y altura, miramos el estado de paredes y techos y separamos la preparación (masilla, lijado, imprimación) de las manos de acabado. Así ves cuánto va en pintar y cuánto en dejar la pared lista.',
      },
      {
        question: '¿Se puede pintar una sola habitación?',
        answer:
          'Sí. Protegemos esa estancia, preparamos lo que haga falta y damos imprimación y manos. El resto del piso queda fuera de la obra y sigue usable.',
      },
      {
        question: '¿Cuántas manos hacen falta para cambiar de color?',
        answer:
          'Entre una y tres, según el tono de partida y el soporte: pasar de rojo o de papel a blanco necesita más capas que repintar un blanco roto. Lo estimamos en visita y queda en el presupuesto.',
      },
      {
        question: '¿Qué hacéis si hay humedad o salitre en la pared?',
        answer:
          'Paramos esa pared y te lo enseñamos. Pintar encima de humedad activa no la arregla: hay que localizar el origen (cubierta, bajante, filtración) y, si procede, mover la pintura a después de sanearlo.',
      },
    ],
  },

  // 5 ─ INSTALACION-PAPEL-PINTADO
  {
    citySlug: 'barcelona',
    serviceSlug: 'instalacion-papel-pintado',
    metaTitle: 'Instalación de papel pintado en Barcelona | Reformix',
    metaDescription:
      'Papel pintado en Barcelona con presupuesto cerrado. Factores de precio, tipologías de soporte y preparación antes del primer panel.',
    intro: [
      'Instalamos papel pintado en Barcelona como partida propia: preparación del soporte, imprimación, colocación y alineación de juntas. No es un apéndice de la pintura — el soporte y el tiempo son distintos.',
      'Pared irregular, humedad oculta o papel viejo mal retirado hacen fracasar una instalación cara. Evaluamos el soporte en visita y acotamos el perímetro antes de abrir el primer rollo.',
    ],
    workAreasIntro:
      'Preparación del muro, colocación alineada y acabado limpio en viviendas y locales de Barcelona, adaptando el trabajo al soporte real de cada estancia.',
    workAreas: [
      {
        heading: 'Preparación y soporte',
        body: 'Retirada de papel previo, masillado, lijado e imprimación específica. Sin soporte sano el papel se despega; esa partida queda escrita antes de pegar.',
      },
      {
        heading: 'Colocación y juntas',
        body: 'Línea de plomo, encaje del dibujo y pegado panel a panel. Papel de gran formato o diseño exigente necesita más tiempo de posicionado: lo medimos en visita.',
      },
      {
        heading: 'Acabado y limpieza',
        body: 'Recortes en zócalo y techo, sellado de juntas si aplica y limpieza de adhesivo. El acabado visible se cierra con la estancia usable.',
      },
    ],
    sectionsIntro:
      'El coste de instalar papel pintado depende del estado del soporte, los m², el tipo de papel y si hay que retirar el anterior. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Pared de acento',
        body: 'Los m², el encaje del dibujo, la altura libre y si hace falta masilla bajo moldura. Una sola pared bien preparada no se presupuesta como un dormitorio completo.',
      },
      {
        heading: 'Estancia entera',
        body: 'El número de paredes, rincones, interruptores y el diseño del papel. Más encuentros = más recortes y tiempo de alineación.',
      },
      {
        heading: 'Retirada previa',
        body: 'Capas previas, adhesivo endurecido y el estado del yeso debajo. Si al retirar aparece humedad o yeso débil, lo documentamos antes de seguir.',
      },
      {
        heading: 'Soporte irregular',
        body: 'El saneado, la imprimación selladora y si hace falta esperar a otra partida (fontanería / impermeabilización). No es el mismo precio que un muro sano de pladur.',
      },
    ],
    districts: barcelonaGeoDistricts('instalacion-papel-pintado', {
      title: 'Tipologías de papel pintado que sí cambian el planteamiento',
      intro:
        'Cubiertos los distritos. Estas cuatro tipologías (molduras Eixample, boiserie Sarrià, yeso absorbente, fábrica vs pladur) mandan la preparación; en el resto aplicamos la misma visita y el mismo perímetro de polvo.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué hay que revisar en la pared antes de presupuestar el papel?',
        answer:
          'Contamos preparación del muro, metros útiles, tipo de papel (liso, vinílico, gran formato) y retirada del anterior si existe. Tras ver la pared te dejamos el desglose escrito, no un precio tipo de catálogo.',
      },
      {
        question: '¿Se puede empapelar con la vivienda habitada?',
        answer:
          'Medimos y preparamos solo esa pared, alineamos juntas y dibujo con el techo real y limpiamos adhesivo al terminar. El resto de la estancia queda fuera del perímetro de obra.',
      },
      {
        question: '¿Retiráis el papel antiguo antes de instalar el nuevo?',
        answer:
          'Sí, cuando la preparación completa está en el alcance. Si el soporte debajo está dañado, lo documentamos antes de proponer reparaciones no previstas.',
      },
      {
        question: '¿Qué ocurre si aparece humedad al preparar la pared?',
        answer:
          'Lo documentamos y avisamos. Pegar papel nuevo sobre humedad activa anula la instalación; primero va el origen (fontanería o impermeabilización) si hace falta.',
      },
    ],
  },

  // 6 ─ AISLAMIENTO-TERMICO-ACUSTICO
  {
    citySlug: 'barcelona',
    serviceSlug: 'aislamiento-termico-acustico',
    metaTitle: 'Aislamiento térmico y acústico en Barcelona | Reformix',
    metaDescription:
      'Aislamiento térmico y acústico en Barcelona con presupuesto cerrado. Factores de precio, tipologías de soporte y sistema prescrito al origen.',
    intro: [
      'Mejoramos el aislamiento térmico o acústico en Barcelona como partida propia: trasdosados, inyección de cámara o suelos flotantes. Si solo necesitas tratar frío o ruido sin reformar el piso entero, este es el servicio.',
      'Quien pide aislamiento suele vivir ya en la vivienda: sin diagnosticar por dónde entra el frío o el ruido, el sistema puede ser el equivocado. Visitamos antes de proponer solución.',
    ],
    workAreasIntro:
      'Diagnosticamos el origen, prescribimos el sistema y ejecutamos el montaje en viviendas de Barcelona, adaptando la solución al soporte real de cada muro.',
    workAreas: [
      {
        heading: 'Diagnóstico de origen',
        body: 'Localizamos la vía de frío o ruido antes de proponer solución. Un puente en pilar no se trata igual que una fachada sin cámara.',
      },
      {
        heading: 'Sistema prescrito',
        body: 'Trasdosado, inyección, lana o membrana según el caso. Prescribimos al soporte real del muro, no a un catálogo único.',
      },
      {
        heading: 'Montaje y sellado',
        body: 'Ejecución sin puentes en el sistema elegido, con sellados perimetrales. Un trasdosado mal sellado no cumple lo que promete.',
      },
    ],
    sectionsIntro:
      'El coste de aislar depende del origen del problema, el sistema prescrito, los metros y el estado del soporte. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Trasdosado interior',
        body: 'Los m², el tipo de placa, si lleva lana y el estado del muro. Si hay humedad activa, primero saneamos o cambiamos de sistema.',
      },
      {
        heading: 'Inyección de cámara',
        body: 'El espesor de cámara, el acceso para taladros y si la fábrica está sana. Sin cámara usable no hay inyección viable.',
      },
      {
        heading: 'Suelo flotante',
        body: 'Los m², la cota disponible y el tipo de isolante. No es el mismo precio que un trasdosado de pared seca.',
      },
      {
        heading: 'Medianera acústica',
        body: 'La partición existente, la frecuencia del ruido y si hace falta doble hoja. Medimos antes de proponer el sistema.',
      },
    ],
    districts: barcelonaGeoDistricts('aislamiento-termico-acustico', {
      title: 'Tipologías de aislamiento que sí cambian el planteamiento',
      intro:
        'Aislamos en toda Barcelona. Estas cuatro tipologías de soporte y ruido son las que más cambian el sistema; en el resto diagnosticamos igual antes de forrar.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué debería incluir el presupuesto antes de forrar una pared?',
        answer:
          'Partimos del origen (frío o ruido), del sistema viable y de los metros reales. Tras la visita te dejamos el desglose escrito; no vendemos kilos de material a ciegas.',
      },
      {
        question: '¿Dónde acaba el aislamiento puntual y empieza una reforma integral?',
        answer:
          'Diagnosticamos esa medianera o fachada interior, acordamos el sistema y montamos solo ese perímetro. El resto del piso queda fuera de la obra.',
      },
      {
        question: '¿Trasdosado o doble hoja contra ruido de vecinos?',
        answer:
          'Depende de la frecuencia del ruido y del tipo de pared. Sin ver el soporte no recomendamos uno u otro; la visita es el paso previo al presupuesto.',
      },
      {
        question: '¿El SATE exterior exige trámite municipal?',
        answer:
          'Sí, suele pedir acuerdo de comunidad y, en fachadas protegidas, puede no ser viable. El aislamiento interior del piso sigue otro régimen; lo aclaramos en visita.',
      },
    ],
  },

  // 7 ─ FONTANERIA
  {
    citySlug: 'barcelona',
    serviceSlug: 'fontaneria',
    metaTitle: 'Fontanería en Barcelona | Presupuesto cerrado | Reformix',
    metaDescription:
      'Fontanería en Barcelona con presupuesto cerrado. Factores de precio, tipologías de ramal y diagnóstico antes de levantar.',
    intro: [
      'Reparamos, sustituimos o ampliamos fontanería en Barcelona sin reformar el baño: una fuga, un ramal antiguo o tomas nuevas para lavadora y cocina. Es el servicio cuando el problema es el agua y no los acabados.',
      'Lo difícil suele ser decidir dónde abrir. Localizamos antes de levantar, y si el corte de agua o el bajante afectan a otros vecinos, se avisa a la comunidad con antelación.',
    ],
    workAreasIntro:
      'Diagnosticamos sin romper, reparamos o renovamos según el estado y dejamos el piso en orden en viviendas de Barcelona, a la medida de la finca.',
    workAreas: [
      {
        heading: 'Diagnóstico sin romper',
        body: 'Revisamos contador, presión y recorrido visible antes de proponer abrir nada. Si hace falta una cata, la acotamos y la presupuestamos aparte.',
      },
      {
        heading: 'Reparar o renovar',
        body: 'Una fuga puntual se arregla; un ramal agotado se sustituye. Te explicamos qué hemos visto para que decidas con datos, no con prisas.',
      },
      {
        heading: 'Dejar el piso en orden',
        body: 'Cerramos las rozas y acordamos quién remata el revestimiento afectado. Si entran otros gremios, se coordina el orden para no abrir dos veces.',
      },
    ],
    sectionsIntro:
      'El coste de la fontanería depende del tipo de intervención, el acceso al ramal, si hay que abrir solados y el encaje con el bajante. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Fuga puntual',
        body: 'La localización, el acceso y si hace falta cata mínima. Una gotera visible no se presupuesta igual que una fuga bajo solado.',
      },
      {
        heading: 'Cambio de ramal',
        body: 'Metros de tubería, puntos a reconectar y apertura de rozas. Separamos esta partida de la reforma de baño si el encargo lo permite.',
      },
      {
        heading: 'Nuevas tomas',
        body: 'El recorrido desde el contador, el cruce con otras instalaciones y si hay que cortar agua general. El alcance deja claro qué es propio y qué es común.',
      },
      {
        heading: 'Bajante compartido',
        body: 'La coordinación con la comunidad, el corte de suministro y si la avería afecta a más de un piso. Lo avisamos antes de actuar.',
      },
    ],
    districts: barcelonaGeoDistricts('fontaneria', {
      title: 'Tipos de finca que cambian el diagnóstico de fontanería',
      intro:
        'Atendemos los diez distritos de Barcelona. Estas cuatro situaciones son las que más cambian el diagnóstico y el corte de agua; en el resto aplicamos la misma visita previa.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Por qué no dais un precio fijo por fuga o ramal?',
        answer:
          'Según el tipo de avería o ramal, el acceso, las aperturas necesarias y si el bajante es común. Tras el diagnóstico tienes partidas escritas y, si al abrir cambia el alcance, se avisa antes de seguir.',
      },
      {
        question: '¿Y si tengo una fuga y no sé de dónde viene?',
        answer:
          'Vamos a verla, localizamos el origen y acordamos si basta reparar o hay que abrir. Se interviene el perímetro mínimo y el resto del piso queda como estaba.',
      },
      {
        question: '¿Cambiáis el ramal del baño sin reformarlo entero?',
        answer:
          'Sí. Separamos fontanería del alicatado y los sanitarios. Si al abrir hay sorpresas en el soporte, lo documentamos antes de ampliar el alcance.',
      },
      {
        question: '¿Cuándo avisáis a la comunidad por una reparación?',
        answer:
          'Cuando el corte de agua afecta a más de un piso o se interviene en el bajante comunitario. Lo valoramos antes de actuar para no cortar sin aviso.',
      },
    ],
  },

  // 8 ─ ELECTRICIDAD
  {
    citySlug: 'barcelona',
    serviceSlug: 'electricidad',
    metaTitle: 'Electricidad en Barcelona | Presupuesto cerrado | Reformix',
    metaDescription:
      'Electricidad en Barcelona con presupuesto cerrado. Factores de precio, tipologías de cuadro y circuitos al uso del piso.',
    intro: [
      'Actualizamos instalaciones eléctricas en Barcelona como partida propia: cuadro, circuitos, iluminación y puntos de carga. Si solo necesitas electricidad sin reformar la estancia entera, este es el servicio.',
      'El cuadro suele estar en zona comunitaria o en un armario estrecho: acceso, etiqueta de circuitos y si hace falta acuerdo de finca se cierran en visita antes de abrir rozas en el piso habitado.',
    ],
    workAreasIntro:
      'Actualizamos cuadro y protecciones, trazamos circuitos y montamos iluminación en viviendas de Barcelona, adaptando el diseño al uso real del piso y a la finca.',
    workAreas: [
      {
        heading: 'Cuadro y protecciones',
        body: 'Paso a magnetotérmicos y diferenciales según normativa. No añadimos circuitos sobre un cuadro que no aguanta; lo evaluamos antes.',
      },
      {
        heading: 'Circuitos y rozas',
        body: 'Nuevos circuitos de cocina, baño, clima o carga. Rozas acotadas a lo necesario: no abrimos paredes recién pintadas sin motivo.',
      },
      {
        heading: 'Iluminación y tomas',
        body: 'Puntos de luz, enchufes y datos en la disposición acordada. El diseño se fija en el alcance, no se improvisa en obra.',
      },
    ],
    sectionsIntro:
      'El coste de la instalación eléctrica depende del estado del cuadro, el número de circuitos, las rozas y si hace falta certificado. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Cambio de cuadro',
        body: 'El número de circuitos, las protecciones y si el cuadro está en zona comunitaria. Sin evaluar el existente no hay precio cerrado.',
      },
      {
        heading: 'Nuevos circuitos',
        body: 'Potencias, recorridos de rozas y si el cableado antiguo se reutiliza. No parcheamos sobre instalación agotada sin documentarlo.',
      },
      {
        heading: 'Iluminación fija',
        body: 'Puntos de luz, mecanismos y si hay que abrir techo o falso techo. Un salón no se presupuesta como una cocina de fuerza.',
      },
      {
        heading: 'Carga de vehículo',
        body: 'Potencia contratada, trazado hasta el parking y acuerdo de comunidad si el garaje es común. Lo fijamos antes del precio cerrado.',
      },
    ],
    districts: barcelonaGeoDistricts('electricidad', {
      title: 'Tipologías de electricidad que sí cambian el planteamiento',
      intro:
        'Cubiertos los distritos. Estas cuatro tipologías (trama con patio, cuadro en sótano, fusibles en bloque, stock mixto Clot/Poblenou) mandan el replanteo; en el resto partimos de la misma revisión previa.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué partidas separáis en un presupuesto eléctrico para poder comparar?',
        answer:
          'Según estado del cuadro, circuitos a añadir o renovar, rozas y si hace falta certificado. Tras ver la instalación te dejamos el desglose escrito.',
      },
      {
        question: '¿Se pueden hacer las rozas con el piso habitado?',
        answer:
          'Revisamos el cuadro, trazamos solo ese circuito con rozas mínimas y dejamos el resto de la instalación intacto. Sin convertir el piso entero en obra.',
      },
      {
        question: '¿Cuándo hay que cambiar el cuadro eléctrico?',
        answer:
          'Cuando hay fusibles en lugar de magnetotérmicos, falta diferencial, los circuitos no dan para el uso actual o aparecen viajes frecuentes. Lo confirmamos en visita.',
      },
      {
        question: '¿Incluís el certificado de la instalación?',
        answer:
          'Sí, cuando el encargo lo requiere: lo firma instalador autorizado y queda en el alcance. No es un extra opaco al final de la obra.',
      },
    ],
  },

  // 9 ─ CALEFACCION-CLIMATIZACION
  {
    citySlug: 'barcelona',
    serviceSlug: 'calefaccion-climatizacion',
    metaTitle: 'Calefacción y climatización en Barcelona | Reformix',
    metaDescription:
      'Calefacción y clima en Barcelona con presupuesto cerrado. Factores de precio, tipologías de unidad exterior y diseño antes del pedido.',
    intro: [
      'Instalamos o sustituimos calefacción y climatización en pisos de Barcelona como partida propia: bomba de calor, cassette, conductos o suelo radiante. Diseño antes del equipo; encargo cerrado antes del pedido.',
      'Quien pide clima en trama densa tropieza primero con la unidad exterior: sin ubicación acordada con la comunidad (y trámite si aplica) el pedido del equipo no tiene sentido.',
    ],
    workAreasIntro:
      'Diseñamos el trazado, dimensionamos el equipo y montamos la instalación en viviendas de Barcelona, adaptando la solución a la fachada, la comunidad y el uso del piso.',
    workAreas: [
      {
        heading: 'Diseño de trazado',
        body: 'Ubicación de condensadora, recorrido de conductos e integración en la vivienda. El trazado se cierra antes del pedido; no se improvisa el día del montaje.',
      },
      {
        heading: 'Equipo dimensionado',
        body: 'Potencia al m² real, orientación y uso. No recomendamos un modelo sin calcular la carga térmica del piso concreto.',
      },
      {
        heading: 'Montaje y arranque',
        body: 'Unidad interior y exterior, refrigerante y puesta en marcha. Pruebas y ajuste van incluidos antes de entregar la instalación.',
      },
    ],
    sectionsIntro:
      'El coste de instalar calefacción o clima depende del tipo de sistema, la potencia, la ubicación exterior y la obra asociada. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Split por estancia',
        body: 'Potencia, número de unidades interiores, longitud de tubería y acceso a la condensadora. Un split no se presupuesta como un sistema de conductos.',
      },
      {
        heading: 'Conductos ocultos',
        body: 'Falsos techos, registros, caudal y si hay que abrir obra para el trazado. La cota final sale del piso medido, no de un plano genérico.',
      },
      {
        heading: 'Unidad en fachada',
        body: 'Acuerdo de comunidad, soporte, ruido y si hace falta trámite municipal. Sin ubicación exterior cerrada no pedimos el equipo.',
      },
      {
        heading: 'Suelo radiante seco',
        body: 'Grosor disponible, tipo de pavimento y si el sistema es seco o húmedo. No es comparable al precio de un split mural.',
      },
    ],
    districts: barcelonaGeoDistricts('calefaccion-climatizacion', {
      title: 'Tipologías de calefacción que sí cambian el planteamiento',
      intro:
        'Montamos clima y calefacción en toda la ciudad. Estas cuatro tipologías de fachada y comunidad son las que más cambian la unidad exterior; en el resto visitamos igual antes del pedido.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué condiciona el presupuesto de clima además de la máquina?',
        answer:
          'Sumamos carga térmica, tipo de sistema, ubicación de la unidad exterior y obra de trazado. Tras la visita te dejamos equipo e instalación separados: no hay tarifa única por m² de piso.',
      },
      {
        question: '¿Qué tengo que confirmar con la comunidad antes de la unidad exterior?',
        answer:
          'Visitamos, fijamos potencia y condensadora, montamos solo esa unidad y hacemos la puesta en marcha. El resto de estancias queda fuera del alcance salvo que lo amplíes por escrito.',
      },
      {
        question: '¿Puedo poner la condensadora en fachada sin acuerdo de comunidad?',
        answer:
          'Si afecta a fachada o cubierta visible, suele hacer falta acuerdo de junta; a veces trámite municipal. Lo confirmamos en visita antes de pedir el equipo.',
      },
      {
        question: '¿Instaláis suelo radiante en piso ya construido?',
        answer:
          'Sí, con sistema seco de bajo perfil si la cota no admite obra húmeda. Depende del grosor disponible y del pavimento elegido; lo evaluamos en visita.',
      },
    ],
  },

  // 10 ─ CARPINTERIA
  {
    citySlug: 'barcelona',
    serviceSlug: 'carpinteria',
    metaTitle: 'Carpintería en Barcelona | Presupuesto cerrado | Reformix',
    metaDescription:
      'Carpintería de madera en Barcelona con presupuesto cerrado. Factores de precio, tipologías de hueco y fabricación al portal real.',
    intro: [
      'Fabricamos e instalamos carpintería de madera en Barcelona como partida propia: puertas, armarios empotrados y muebles a medida. Si solo necesitas carpintería sin reformar el piso entero, este es el servicio.',
      'Quien pide un armario a medida vive ya en la finca: portal, escalera y ascensor marcan qué cabe en tablero entero. Lo resolvemos en la visita, no el día de la entrega.',
    ],
    workAreasIntro:
      'Medimos huecos, fabricamos en taller y montamos en viviendas de Barcelona, adaptando piezas al acceso real del portal y al soporte del piso.',
    workAreas: [
      {
        heading: 'Medición y diseño',
        body: 'Cada hueco se mide en el piso. Puertas, armarios y muebles parten de cotas reales; el boceto se contrasta con el espacio antes del taller.',
      },
      {
        heading: 'Fabricación en taller',
        body: 'Piezas según las cotas del piso, con herrajes acordados. El plazo de taller se comunica antes de fijar la fecha de montaje en la finca.',
      },
      {
        heading: 'Montaje y ajuste',
        body: 'Nivelación real, anclajes al soporte y ajuste de herrajes. No dejamos puertas que rozan ni armarios que no cierran.',
      },
    ],
    sectionsIntro:
      'El coste de la carpintería depende del tipo de pieza, las cotas reales, el acabado y si el tablero cabe por el portal. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Puerta a medida',
        body: 'El hueco medido, el espesor, el herraje y el acabado. En finca antigua el hueco rara vez es estándar; sin cotas no hay pedido a taller.',
      },
      {
        heading: 'Armario empotrado',
        body: 'Metros lineales, altura, módulos y si el tablero pasa por ascensor. Piezas que no entran se diseñan modulares desde el taller.',
      },
      {
        heading: 'Mueble a medida',
        body: 'El layout acordado, los encuentros con pared y el tipo de tablero. No fabricamos sobre un plano genérico sin ver el piso.',
      },
      {
        heading: 'Portal y ascensor',
        body: 'Las cotas de acceso de la finca y si hace falta cortar fuera. Improvisar logística el día del montaje alarga obra y coste.',
      },
    ],
    districts: barcelonaGeoDistricts('carpinteria', {
      title: 'Tipologías de carpintería que sí cambian el planteamiento',
      intro:
        'Fabricamos y montamos carpintería en los diez distritos. Estas cuatro tipologías de portal y hueco mandan el transporte; en el resto medimos y fabricamos tras la misma visita.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué debería ver escrito para comparar dos presupuestos de carpintería?',
        answer:
          'Según tipo de pieza, cotas reales, acabado, herraje y acceso al piso. Tras medir te dejamos el desglose escrito; no fabricamos sobre un plano genérico.',
      },
      {
        question: '¿Se puede fabricar y montar con el piso habitado?',
        answer:
          'Medimos el hueco, fabricamos a esas cotas y montamos con ajuste de herrajes. El resto de la vivienda queda fuera del perímetro de obra.',
      },
      {
        question: '¿Fabricáis a medida para huecos de finca antigua?',
        answer:
          'Sí. Los huecos rara vez son estándar: medimos en el piso y fabricamos a esas cotas, con acabado y herraje acordados antes del taller.',
      },
      {
        question: '¿Cuánto tarda un armario empotrado a medida?',
        answer:
          'Suele ser 3–4 semanas desde el pedido confirmado. La fecha de montaje se fija al confirmar el plazo de taller, no antes.',
      },
    ],
  },

  // 11 ─ ALBANILERIA
  {
    citySlug: 'barcelona',
    serviceSlug: 'albanileria',
    metaTitle: 'Albañilería en Barcelona | Presupuesto cerrado | Reformix',
    metaDescription:
      'Albañilería en Barcelona con presupuesto cerrado. Factores de precio, tipologías de muro y derribo controlado antes del primer golpe.',
    intro: [
      'Ejecutamos albañilería en Barcelona como partida propia: tabiques nuevos, derribos controlados, reconstrucción de huecos y remates de fábrica. Si solo necesitas abrir o cerrar un hueco, este es el servicio.',
      'Quien pide un derribo en finca antigua se juega tabique frente a muro de carga: el plano no siempre lo dice. Lo comprobamos antes del primer golpe; sin eso no hay alcance cerrado.',
    ],
    workAreasIntro:
      'Identificamos la estructura, ejecutamos derribos controlados y cerramos con tabique o remate en viviendas de Barcelona, adaptando el trabajo al muro real y al ritmo de la finca.',
    workAreas: [
      {
        heading: 'Identificar carga',
        body: 'Separar tabique de muro de carga antes de derribar. En finca antigua la fábrica maciza puede esconder estructura que el plano no refleja.',
      },
      {
        heading: 'Derribo controlado',
        body: 'Apertura acotada a lo necesario, con protección de zonas terminadas. Polvo y runa se gestionan para no contaminar el resto del piso.',
      },
      {
        heading: 'Cierre y remate',
        body: 'Tabique de ladrillo o bloque según uso, con pasos de instalaciones coordinados. Revoco o enfoscado van en el alcance si aplican.',
      },
    ],
    sectionsIntro:
      'El coste de la albañilería depende del tipo de muro, el volumen de derribo, el cerramiento nuevo y la gestión de runa. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Derribo de tabique',
        body: 'Metros, espesor, si hay instalaciones empotradas y la retirada de runa. Un tabique ligero no se presupuesta como un muro de fábrica maciza.',
      },
      {
        heading: 'Hueco reconstruido',
        body: 'Dintel, jambas, encuentro con forjado y si hace falta refuerzo. Sin lectura estructural previa no cerramos el precio del hueco.',
      },
      {
        heading: 'Tabique de ladrillo',
        body: 'Material, altura, pasos de gremios y remate superficial. Coordinamos electricidad y fontanería para no abrir dos veces la misma pared.',
      },
      {
        heading: 'Remate y enfoscado',
        body: 'M² de revoco, regularidad del soporte y si hay que igualar a acabados existentes. No es el mismo precio que solo el derribo.',
      },
    ],
    districts: barcelonaGeoDistricts('albanileria', {
      title: 'Tipologías de albañilería que sí cambian el planteamiento',
      intro:
        'Ejecutamos albañilería en toda Barcelona. Estas cuatro tipologías de muro y runa son las que más cambian el planteamiento; en el resto contrastamos estructura en la misma visita.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué partidas separáis en un presupuesto de albañilería?',
        answer:
          'Miramos tipo de muro, metros de derribo o fábrica nueva, refuerzos si hacen falta y retirada de runa. Tras la visita (y cata si procede) te dejamos partidas separadas, no un tanto alzado opaco.',
      },
      {
        question: '¿Aceptáis un solo hueco o un solo tabique como alcance?',
        answer:
          'Identificamos estructura, acotamos el derribo o el cierre a ese perímetro, gestionamos runa y protegemos zonas comunes. El resto del piso queda fuera salvo ampliación escrita.',
      },
      {
        question: '¿Cómo sé si una pared es de carga?',
        answer:
          'Con planos del edificio, inspección visual y, si hace falta, cata pequeña. No presupuestamos derribos sin esa lectura: es el primer paso, no el último.',
      },
      {
        question: '¿Qué trámite lleva un derribo interior?',
        answer:
          'Un tabique sin tocar estructura suele ir por régimen menor. Si hay muro de carga o redistribución relevante, puede exigir comunicat. Lo aclaramos en visita antes de empezar.',
      },
    ],
  },

  // 12 ─ IMPERMEABILIZACIONES
  {
    citySlug: 'barcelona',
    serviceSlug: 'impermeabilizaciones',
    metaTitle: 'Impermeabilizaciones en Barcelona | Presupuesto | Reformix',
    metaDescription:
      'Impermeabilizaciones en Barcelona con presupuesto cerrado. Factores de precio, tipologías de cubierta y diagnóstico de lámina antes del sistema.',
    intro: [
      'Impermeabilizamos terrazas, cubiertas y zonas húmedas en Barcelona como partida propia: diagnóstico de la lámina, sistema prescrito y ejecución con alcance escrito. No es cambiar el solado encima de una filtración.',
      'Quien ve manchas en el techo suele estar ante el síntoma, no ante el origen. Localizamos el punto de entrada antes de proponer sistema; si el elemento es común, la comunidad entra antes de actuar.',
    ],
    workAreasIntro:
      'Diagnosticamos la filtración, prescritimos el sistema y sellamos encuentros críticos en viviendas y fincas de Barcelona, adaptando la membrana al soporte real de cada cubierta o terraza.',
    workAreas: [
      {
        heading: 'Diagnóstico previo',
        body: 'Identificamos la fuente real de la filtración antes de proponer sistema. No aplicamos membrana nueva sobre lámina deteriorada sin ver el soporte.',
      },
      {
        heading: 'Membrana o lámina',
        body: 'Membrana líquida, betún modificado o sistema de baño húmedo según el caso. Se prescribe al soporte, no a un catálogo único.',
      },
      {
        heading: 'Sumideros y remates',
        body: 'Sumideros, encuentros pared-suelo y perimetrales son donde suele fallar la estanqueidad. Los tratamos en el alcance, no de forma genérica.',
      },
    ],
    sectionsIntro:
      'El coste de impermeabilizar depende del soporte, los m², el sistema prescrito y si hay que levantar solado. Tras la visita dejamos partidas desglosadas por escrito — no una tarifa genérica.',
    sections: [
      {
        heading: 'Terraza privativa',
        body: 'M², estado de la lámina, solado a retirar y encuentros con barandilla. Una terraza sana no se presupuesta como una con filtración activa.',
      },
      {
        heading: 'Cubierta común',
        body: 'Si el elemento es de finca, la aprobación de comunidad y el acceso de obra. Sin delimitar responsabilidad no cerramos el alcance.',
      },
      {
        heading: 'Baño bajo alicatado',
        body: 'El sistema bajo baldosa, plato o bañera y los encuentros húmedos. No es comparable al precio de una cubierta exterior.',
      },
      {
        heading: 'Puntos de sumidero',
        body: 'Número de desagües, pendientes y remates perimetrales. Fallar aquí repite la filtración aunque la membrana central esté bien.',
      },
    ],
    districts: barcelonaGeoDistricts('impermeabilizaciones', {
      title: 'Tipologías de impermeabilización que sí cambian el planteamiento',
      intro:
        'Impermeabilizamos en los diez distritos. Estas cuatro tipologías de cubierta y terraza mandan el diagnóstico; en el resto visitamos igual antes de levantar el solado.',
      includeBarrios: false,
    }),
    faq: [
      {
        question: '¿Qué hay que diagnosticar antes de presupuestar una impermeabilización?',
        answer:
          'Partimos del diagnóstico de lámina, m² afectados, sistema prescrito y si hay que levantar solado. Tras ver la terraza o cubierta te dejamos el desglose escrito — no un precio tipo por metro sin soporte visto.',
      },
      {
        question: '¿Se puede impermeabilizar solo el balcón de mi piso?',
        answer:
          'Diagnosticamos esa terraza, acotamos el sistema al perímetro privativo, ejecutamos y dejamos encuentros sellados. Cubierta comunitaria u otras plantas quedan fuera salvo que lo pida la comunidad.',
      },
      {
        question: '¿Se puede cambiar solo el solado si la lámina está bien?',
        answer:
          'Sí, si el diagnóstico lo confirma. Si la lámina falla, te lo decimos antes de poner gres nuevo encima: repetir el solado sin sanear no arregla la filtración.',
      },
      {
        question: '¿Quién paga si la filtración viene de la cubierta de la finca?',
        answer:
          'La cubierta comunitaria es responsabilidad de la comunidad de propietarios. Antes de presupuestar separamos origen común de terraza privativa para no ejecutar sin respaldo.',
      },
    ],
  },
];
