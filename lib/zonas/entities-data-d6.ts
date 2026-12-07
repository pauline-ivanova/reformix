import type { LocalEntity } from './types';

/**
 * D6 light hub entities — municipal + housing (hub Condiciones ≥2).
 * Verified trámit + light tipología per municipio; no invented retail.
 * Index: docs/local-landings/entities.md
 */
export const D6_LIGHT_ENTITIES: LocalEntity[] = [
  // —— AMB gap ——
  {
    id: 'scg-comunicacio-obres-interior',
    name: "Comunicació prèvia d'obres (interior d'habitatge) — Santa Coloma",
    type: 'municipal',
    citySlug: 'santa-coloma-de-gramenet',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'pintura-interior',
    ],
    relationship:
      'En Santa Coloma muchas reformas de interior van por comunicació prèvia (con o sin técnico según el alcance). Reformix encaja documentación y plazos al régimen municipal antes de calendarizar obra.',
    source:
      'https://www.gramenet.cat/ajuntament/arees-municipals/llicencies-i-disciplina-urbanistica/',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://oiac.gramenet.cat:10003/RegistreTelematic/CercadorTramits.aspx?h=1&lang=CAT',
    notes:
      'Cercador OIAC lista «Comunicació prèvia d’obres sense intervenció d\'un tècnic competent Interior d\'habitatge» y variantes con técnico.',
  },
  {
    id: 'cor-comunicacio-obres-menors',
    name: 'Comunicació prèvia / enterado de obras — Cornellà',
    type: 'municipal',
    citySlug: 'cornella-de-llobregat',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'albanileria',
    ],
    relationship:
      'Cornellà distingue comunicación previa de obra menor y, en vivienda, enterado para actuaciones excluidas de licencia. Alineamos el alcance del encargo al catálogo municipal antes de la visita.',
    source: 'https://tramits.cornella.cat/Cataleg.aspx?codigrup=07',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://tramits.cornella.cat/Cataleg.aspx?codigrup=07',
  },
  {
    id: 'esp-comunicacio-obres-minimes',
    name: "Comunicació prèvia d'obres mínimes — Esplugues",
    type: 'municipal',
    citySlug: 'esplugues-de-llobregat',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'pintura-interior',
    ],
    relationship:
      'Reformas de cocina/baño sin redistribuir, pintura y acabados interiores suelen ir por comunicación previa sin documentación técnica (plazo corto de ejecución). Si hay redistribución, pasa a comunicación con documentación técnica — lo fijamos en la planificación.',
    source:
      'https://intranet.esplugues.cat/WebAplic/PAM/Tramits/cataleg.nsf/0/509CD16B3FED1736C1257D8900410F6A?OpenDocument=&idioma=02',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://www.esplugues.cat/',
  },
  {
    id: 'sjd-comunicacio-previa-obres',
    name: "Comunicació prèvia d'obres — Sant Just Desvern",
    type: 'municipal',
    citySlug: 'sant-just-desvern',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'rehabilitacion-casas',
    ],
    relationship:
      'Obres no subjectes a llicència es comuniquen amb el formulari municipal (croquis/memòria/projecte segons actuació). Reformix ajusta alcance y documentación a ese régimen antes de iniciar obra.',
    source:
      'https://www.seu-e.cat/documents/27734/6187051/comunicacio+previa+obres/8db13598-e634-4c97-950c-670df6978b8e',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://santjust.cat/seuelectronica/',
  },
  {
    id: 'sjdespi-comunicacio-obres',
    name: "Comunicació prèvia d'obres — Sant Joan Despí",
    type: 'municipal',
    citySlug: 'sant-joan-despi',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'pintura-interior',
      'albanileria',
    ],
    relationship:
      'Actuaciones de escasa entidad sin redistribuir van por comunicación sin documentación técnica; redistribuciones o mayor complejidad requieren comunicación con documentación técnica. Encajamos el encargo a la vía correcta del Ayuntamiento.',
    source:
      'https://sjdespi.cat/ajuntament/llicencies-obres/comunicacio-previa-dobres-sense-documentacio-tecnica',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://sjdespi.cat/ajuntament/llicencies-obres',
  },
  {
    id: 'sboi-llicencies-obres',
    name: "Llicències i tràmits d'obres — Sant Boi de Llobregat",
    type: 'municipal',
    citySlug: 'sant-boi-de-llobregat',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'rehabilitacion-casas',
    ],
    relationship:
      'Sant Boi clasifica obra mayor / mitjana / menor en la Seu electrònica y concentra comunicados e inicios de obra en fichas específicas. Reformix identifica el trámite aplicable y la documentación antes de calendarizar.',
    source: 'https://www.santboi.cat/ajuntament/Urbanisme',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://tramits.santboi.cat/',
  },
  {
    id: 'prat-assabentat-obres',
    name: 'Obra menor — assabentat / comunicació prèvia — El Prat',
    type: 'municipal',
    citySlug: 'el-prat-de-llobregat',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'albanileria',
    ],
    relationship:
      'El Prat separa assabentat (sin documentación técnica) y comunicación previa con documentación técnica (p. ej. redistribuciones). Usamos ese desglose para fijar plazos y papeles antes de la obra.',
    source: 'https://www.elprat.cat/ciutat-i-territori/urbanisme/obres-i-activitats-economiques-privades',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://www.elprat.cat/ciutat-i-territori/urbanisme/obres-i-activitats-economiques-privades',
  },
  {
    id: 'prat-housing-trama',
    name: 'Vivienda en trama consolidada del Prat',
    type: 'housing-stock',
    citySlug: 'el-prat-de-llobregat',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'fontaneria',
    ],
    relationship:
      'Predomina el piso en trama compacta junto a casas unifamiliares en bordes; el régimen de obras y la logística de residuos cambian según tipología. Lo tenemos en cuenta al valorar redistribución vs. rehabilitación.',
    source: 'https://www.elprat.cat/',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    notes: 'Perfil tipológico ligero para hub; no inventar barrios sin first-party.',
  },
  {
    id: 'vil-comunicacio-obres-exemptes',
    name: "Comunicació d'obres exemptes de llicència — Viladecans",
    type: 'municipal',
    citySlug: 'viladecans',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'pintura-interior',
      'albanileria',
    ],
    relationship:
      'Viladecans habilita comunicación online de obras exemptes de licencia (asistente Guiat). Reformix alinea el alcance del encargo a ese canal antes de iniciar trabajos.',
    source: 'https://www.viladecans.cat/ca/tramits-4',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://guiat.viladecans.cat/player/?flow=%2Ff7cb15c1-2018-48b0-9920-238d36ff5df6.json',
  },
  {
    id: 'gava-assabentat-obres',
    name: 'Assabentat / comunicación de obras mínimas — Gavà',
    type: 'municipal',
    citySlug: 'gava',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'pintura-interior',
    ],
    relationship:
      'En vivienda, reformas de cocina/baño sin alterar tabiques, pintura y carpintería sin cambiar huecos suelen ir por assabentat. Si hay redistribución u obra exterior, el Ayuntamiento exige otro régimen — lo clarificamos en la visita.',
    source:
      'https://eseu.gava.cat/sta/CarpetaPublic/doEvent?APP_CODE=STA&DETALLE=6269000023882185907713&PAGE_CODE=CATALOGO',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://eseu.gava.cat/',
  },
  {
    id: 'vig-comunicacio-previa-obres-menors',
    name: "Comunicació prèvia d'obres menors — Vilanova i la Geltrú",
    type: 'municipal',
    citySlug: 'vilanova-i-la-geltru',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'pintura-interior',
      'albanileria',
    ],
    relationship:
      'Vilanova admite comunicación previa para obras menores en vivienda (cocina/baño, pavimentos, pintura; redistribución sin estructura). Encajamos partidas y documentación a esa ficha antes de calendarizar.',
    source: 'https://seuelectronica.vilanova.cat/tramits/detall?id=17642',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
    url: 'https://seuelectronica.vilanova.cat/tramits/detall?id=17642',
  },
  {
    id: 'vig-housing-pisos',
    name: 'Pisos en trama de Vilanova i la Geltrú',
    type: 'housing-stock',
    citySlug: 'vilanova-i-la-geltru',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'pintura-interior',
      'albanileria',
    ],
    relationship:
      'Un ~82% de las viviendas principales está en edificios plurifamiliares: portal, vecinos y salida de escombro pesan más que en una casa aislada. Lo medimos en visita antes de fijar plazos.',
    source:
      'https://media.diba.cat/diba/indicadors-habitatge/plots/plots/08307.pdf',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'sit-comunicacio-previa-obres-petita',
    name: "Comunicació prèvia d'obres de petita entitat — Sitges",
    type: 'municipal',
    citySlug: 'sitges',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'pintura-interior',
      'albanileria',
      'rehabilitacion-casas',
    ],
    relationship:
      'Sitges canaliza muchas intervenciones interiores de pequeña entidad (pintura, suelos, renovar cocina/baño sin tocar estructura ni redistribuir) por comunicación previa con presupuesto, fotos y tasa municipal. Si el alcance sale de ese listado, corresponde otro trámite.',
    source:
      'https://tramits.sitges.cat/Ciutadania/DetallTramit.aspx?IdTema=32&IdTramit=322',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
    url: 'https://tramits.sitges.cat/Ciutadania/DetallTramit.aspx?IdTema=32&IdTramit=322',
  },
  {
    id: 'cas-comunicacio-previa-obres',
    name: "Comunicació prèvia d'obres — Castelldefels",
    type: 'municipal',
    citySlug: 'castelldefels',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-banos',
      'albanileria',
    ],
    relationship:
      'Castelldefels exige consultar la Guía CP antes de comunicar (con o sin proyecto) y liquidar ICIO/tasa. Encajamos el tipo de obra de la guía a la documentación real del encargo.',
    source:
      'https://www.castelldefels.org/ca/serveis/urbanisme/obres/obres/comunicacio-previa-dobres-1/comunicacio-previa-dobres/comunicacio-previa-dobres-sense-projecte',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://www.castelldefels.org/es/servicios/urbanismo/obras/obras/comunicacion-previa-de-obras',
  },
  {
    id: 'sabesos-comunicacio-obres',
    name: "Comunicació prèvia d'obres — Sant Adrià de Besòs",
    type: 'municipal',
    citySlug: 'sant-adria-de-besos',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'locales-comerciales-retail',
      'albanileria',
    ],
    relationship:
      'Las obras menores no sujetas a licencia se comunican por trámite específico de la Seu (no instancia genérica). Reformix usa esa ficha para documentación, residuos y ocupación de vía si hace falta.',
    source:
      'https://seu.sant-adria.net/sta/CarpetaPublic/doEvent?APP_CODE=STA&DETALLE=6269000004640075399500&PAGE_CODE=CATALOGO&lang=CA',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://seu.sant-adria.net/',
  },
  {
    id: 'mir-comunicacio-obres-usos',
    name: "Comunicació prèvia d'obres i usos — Montcada i Reixac",
    displayName: 'Comunicación previa de obras y usos — Montcada i Reixac',
    type: 'municipal',
    citySlug: 'montcada-i-reixac',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'locales-comerciales-retail',
      'pintura-interior',
    ],
    relationship:
      'Montcada codifica actuaciones (0–14 sin documentación técnica; 15–40 con más alcance) y exige autoliquidación previa. Identificamos el código aplicable al encargo para no mezclar regímenes.',
    source:
      'https://seu.montcada.cat/sta/CarpetaPublic/doEvent?APP_CODE=STA&DETALLE=6269099632478764705000&PAGE_CODE=CATALOGO',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://seu.montcada.cat/sta/CarpetaPublic/doEvent?APP_CODE=STA&PAGE_CODE=PTS2_HOME&lang=ca',
  },

  // —— Vallès Occidental gap ——
  {
    id: 'scv-assessor-tramits-obres',
    name: "Assessor de tràmits d'obres — Sant Cugat",
    displayName: 'Asesor municipal de trámites de obras — Sant Cugat',
    type: 'municipal',
    citySlug: 'sant-cugat-del-valles',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-banos',
      'interiorismo-colaboracion',
    ],
    relationship:
      'Sant Cugat orienta el régimen (comunicación previa frente a licencia) con el asesor municipal de trámites según emplazamiento y tipo de obra. Partimos de ese resultado para documentación y plazos.',
    source:
      'https://seu.santcugat.cat/seu/Procedimientos.aspx?id_grupo=507',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://seu.santcugat.cat/seu/ProcedimientoTabs.aspx?idProc=237&idnct=1524&tab=1',
  },
  {
    id: 'scv-housing-urbanitzacions',
    name: 'Casas y urbanizaciones en Sant Cugat',
    type: 'housing-stock',
    citySlug: 'sant-cugat-del-valles',
    relatedServices: [
      'rehabilitacion-casas',
      'reformas-integrales-pisos',
      'reformas-banos',
      'impermeabilizaciones',
    ],
    relationship:
      'Mezcla de pisos en el núcleo y casas unifamiliares / adosados en urbanizaciones: acceso de obra, residuos y alcance (fachada vs interior) cambian mucho. Lo valoramos en la visita previa.',
    source: 'https://www.santcugat.cat/',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'cer-comunicacio-simplificada',
    name: "Comunicació prèvia simplificada d'obres (S-587) — Cerdanyola",
    displayName: 'Comunicación previa simplificada de obras — Cerdanyola',
    type: 'municipal',
    citySlug: 'cerdanyola-del-valles',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'reformas-oficinas',
      'pintura-interior',
      'albanileria',
    ],
    relationship:
      'Reparaciones de cocina/baño y acabados sin afectar estructura ni fachada van por comunicación simplificada con tasas municipales previas. Redistribuciones o mayor entidad pasan a otros regímenes — lo fijamos antes de presupuestar.',
    source:
      'https://tramits.cerdanyola.cat/Ciutadania/DetallTramit.aspx?IdTramit=84',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
    url: 'https://tramits.cerdanyola.cat/Ciutadania/DetallTramit.aspx?IdTramit=84',
  },
  {
    id: 'rip-comunicacio-obres-model-a',
    name: "Comunicació prèvia d'obres (Model A) — Ripollet",
    type: 'municipal',
    citySlug: 'ripollet',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'pintura-interior',
    ],
    relationship:
      'Ripollet usa Model A (sin proyecto) para obras de escasa entidad; Models B/C cuando hace falta assumeix o proyecto. Autoliquidamos tasa/ICIO previos y elegimos el modelo según el alcance real.',
    source:
      'https://www.ripollet.cat/seu-electronica/tramits-i-gestions/tramits/urbanisme/comunicacio-previa-obres-modela',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://www.ripollet.cat/seu-electronica/tramits-i-gestions/tramits/urbanisme/comunicacio-previa-obres-modela',
  },
  {
    id: 'bdv-comunicacio-previa-obres',
    name: "Comunicació prèvia a l'execució d'obres — Barberà del Vallès",
    displayName: 'Comunicación previa de obras — Barberà del Vallès',
    type: 'municipal',
    citySlug: 'barbera-del-valles',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'locales-comerciales-retail',
      'albanileria',
      'pladur',
    ],
    relationship:
      'Cambios de distribución, reformas con afección estructural puntual y muchas adecuaciones de locales van por comunicación previa con documentación técnica. Reformix prepara presupuesto, emplazamiento y papeles según la ficha municipal.',
    source: 'https://www.bdv.cat/tramits/comunicacio-previa-lexecucio-dobres-0',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://seu-e.cat/ca/web/barberadelvalles/tramits-i-gestions/-/tramits/tramit/16337424',
  },
  {
    id: 'sqv-comunicacio-manteniment-interior',
    name: 'Comunicació C01 — mantenimiento interior — Sant Quirze',
    type: 'municipal',
    citySlug: 'sant-quirze-del-valles',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'pintura-interior',
      'carpinteria',
    ],
    relationship:
      'Sant Quirze publica un catálogo CT/C de comunicaciones: mantenimiento interior sin redistribuir (C01) vs. fachadas/cubiertas con bastida (CT07) y otras. Encajamos el código al trabajo real para no mezclar regímenes.',
    source:
      'https://www.santquirzevalles.cat/temes/obres_permisos_llicencies/tramits-dobres',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://www.santquirzevalles.cat/temes/obres_permisos_llicencies/tramits-dobres',
  },
  {
    id: 'badia-assabentat-obres',
    name: "Assabentat d'obres menors — Badia del Vallès",
    type: 'municipal',
    citySlug: 'badia-del-valles',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'pintura-interior',
      'albanileria',
    ],
    relationship:
      'El assabentat de obras menores se inicia en la OAC con presupuesto; controla que la intervención se ajuste a normativa municipal. Coordinamos documentación y tasas antes de empezar en el piso.',
    source: 'https://www.badiadelvalles.cat/fitxa.php?id=295',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://www.badiadelvalles.cat/fitxa.php?id=295',
  },
  {
    id: 'badia-housing-poligono',
    name: 'Bloques de vivienda planificada — Badia del Vallès',
    type: 'housing-stock',
    citySlug: 'badia-del-valles',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'fontaneria',
      'albanileria',
    ],
    relationship:
      'Municipio de tipología casi exclusivamente plurifamiliar (bloques de los años 60–70): instalaciones compartidas y normativa de comunidad condicionan rozas, baños y redistribuciones. Lo revisamos con la comunidad cuando aplica.',
    source: 'https://www.badiadelvalles.cat/',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'cdv-comunicacio-previa-obres',
    name: "Comunicació prèvia d'obres — Castellar del Vallès",
    type: 'municipal',
    citySlug: 'castellar-del-valles',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-banos',
      'albanileria',
    ],
    relationship:
      'Actuaciones no sujetas a licencia pero con técnico (reforma/rehabilitación, cambios de uso no residencial, exteriores) van por comunicación previa ORPIME. La presentación habilita a ejecutar si la documentación es completa.',
    source: 'https://seu.castellarvalles.cat/33033/tramit/310',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://seu.castellarvalles.cat/33033/tramit/310',
  },
  {
    id: 'sent-comunicacions-previes',
    name: 'Comunicacions prèvies i llicències — Sentmenat',
    type: 'municipal',
    citySlug: 'sentmenat',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'pintura-interior',
      'albanileria',
    ],
    relationship:
      'Sentmenat concentra comunicaciones previas, assabentats y licencias en la Seu (Obres i Urbanisme). Identificamos el trámite correcto según entidad de la obra antes de presupuestar.',
    source:
      'https://sentmenat.eadministracio.cat/citizen-service/652f2d49-f2e5-458b-b6d5-ec0e583f3652',
    verifiedAt: '2026-12-02',
    surfaces: ['hub', 'geo'],
    // Root eadministracio URL redirect-loops for some clients; use the tramit deep link.
    url: 'https://sentmenat.eadministracio.cat/citizen-service/652f2d49-f2e5-458b-b6d5-ec0e583f3652',
  },
  {
    id: 'spm-comunicacio-previa-obres',
    name: "Comunicació prèvia d'obres — Santa Perpètua de Mogoda",
    type: 'municipal',
    citySlug: 'santa-perpetua-de-mogoda',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'rehabilitacion-casas',
      'albanileria',
    ],
    relationship:
      'Hay que elegir el tipo de comunicación según la ordenanza, autoliquidar ICIO y tasa, y presentar documentación completa (si falta, la comunicación no produce efectos). Reformix prepara ese paquete antes del inicio.',
    source:
      'https://www.staperpetua.cat/media/repository/Com_presentar_una_comunicacio_previa_d_obres.pdf',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://www.staperpetua.cat/temes/urbanisme-i-habitatge',
  },
  {
    id: 'pol-ordenanca-comunicacio-obres',
    name: "Ordenança de comunicació d'obres — Polinyà",
    type: 'municipal',
    citySlug: 'polinya',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'pintura-interior',
      'albanileria',
    ],
    relationship:
      'Polinyà regula por ordenanza el régimen de comunicación de obras. Alineamos el alcance del encargo a esa norma municipal y a la documentación que exija el Ayuntamiento.',
    source:
      'https://www.polinya.cat/ajuntament/1644-informacio-oficial/normativa/ordenances-generals-i-normatives/ordenanca-reguladora-del-regim-de-comunicacio-dobres.html',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://www.polinya.cat/ajuntament/1644-informacio-oficial/normativa/ordenances-generals-i-normatives/ordenanca-reguladora-del-regim-de-comunicacio-dobres.html',
  },
  {
    id: 'psp-comunicacio-sense-tecnic',
    name: 'Comunicació urbanística sense responsabilitat tècnica — Palau-solità',
    type: 'municipal',
    citySlug: 'palau-solita-i-plegamans',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'pintura-interior',
      'carpinteria',
    ],
    relationship:
      'Reformas interiores sin modificar distribución, estructura ni fachada van por comunicación sin técnico; si hay redistribución o proyecto, cambia el trámite. Lo confirmamos antes de calendarizar.',
    source:
      'https://seu-e.cat/ca/web/palau-solitaiplegamans/tramits-i-gestions/-/tramits/tramit/19034226',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://seu-e.cat/ca/web/palau-solitaiplegamans/tramits-i-gestions/-/tramits/tramit/19034226',
  },
  {
    id: 'rel-comunicat-obres',
    name: "Comunicat d'obres — Rellinars",
    type: 'municipal',
    citySlug: 'rellinars',
    relatedServices: [
      'rehabilitacion-casas',
      'reformas-integrales-pisos',
      'pintura-interior',
      'albanileria',
    ],
    relationship:
      'Rellinars usa comunicat d\'obres para actuaciones sin cambio de uso/estructura/distribución ni huecos de fachada; hace falta liquidar ICIO, tasa y fianza de runes. Encajamos el formulario municipal al alcance real.',
    source:
      'https://www.rellinars.cat/serveis-i-tramits/tramits-i-gestions/comunicat-dobres.html',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://www.rellinars.cat/serveis-i-tramits/tramits-i-gestions/comunicat-dobres.html',
  },
  {
    id: 'ull-comunicacio-previa-obres',
    name: "Comunicació prèvia d'obres — Ullastrell",
    type: 'municipal',
    citySlug: 'ullastrell',
    relatedServices: [
      'rehabilitacion-casas',
      'reformas-integrales-pisos',
      'pintura-interior',
      'albanileria',
    ],
    relationship:
      'Solo aplica a obras sin redistribuir, sin bastida ni afección a estructura/fachada/patios. Requiere fotos, croquis, presupuesto, tasa e ICIO (Model 105). Si el alcance es mayor, hay que pedir licencia.',
    source:
      'https://www.ullastrell.cat/serveis-i-tramits/tramits-i-gestions/comunicacio-previa-dobres.html',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://www.ullastrell.cat/serveis-i-tramits/tramits-i-gestions/comunicacio-previa-dobres.html',
  },
  {
    id: 'mat-comunicacio-previa-obres',
    name: "Comunicació prèvia d'obres — Matadepera",
    type: 'municipal',
    citySlug: 'matadepera',
    relatedServices: [
      'rehabilitacion-casas',
      'reformas-integrales-pisos',
      'impermeabilizaciones',
      'albanileria',
    ],
    relationship:
      'Reformas interiores sin afección estructural ni de fachada/cubierta y otras actuaciones de menor entidad se comunican; la presentación habilita a iniciar si la documentación esencial está completa (plazo típico 6 meses).',
    source: 'https://bpm.matadepera.cat/cdt/procedures/98',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://bpm.matadepera.cat/cdt/procedures/98',
  },
  {
    id: 'mat-housing-casas',
    name: 'Casas unifamiliares en Matadepera',
    type: 'housing-stock',
    citySlug: 'matadepera',
    relatedServices: [
      'rehabilitacion-casas',
      'impermeabilizaciones',
      'aislamiento-termico-acustico',
    ],
    relationship:
      'Municipio de predominio unifamiliar / baja densidad: fachadas, cubiertas y acceso de obra pesan más que en trama de pisos. Condiciona logística y alcance de rehabilitación.',
    source: 'https://www.matadepera.cat/',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'gal-llicencia-obra-menor',
    name: "Llicència d'obra menor — Gallifa",
    type: 'municipal',
    citySlug: 'gallifa',
    relatedServices: [
      'rehabilitacion-casas',
      'reformas-integrales-pisos',
      'pintura-interior',
      'albanileria',
    ],
    relationship:
      'Gallifa tramita mejoras parciales de edificio existente (sin variación esencial de composición, volumetría o estructura) como licencia de obra menor con solicitud y presupuesto. Confirmamos el régimen en Ayuntamiento antes de iniciar.',
    source:
      'https://www.gallifa.cat/serveis-i-tramits/tramits-i-gestions/llicencia-dobra-menor.html',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://www.gallifa.cat/serveis-i-tramits/tramits-i-gestions/llicencia-dobra-menor.html',
  },

  // —— Hub Condiciones ≥2: housing tipología (2026-11-21) ——
  // Light, buyer-facing; source = ayuntamiento. No barrio vignettes.
  {
    id: 'scg-housing-trama',
    name: 'Pisos en trama densa de Santa Coloma',
    type: 'housing-stock',
    citySlug: 'santa-coloma-de-gramenet',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'fontaneria',
      'albanileria',
    ],
    relationship:
      'Predomina el piso en bloques densos con portales y comunidades activas. Condiciona franjas de ruido, subida de material y cómo encadenamos oficios sin alargar molestias.',
    source: 'https://www.gramenet.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'cor-housing-trama',
    name: 'Vivienda en trama consolidada de Cornellà',
    type: 'housing-stock',
    citySlug: 'cornella-de-llobregat',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'fontaneria',
      'pintura-interior',
    ],
    relationship:
      'Mucho stock de pisos en trama compacta del Baix Llobregat: acceso de furgoneta, vecinos y bajantes compartidos pesan en el plan de obra desde la visita.',
    source: 'https://www.cornella.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'esp-housing-mixto',
    name: 'Pisos y casas en Esplugues',
    type: 'housing-stock',
    citySlug: 'esplugues-de-llobregat',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-banos',
      'reformas-cocinas',
    ],
    relationship:
      'Mezcla de pisos en trama y vivienda unifamiliar en pendientes: el acceso real al inmueble marca plazos y cómo entran materiales y residuos.',
    source: 'https://www.esplugues.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'sjd-housing-mixto',
    name: 'Pisos y unifamiliares en Sant Just Desvern',
    type: 'housing-stock',
    citySlug: 'sant-just-desvern',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-banos',
      'impermeabilizaciones',
    ],
    relationship:
      'Núcleo de pisos junto a casas y adosados: redistribución de piso y rehabilitación de envolvente no se planifican igual. Lo fijamos en la visita previa.',
    source: 'https://santjust.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'sjdespi-housing-trama',
    name: 'Vivienda en trama consolidada de Sant Joan Despí',
    type: 'housing-stock',
    citySlug: 'sant-joan-despi',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'albanileria',
      'pintura-interior',
    ],
    relationship:
      'Predomina el piso en trama consolidada del Baix Llobregat, con portales y comunidades que marcan horarios y subida de material. Condiciona el ritmo de derribo y oficios.',
    source: 'https://sjdespi.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'sboi-housing-mixto',
    name: 'Pisos y casas en Sant Boi de Llobregat',
    type: 'housing-stock',
    citySlug: 'sant-boi-de-llobregat',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-banos',
      'fontaneria',
    ],
    relationship:
      'Trama de pisos junto a vivienda unifamiliar en bordes: acceso, residuos y alcance (interior vs fachada) cambian según tipología. Lo valoramos antes de presupuestar.',
    source: 'https://www.santboi.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'vil-housing-mixto',
    name: 'Vivienda en Viladecans',
    type: 'housing-stock',
    citySlug: 'viladecans',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-cocinas',
      'reformas-banos',
    ],
    relationship:
      'Pisos en trama compacta y casas en zonas de menor densidad: la logística de obra y el tipo de intervención (redistribución vs envolvente) dependen de la tipología real.',
    source: 'https://www.viladecans.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'gava-housing-mixto',
    name: 'Pisos y casas en Gavà',
    type: 'housing-stock',
    citySlug: 'gava',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-banos',
      'reformas-terrazas-balcones',
    ],
    relationship:
      'Núcleo de pisos junto a vivienda unifamiliar hacia el entorno costero: acceso al solar y régimen de fachada pesan distinto que en un bloque compacto.',
    source: 'https://www.gava.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'sit-housing-mixto',
    name: 'Casco, eixample y urbanizaciones en Sitges',
    type: 'housing-stock',
    citySlug: 'sitges',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-cocinas',
      'reformas-banos',
      'reformas-terrazas-balcones',
    ],
    relationship:
      'Piso de casco/eixample frente a casa en urbanización o núcleo (Les Botigues, Garraf): la misma cocina no se planifica igual si el material sube por portal o entra por parcela. Contrastamos tipología en la visita.',
    source: 'https://www.sitges.cat/serveis/habitatge/documents/plh_def.pdf',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'sabesos-housing-trama',
    name: 'Pisos en trama de Sant Adrià de Besòs',
    type: 'housing-stock',
    citySlug: 'sant-adria-de-besos',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'locales-comerciales-retail',
      'albanileria',
    ],
    relationship:
      'Trama densa junto al Besòs: bloques, portales estrechos y carga en calle condicionan franjas de obra y cómo entran materiales al piso o al local.',
    source: 'https://www.sant-adria.net/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'mir-housing-mixto',
    name: 'Vivienda en Montcada i Reixac',
    type: 'housing-stock',
    citySlug: 'montcada-i-reixac',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-banos',
      'reformas-cocinas',
      'locales-comerciales-retail',
      'pintura-interior',
    ],
    relationship:
      'Pisos en núcleos consolidados y vivienda en bordes con más acceso de obra: tipología y pendiente marcan calendario y retirada de residuos.',
    source: 'https://www.montcada.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'cer-housing-mixto',
    name: 'Pisos y casas en Cerdanyola del Vallès',
    type: 'housing-stock',
    citySlug: 'cerdanyola-del-valles',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-banos',
      'reformas-cocinas',
      'reformas-oficinas',
      'albanileria',
    ],
    relationship:
      'Trama de pisos en el núcleo y casas / adosados en el Vallès: redistribución interior y rehabilitación de envolvente no comparten la misma logística.',
    source: 'https://www.cerdanyola.cat/',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'rip-housing-trama',
    name: 'Vivienda en trama de Ripollet',
    type: 'housing-stock',
    citySlug: 'ripollet',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'pintura-interior',
    ],
    relationship:
      'Predomina el piso en trama compacta: comunidades, portales y bajantes compartidos condicionan rozas, baños y el ritmo de oficios.',
    source: 'https://www.ripollet.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'bdv-housing-trama',
    name: 'Pisos en Barberà del Vallès',
    type: 'housing-stock',
    citySlug: 'barbera-del-valles',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'locales-comerciales-retail',
      'albanileria',
      'pladur',
    ],
    relationship:
      'Stock mayoritariamente plurifamiliar en trama consolidada: acceso de material y normativa de comunidad pesan en derribos y redistribuciones.',
    source: 'https://www.bdv.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'sqv-housing-mixto',
    name: 'Pisos y casas en Sant Quirze del Vallès',
    type: 'housing-stock',
    citySlug: 'sant-quirze-del-valles',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-banos',
      'carpinteria',
    ],
    relationship:
      'Núcleo de pisos y vivienda unifamiliar / adosada en urbanizaciones: el acceso al inmueble marca si la obra es de portal o de solar.',
    source: 'https://www.santquirzevalles.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'cdv-housing-mixto',
    name: 'Vivienda en Castellar del Vallès',
    type: 'housing-stock',
    citySlug: 'castellar-del-valles',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-banos',
      'albanileria',
    ],
    relationship:
      'Pisos en el núcleo y casas en el entorno del Vallès: fachada, cubierta y acceso de obra pesan más fuera de la trama compacta.',
    source: 'https://www.castellarvalles.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'sent-housing-casas',
    name: 'Casas y baja densidad en Sentmenat',
    type: 'housing-stock',
    citySlug: 'sentmenat',
    relatedServices: [
      'rehabilitacion-casas',
      'reformas-integrales-pisos',
      'albanileria',
      'pintura-interior',
    ],
    relationship:
      'Municipio de tipología más unifamiliar / baja densidad: logística de obra, residuos y alcance de envolvente pesan distinto que en un bloque de pisos.',
    source: 'https://www.sentmenat.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'spm-housing-mixto',
    name: 'Pisos y casas en Santa Perpètua de Mogoda',
    type: 'housing-stock',
    citySlug: 'santa-perpetua-de-mogoda',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-banos',
      'albanileria',
    ],
    relationship:
      'Trama de pisos y vivienda unifamiliar en el Vallès: tipología real decide si priorizamos interior, fachada o acceso de furgoneta al solar.',
    source: 'https://www.staperpetua.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'pol-housing-mixto',
    name: 'Vivienda en Polinyà',
    type: 'housing-stock',
    citySlug: 'polinya',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-banos',
      'albanileria',
    ],
    relationship:
      'Pisos en núcleo y casas en entorno de menor densidad: el plan de obra cambia con el acceso real y el tipo de finca.',
    source: 'https://www.polinya.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'psp-housing-mixto',
    name: 'Pisos y casas en Palau-solità i Plegamans',
    type: 'housing-stock',
    citySlug: 'palau-solita-i-plegamans',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-banos',
      'carpinteria',
    ],
    relationship:
      'Mezcla de trama de pisos y vivienda unifamiliar: cotas de acceso y tipología condicionan montaje, derribo y retirada de runa.',
    source: 'https://www.palauplegamans.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'rel-housing-casas',
    name: 'Casas y baja densidad en Rellinars',
    type: 'housing-stock',
    citySlug: 'rellinars',
    relatedServices: [
      'rehabilitacion-casas',
      'reformas-integrales-pisos',
      'albanileria',
      'pintura-interior',
    ],
    relationship:
      'Municipio pequeño de predominio unifamiliar: acceso al solar, residuos y alcance de fachada/cubierta pesan más que en trama de bloques.',
    source: 'https://www.rellinars.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'ull-housing-casas',
    name: 'Casas y baja densidad en Ullastrell',
    type: 'housing-stock',
    citySlug: 'ullastrell',
    relatedServices: [
      'rehabilitacion-casas',
      'reformas-integrales-pisos',
      'albanileria',
      'pintura-interior',
    ],
    relationship:
      'Tipología mayoritariamente unifamiliar / baja densidad: la visita mira acceso, cubierta y residuos antes de fijar calendario.',
    source: 'https://www.ullastrell.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },
  {
    id: 'gal-housing-casas',
    name: 'Casas y baja densidad en Gallifa',
    type: 'housing-stock',
    citySlug: 'gallifa',
    relatedServices: [
      'rehabilitacion-casas',
      'reformas-integrales-pisos',
      'albanileria',
      'pintura-interior',
    ],
    relationship:
      'Municipio de baja densidad y tipología unifamiliar: logística de obra y mejoras parciales de edificio se planifican desde el acceso real al inmueble.',
    source: 'https://www.gallifa.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
  },

  // —— Wave 1 waste (L3) ——
  {
    id: 'mir-deixalleria-municipal',
    name: 'Deixalleria Municipal — Montcada i Reixac',
    displayName: 'Punto limpio municipal — Montcada i Reixac',
    type: 'waste-reuse',
    citySlug: 'montcada-i-reixac',
    relatedServices: [
      'reformas-banos',
      'reformas-cocinas',
      'reformas-integrales-pisos',
      'locales-comerciales-retail',
      'pintura-interior',
    ],
    relationship:
      'El punto limpio de La Ferreria (C/ Progrés) admite fracciones concretas de obra menor; el volumen de una reforma suele pedir contenedor o gestor. Planificamos la retirada en el alcance — no al contenedor de barrio ni al portal.',
    source:
      'https://www.montcada.cat/adreces-i-telefons/deixalleria-municipal.html',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
    url: 'https://www.montcada.cat/adreces-i-telefons/deixalleria-municipal.html',
  },
  {
    id: 'bdv-deixalleria-municipal',
    name: 'Deixalleria Municipal — Barberà del Vallès',
    displayName: 'Punto limpio municipal — Barberà del Vallès',
    type: 'waste-reuse',
    citySlug: 'barbera-del-valles',
    relatedServices: [
      'reformas-banos',
      'locales-comerciales-retail',
      'albanileria',
      'pladur',
    ],
    relationship:
      'El punto limpio de Circumval·lació admite fracciones y kg concretos (comercios con tarifa pública si aplica). Contrastamos qué cabe allí y qué sale con contenedor o gestor antes de demoler.',
    source: 'https://www.bdv.cat/deixalleria-municipal',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
    url: 'https://www.bdv.cat/deixalleria-municipal',
  },

  // —— Wave 2 Terrassa waste (L3) ——
  {
    id: 'ter-deixalleria-can-barba',
    name: 'Deixalleria Can Barba — Terrassa',
    displayName: 'Punto limpio Can Barba — Terrassa',
    type: 'waste-reuse',
    citySlug: 'terrassa',
    relatedServices: [
      'reformas-banos',
      'reformas-cocinas',
      'reformas-integrales-pisos',
      'pladur',
      'albanileria',
    ],
    relationship:
      'Can Barba (N-150) admite escombro de obra menor y otras fracciones municipales; el volumen de una reforma suele pedir contenedor o gestor. Planificamos la retirada en el alcance — no al contenedor de barrio ni al portal.',
    source: 'https://ecoequip.terrassa.cat/can-barba/',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
    url: 'https://ecoequip.terrassa.cat/can-barba/',
  },

  // —— Wave 2 Badalona waste (L3) ——
  {
    id: 'bad-deixalleria-pomar',
    name: 'Deixalleria Pomar — Badalona',
    displayName: 'Punto limpio Pomar — Badalona',
    type: 'waste-reuse',
    citySlug: 'badalona',
    relatedServices: [
      'reformas-banos',
      'reformas-cocinas',
      'reformas-integrales-pisos',
      'reformas-oficinas',
      'albanileria',
    ],
    relationship:
      'Pomar (Av. Cerdanya) admite fracciones que no van al contenedor de calle; el volumen de una reforma suele pedir contenedor o gestor. Planificamos la retirada en el alcance — no al portal ni al rellano.',
    source: 'https://www.badalona.cat/equipaments/deixalleria-pomar',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
    url: 'https://www.badalona.cat/equipaments/deixalleria-pomar',
    notes: 'Gorg is the other fixed deixalleria; Pomar is the primary L3 cue for Wave 2.',
  },

  // —— Wave 3 Cerdanyola waste (L3) ——
  {
    id: 'cer-deixalleria-municipal',
    name: 'Deixalleria Municipal — Cerdanyola del Vallès',
    displayName: 'Punto limpio municipal — Cerdanyola del Vallès',
    type: 'waste-reuse',
    citySlug: 'cerdanyola-del-valles',
    relatedServices: [
      'reformas-banos',
      'reformas-cocinas',
      'reformas-integrales-pisos',
      'reformas-oficinas',
      'albanileria',
    ],
    relationship:
      'El punto limpio de la carretera a Sant Cugat (km 2,2) admite fracciones que no van al contenedor de calle; el volumen de una reforma suele pedir contenedor o gestor. Planificamos la retirada en el alcance — no al portal ni al rellano.',
    source: 'https://www.cerdanyola.cat/guia/equipaments/deixalleria-municipal',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
    url: 'https://www.cerdanyola.cat/guia/equipaments/deixalleria-municipal',
  },

  // —— Wave 3 Sant Cugat waste (L3) ——
  {
    id: 'scv-deixalleria-can-calopa',
    name: 'Punt Verd Can Calopa — Sant Cugat',
    displayName: 'Punto limpio Can Calopa — Sant Cugat',
    type: 'waste-reuse',
    citySlug: 'sant-cugat-del-valles',
    relatedServices: [
      'reformas-banos',
      'reformas-integrales-pisos',
      'albanileria',
      'rehabilitacion-casas',
    ],
    relationship:
      'Can Calopa (punto limpio metropolitano) admite runa y otras fracciones que no van al contenedor de calle; el volumen de una reforma suele pedir contenedor o gestor. Planificamos la retirada en el alcance — no al portal ni al rellano.',
    source: 'https://transparencia.santcugat.cat/directori/punt-verd-de-can-calopa',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
    url: 'https://transparencia.santcugat.cat/directori/punt-verd-de-can-calopa',
    notes: 'Punt Verd del Centre is the other fixed point; Can Calopa is the primary L3 cue for Wave 3.',
  },
];
