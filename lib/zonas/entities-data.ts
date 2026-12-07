import type { LocalEntity } from './types';
import { BCN_ENTITY_ANGLES } from './entities-angles-barcelona';
import { SAB_ENTITY_ANGLES } from './entities-angles-sabadell';
import { WAVE1_ENTITY_ANGLES } from './entities-angles-montcada-barbera';
import { TER_ENTITY_ANGLES } from './entities-angles-terrassa';
import { BAD_ENTITY_ANGLES } from './entities-angles-badalona';
import { CER_ENTITY_ANGLES } from './entities-angles-cerdanyola';
import { SCV_ENTITY_ANGLES } from './entities-angles-sant-cugat';
import { D6_LIGHT_ENTITIES } from './entities-data-d6';

/**
 * Local Entities knowledge base (phase D).
 * Card template: docs/local-landings/entities.md
 * D6 light hubs: entities-data-d6.ts
 * BCN geo leaf angles: entities-angles-barcelona.ts
 * SAB geo leaf angles: entities-angles-sabadell.ts
 * Terrassa Wave 2: entities-angles-terrassa.ts
 * Badalona Wave 2: entities-angles-badalona.ts
 * Cerdanyola Wave 3: entities-angles-cerdanyola.ts
 * Sant Cugat Wave 3: entities-angles-sant-cugat.ts
 */

function withCityAngles(
  entity: LocalEntity,
  anglesById: Record<string, Record<string, string>>,
): LocalEntity {
  const angles = anglesById[entity.id];
  if (!angles) return entity;
  return { ...entity, relationshipByService: angles };
}
const CORE_ENTITIES: LocalEntity[] = [
  // —— Barcelona ——
  {
    id: 'bcn-ajuntament-eobres',
    name: 'Consulta previa de obras — Ajuntament de Barcelona',
    type: 'municipal',
    citySlug: 'barcelona',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'interiorismo-colaboracion',
      'reformas-terrazas-balcones',
      'ventanas',
      'aislamiento-termico-acustico',
      'impermeabilizaciones',
      'albanileria',
      'calefaccion-climatizacion',
      // Dropped: reformas-recibidores, reformas-cocinas (régimen/DIY/FP fill better).
      // Comerciales → bcn-eactivitats (municipal slot).
    ],
    relationship:
      'Antes de una reforma en Barcelona, la consulta previa telemática indica el régimen (assabentat, comunicat o llicència) según el inmueble y el alcance. Reformix encaja plazos y documentación a ese régimen concreto.',
    source:
      'https://ajuntament.barcelona.cat/urbanisme-accio-climatica-mobilitat-pla-barris-serveis-urbans/ca/serveis/urbanisme/eobres',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://ajuntament.barcelona.cat/urbanisme-accio-climatica-mobilitat-pla-barris-serveis-urbans/ca/serveis/urbanisme/eobres',
  },
  {
    id: 'bcn-regimen-obras',
    name: 'Régimen de obras menores en Barcelona',
    type: 'permits-rules',
    citySlug: 'barcelona',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'rehabilitacion-casas',
      'reformas-salones',
      'reformas-habitaciones',
      'reformas-terrazas-balcones',
      'reformas-recibidores',
      'interiorismo-colaboracion',
      'ventanas',
      'pintura-interior',
      'pladur',
      'electricidad',
      'fontaneria',
      'aislamiento-termico-acustico',
      'impermeabilizaciones',
      'instalacion-papel-pintado',
      // Comerciales: régimen de actividad → bcn-eactivitats; ruido → horarios.
    ],
    relationship:
      'Redistribuir interior suele ir por comunicat; acabados sin cambio de distribución pueden ser assabentat. El régimen exacto lo fija la consulta previa del Ayuntamiento — lo usamos para planificar plazos y documentación.',
    source:
      'https://seuelectronica.ajuntament.barcelona.cat/APPS/portaltramits/es/ciudadano/descripcio/T80i/default.html',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://seuelectronica.ajuntament.barcelona.cat/APPS/portaltramits/es/ciudadano/descripcio/T80i/default.html',
  },
  {
    id: 'bcn-horarios-ruido-obras',
    name: 'Horarios de obras y ruido (Ordenança del medi ambient)',
    type: 'permits-rules',
    citySlug: 'barcelona',
    relatedServices: [
      'reformas-integrales-pisos',
      'albanileria',
      'pladur',
      'reformas-salones',
      'reformas-habitaciones',
      'reformas-recibidores',
      'reformas-terrazas-balcones',
      // alicatado / baños: slot freed for showroom Porcelanosa
      'pintura-interior',
      'carpinteria',
      'electricidad',
      'impermeabilizaciones',
      'instalacion-papel-pintado',
      'reformas-oficinas',
      'locales-comerciales-retail',
      'restaurantes-bares',
      'gimnasios-centros-deportivos',
      'hoteles-alojamientos',
      'clinicas-centros-sanitarios',
    ],
    relationship:
      'En Barcelona las obras ruidosas se concentran en laborables; la maquinaria suele cortarse antes que el resto de la jornada, y el reglamento de la finca puede ser más estricto. Lo tenemos en cuenta al calendarizar demoliciones y rozas.',
    source: 'https://bcnroc.ajuntament.barcelona.cat/jspui/handle/11703/126354',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
    url: 'https://ajuntament.barcelona.cat/norma-portal-juridic/es/pdf/910414053',
    notes:
      'Artículo 44-6 Ordenança del medi ambient de Barcelona (2011, con modificaciones); source = BCNROC texto; url = portal jurídico (anexo impacto acústico obras). Verificar redacción vigente ante controversia.',
  },
  {
    id: 'bcn-zbe-rondas',
    name: 'ZBE Rondas de Barcelona',
    type: 'logistics',
    citySlug: 'barcelona',
    relatedServices: [
      'montaje-muebles-cocinas',
      'reformas-integrales-pisos',
      'ventanas',
      'calefaccion-climatizacion',
      'carpinteria',
      'impermeabilizaciones',
      'reformas-oficinas',
      'locales-comerciales-retail',
      'restaurantes-bares',
      'hoteles-alojamientos',
      'clinicas-centros-sanitarios',
      'gimnasios-centros-deportivos',
      // Dropped: electricidad, albanileria (régimen/waste/DIY more buyer-facing).
    ],
    relationship:
      'La zona de bajas emisiones afecta acceso de furgonetas y carga en obra dentro de las rondas. Coordinamos entrega y estacionamiento de trabajo con distintivo / autorizaciones vigentes.',
    source:
      'https://ajuntament.barcelona.cat/qualitataire/es/zona-de-bajas-emisiones/que-es-la-zona-de-bajas-emisiones-rondas-de-barcelona',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://ajuntament.barcelona.cat/qualitataire/es/zona-de-bajas-emisiones/que-es-la-zona-de-bajas-emisiones-rondas-de-barcelona',
  },
  {
    id: 'bcn-puntos-verdes-zona',
    name: 'Puntos verdes de zona — escombros y voluminosos',
    type: 'waste-reuse',
    citySlug: 'barcelona',
    relatedServices: [
      'montaje-muebles-cocinas',
      'reformas-integrales-pisos',
      'pladur',
      'albanileria',
      'reformas-terrazas-balcones',
      'pintura-interior',
      'carpinteria',
      'impermeabilizaciones',
      'locales-comerciales-retail',
      'restaurantes-bares',
      // baños / alicatado: waste slot freed so showroom Porcelanosa can surface with housing + municipal/DIY.
      // clínicas / gimnasios / hoteles: less buyer-facing waste cue.
    ],
    relationship:
      'Los residuos de obra (runa, voluminosos, restos de montaje) no van al contenedor de barrio: en Barcelona hay red de puntos verdes de zona y reglas propias para sacos/contenedores en vía. Planificamos la retirada en el alcance, no al final “como se pueda”.',
    source:
      'https://ajuntament.barcelona.cat/neteja-i-residus/es/recogida-domestica/red-de-puntos-verdes',
    verifiedAt: '2026-11-18',
    surfaces: ['hub', 'geo'],
    url: 'https://ajuntament.barcelona.cat/cercador-de-residus/es/res/RM0130',
  },
  {
    id: 'bcn-housing-eixample',
    name: 'Pisos en Eixample, Gràcia y trama consolidada',
    type: 'housing-stock',
    citySlug: 'barcelona',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-cocinas',
      'reformas-banos',
      'fontaneria',
      'reformas-salones',
      'interiorismo-colaboracion',
      'alicatado',
      'pladur',
      'aislamiento-termico-acustico',
      'albanileria',
      // Dropped: recibidores, habitaciones, papel (FP/horarios/régimen fill).
      // rehabilitacion-casas / terrazas / impermeabilizaciones → bcn-housing-unifamiliar
    ],
    relationship:
      'Muchos pisos de trama consolidada arrastran pasillos largos, estancias a patio de luces y forjados compartidos. Eso marca qué se puede abrir y qué instalaciones conviene renovar juntas.',
    source:
      'https://ajuntament.barcelona.cat/estadistica/castella/Estadistiques_per_temes/Habitatge_i_mercat_immobiliari/Habitatge/Cens_habitatges/index.htm',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
    notes:
      'Housing tipología for residential leaves only (not comerciales). Source = cens habitatge stats hub; not a per-finca claim.',
  },
  {
    id: 'bcn-barrio-sant-gervasi',
    name: 'Sarrià-Sant Gervasi',
    type: 'neighborhood',
    citySlug: 'barcelona',
    relatedServices: [
      'instalacion-papel-pintado',
      'reformas-habitaciones',
    ],
    relationship:
      'Distrito residencial donde Reformix ha ejecutado acabados (empapelado y pladur), con obra documentada en Sarrià-Sant Gervasi.',
    source:
      'https://www.reformix.barcelona/proyectos/papel-pintado-piso-sant-gervasi-barcelona',
    verifiedAt: '2026-11-21',
    surfaces: ['hub'],
    url: '/proyectos/papel-pintado-piso-sant-gervasi-barcelona',
    notes:
      'Hub-only: on geo the same project is shown via fp-papel-pintado-sant-gervasi (avoids duplicate proof cards).',
  },
  {
    id: 'bcn-ikea-gran-via',
    name: "IKEA Gran Via L'Hospitalet",
    type: 'furniture-retail',
    citySlug: 'barcelona',
    relatedServices: ['montaje-muebles-cocinas', 'reformas-cocinas'],
    relationship:
      'Tienda de referencia para muchos pedidos de mobiliario y cocinas de clientes en Barcelona; dispone de Click & Collect. Reformix monta tras tu compra o recogida.',
    source:
      'https://www.ikea.com/es/es/stores/barcelona-hospitalet/click-and-collect-ikea-gran-via-lhospitalet-pubdeb8c110/',
    verifiedAt: '2026-11-17',
    surfaces: ['geo'],
    url: 'https://www.ikea.com/es/es/stores/barcelona-hospitalet/',
    notes:
      "Dirección física en L'Hospitalet; citySlug barcelona por demanda de residentes BCN. UI: solo encaje Reformix tras compra, sin hedges legales.",
  },
  {
    id: 'bcn-conforama-badalona',
    name: 'Conforama Badalona (Montigalà)',
    type: 'furniture-retail',
    citySlug: 'barcelona',
    relatedServices: ['montaje-muebles-cocinas', 'reformas-cocinas'],
    relationship:
      'Tienda de muebles y cocinas en Montigalà (Badalona) habitual para clientes de Barcelona ciudad. Reformix monta el mobiliario tras la compra o la entrega a domicilio.',
    source: 'https://www.conforama.es/tienda-de-muebles-en-barcelona',
    verifiedAt: '2026-11-17',
    surfaces: ['geo'],
    url: 'https://www.conforama.es/tienda-de-muebles-en-barcelona',
    notes:
      'Dirección: Avinguda de la Comunitat Europea s/n, CC Montigalà, 08917 Badalona. citySlug barcelona por demanda BCN.',
  },
  {
    id: 'bcn-conforama-sant-boi',
    name: 'Conforama Sant Boi',
    type: 'furniture-retail',
    citySlug: 'barcelona',
    relatedServices: ['montaje-muebles-cocinas', 'reformas-cocinas'],
    relationship:
      'Punto Conforama en Sant Boi (Baix Llobregat) con envío frecuente a pisos de Barcelona. Encaja cuando el cliente aporta sofás, dormitorio o cocina de la cadena y necesita montaje.',
    source: 'https://www.conforama.es/tiendas/tienda-sant-boi,-barcelona-conforama',
    verifiedAt: '2026-11-17',
    surfaces: ['geo'],
    url: 'https://www.conforama.es/tiendas/tienda-sant-boi,-barcelona-conforama',
    notes:
      'Dirección: Carrer de les Alberedes 16, CC Sant Boi, 08830 Sant Boi de Llobregat. citySlug barcelona por demanda BCN.',
  },
  {
    id: 'bcn-leroy-merlin-urban',
    name: 'Leroy Merlin Urban Barcelona (Fontanella)',
    type: 'diy-hypermarket',
    citySlug: 'barcelona',
    relatedServices: [
      'pintura-interior',
      'alicatado',
      'reformas-banos',
      'pladur',
      'albanileria',
      'reformas-salones',
      'reformas-recibidores',
      'fontaneria',
      'electricidad',
      'carpinteria',
      'aislamiento-termico-acustico',
      'impermeabilizaciones',
      'instalacion-papel-pintado',
    ],
    relationship:
      'Hipermercado de bricolaje en el centro (C/ Fontanella): útil para materiales de baño, pintura y acabados cuando el cliente compra por su cuenta y Reformix ejecuta la obra.',
    source: 'https://www.leroymerlin.es/tiendas/urban-barcelona.html',
    verifiedAt: '2026-11-17',
    surfaces: ['geo'],
    url: 'https://www.leroymerlin.es/tiendas/urban-barcelona.html',
  },
  {
    id: 'bcn-bauhaus-zona-franca',
    name: 'BAUHAUS Barcelona — Passeig de la Zona Franca',
    type: 'diy-hypermarket',
    citySlug: 'barcelona',
    relatedServices: [
      'pintura-interior',
      'alicatado',
      'albanileria',
      'carpinteria',
      'fontaneria',
      'electricidad',
      'aislamiento-termico-acustico',
      'impermeabilizaciones',
      'ventanas',
      'calefaccion-climatizacion',
    ],
    relationship:
      'Gran superficie en Zona Franca para materiales de obra y bricolaje; encaja cuando el cliente aporta producto y necesita instalación o ejecución profesional en vivienda.',
    source: 'https://www.bauhaus.es/fc/barcelona/807',
    verifiedAt: '2026-11-17',
    surfaces: ['geo'],
    url: 'https://www.bauhaus.es/fc/barcelona/807',
  },
  {
    id: 'fp-papel-pintado-sant-gervasi',
    name: 'Empapelado en piso — Sarrià-Sant Gervasi',
    type: 'first-party',
    citySlug: 'barcelona',
    relatedServices: [
      'instalacion-papel-pintado',
      'reformas-habitaciones',
      'reformas-salones',
    ],
    relationship:
      'Proyecto Reformix ejecutado en Barcelona (Sarrià-Sant Gervasi): acabados reales documentados en este distrito.',
    source:
      'https://www.reformix.barcelona/proyectos/papel-pintado-piso-sant-gervasi-barcelona',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: '/proyectos/papel-pintado-piso-sant-gervasi-barcelona',
    notes: 'Pladur proof on geo → fp-pladur-sant-gervasi (same obra, pladur-first angle).',
  },
  {
    id: 'fp-montaje-cocina-horta',
    name: 'Montaje de cocina IKEA — Horta-Guinardó',
    type: 'first-party',
    citySlug: 'barcelona',
    relatedServices: ['montaje-muebles-cocinas', 'reformas-cocinas'],
    relationship:
      'Obra Reformix en Barcelona (Horta-Guinardó): instalaciones, montaje de cocina IKEA y encastre documentados en finca residencial.',
    source:
      'https://www.reformix.barcelona/proyectos/montaje-cocina-ikea-horta-guinardo-barcelona',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
    url: '/proyectos/montaje-cocina-ikea-horta-guinardo-barcelona',
    notes:
      'First-party proof for montaje/cocinas geo while leaf teaser stays hidden (<2 exact matches).',
  },
  {
    id: 'fp-pladur-sant-gervasi',
    name: 'Pladur preparado — Sarrià-Sant Gervasi',
    type: 'first-party',
    citySlug: 'barcelona',
    relatedServices: ['pladur'],
    relationship:
      'Misma obra en Sarrià-Sant Gervasi: pladur alisado (nichos, remates) documentado antes del empapelado. Referencia de preparación de soporte en finca residencial.',
    source:
      'https://www.reformix.barcelona/proyectos/papel-pintado-piso-sant-gervasi-barcelona',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
    url: '/proyectos/papel-pintado-piso-sant-gervasi-barcelona',
    notes:
      'Same project as papel; entity framed for pladur geo so the cue is thematic, not “empapelado” on a pladur page. Wording limited to facts in the project (alisado/nichos/remates).',
  },
  {
    id: 'bcn-pro-interioristas',
    name: 'Arquitectos e interioristas independientes (Barcelona)',
    type: 'pro-ecosystem',
    citySlug: 'barcelona',
    relatedServices: ['interiorismo-colaboracion', 'reformas-integrales-pisos'],
    relationship:
      'Ejecutamos proyectos de terceros en Barcelona: el diseño es del profesional; Reformix materializa en obra con un interlocutor claro. No sustituimos al estudio ni ofrecemos showroom de diseño propio en esta línea.',
    source: 'https://www.reformix.barcelona/interiorismo-colaboracion',
    verifiedAt: '2026-11-17',
    surfaces: ['geo'],
    notes:
      'Entidad de ecosistema (tipo 12), no un estudio nominal — evitar inventar firmas.',
  },
  {
    id: 'bcn-eactivitats',
    name: 'Consulta previa de actividades — eActivitats (Barcelona)',
    type: 'municipal',
    citySlug: 'barcelona',
    relatedServices: [
      'reformas-oficinas',
      'locales-comerciales-retail',
      'restaurantes-bares',
      'clinicas-centros-sanitarios',
      'gimnasios-centros-deportivos',
      'hoteles-alojamientos',
    ],
    relationship:
      'Abrir o reformar un local con actividad económica en Barcelona pasa por la consulta previa de actividades (eActivitats): régimen, epígrafe y documentación. Reformix alinea la obra al trámite de actividad sin confundirlo con la licencia de obras.',
    source:
      'https://ajuntament.barcelona.cat/urbanisme-accio-climatica-mobilitat-pla-barris-serveis-urbans/es/servicios/urbanismo/eactivitats',
    verifiedAt: '2026-12-02',
    surfaces: ['geo'],
    url: 'https://ajuntament.barcelona.cat/urbanisme-accio-climatica-mobilitat-pla-barris-serveis-urbans/es/servicios/urbanismo/eactivitats',
    notes:
      'Municipal slot on comerciales geo (eObres stays on vivienda). Angles = leaf activity, not generic obras. Deep tramitación path was unstable; hub eActivitats is the stable outbound.',
  },
  {
    id: 'bcn-housing-unifamiliar',
    name: 'Casas y unifamiliares en Barcelona',
    type: 'housing-stock',
    citySlug: 'barcelona',
    relatedServices: [
      'rehabilitacion-casas',
      'reformas-terrazas-balcones',
      'impermeabilizaciones',
      'ventanas',
      'calefaccion-climatizacion',
      'aislamiento-termico-acustico',
    ],
    relationship:
      'Las casas y unifamiliares son una minoría del parque barcelonés y se concentran sobre todo en barrios de montaña y trama menos densa. Condicionan acceso de obra, cubierta/fachada y si el encargo es envolvente frente a un piso de finca.',
    source:
      'https://www.idescat.cat/pub/?geo=mun%3A080193&id=censph&lang=es&n=6208',
    verifiedAt: '2026-11-21',
    surfaces: ['geo'],
    notes:
      'Tipología L3 vs bcn-housing-eixample (pisos trama). Source = Idescat cens habitatges Barcelona.',
  },
  {
    id: 'bcn-porcelanosa-diagonal',
    name: 'Porcelanosa Barcelona (Diagonal)',
    type: 'showroom',
    citySlug: 'barcelona',
    relatedServices: ['alicatado', 'reformas-banos', 'reformas-cocinas'],
    relationship:
      'Showroom oficial en Av. Diagonal: el cliente elige cerámica, baño o cocina; Reformix ejecuta colocación y obra húmeda sobre el material aportado o coordinado tras la visita al showroom.',
    source: 'https://www.porcelanosa.com/tienda-porcelanosa-barcelona-1715/',
    verifiedAt: '2026-11-21',
    surfaces: ['geo'],
    url: 'https://www.porcelanosa.com/tienda-porcelanosa-barcelona-1715/',
    notes: 'Showroom brand; no claim Reformix partnership — buyer brings material / choice.',
  },
  {
    id: 'bcn-peuat-allotjaments',
    name: 'Informe previo PEUAT — alojamientos turísticos (Barcelona)',
    type: 'permits-rules',
    citySlug: 'barcelona',
    relatedServices: ['hoteles-alojamientos'],
    relationship:
      'Hotel, hostal, apartamentos turísticos o HUT en Barcelona pueden exigir informe previo PEUAT antes de la actividad o de ampliar plazas. Reformix separa ese hito urbanístico del planning de obra por plantas: contrastamos con el técnico del cliente; no sustituimos el trámite.',
    source:
      'https://ajuntament.barcelona.cat/urbanisme-accio-climatica-mobilitat-pla-barris-serveis-urbans/ca/serveis/urbanisme/eactivitats/tramitacio-telematica-activitats',
    verifiedAt: '2026-12-02',
    surfaces: ['geo'],
    // Previous ES licencias path 404'd; keep the live eActivitats hub as outbound URL.
    url: 'https://ajuntament.barcelona.cat/urbanisme-accio-climatica-mobilitat-pla-barris-serveis-urbans/es/servicios/urbanismo/eactivitats',
    notes:
      'PEUAT informe previo is distinct from eActivitats consulta; leaf-only on hoteles. URL points at eActivitats hub (stable); contrast PEUAT in copy.',
  },
  {
    id: 'bcn-salut-centres',
    name: 'Autorización de centros sanitarios — Departament de Salut',
    type: 'permits-rules',
    citySlug: 'barcelona',
    relatedServices: ['clinicas-centros-sanitarios'],
    relationship:
      'Abrir o modificar un centro o servicio sanitario en Cataluña requiere autorización del Departament de Salut (requisitos técnico-sanitarios). Reformix ejecuta la obra alineada a ese marco y al plano funcional; no sustituimos la autorización sanitaria.',
    source:
      'https://salutweb.gencat.cat/ca/serveis/autoritzacions/autoritzacio/',
    verifiedAt: '2026-11-21',
    surfaces: ['geo'],
    url: 'https://salutweb.gencat.cat/ca/serveis/autoritzacions/centres-sanitaris-autoritzats-a-catalunya/',
    notes: 'Generalitat Salut — applies to BCN clínicas leaf; wording = contrastamos / alineamos.',
  },
  {
    id: 'bcn-fitxa-accessibilitat',
    name: 'Fitxa de condiciones de accesibilidad — establecimientos (Barcelona)',
    type: 'permits-rules',
    citySlug: 'barcelona',
    relatedServices: [
      'gimnasios-centros-deportivos',
      'reformas-oficinas',
      'locales-comerciales-retail',
      'restaurantes-bares',
      'hoteles-alojamientos',
    ],
    relationship:
      'Determinados locales de uso público en Barcelona deben disponer de la Fitxa de condiciones de accesibilidad (Código de accesibilidad de Cataluña). Si la reforma toca accesos, aseos o circulación, Reformix alinea el alcance a lo que el técnico declare en esa ficha — sin inventar el cumplimiento.',
    source:
      'https://www.barcelona.cat/infobarcelona/ca/tema/comerc-i-mercats/tens-un-establiment-aixi-pots-tramitar-la-fitxa-d-accessibilitat-que-ja-es-obligatoria_1493257.html',
    verifiedAt: '2026-11-21',
    surfaces: ['geo'],
    url: 'https://www.barcelona.cat/infobarcelona/ca/tema/comerc-i-mercats/tens-un-establiment-aixi-pots-tramitar-la-fitxa-d-accessibilitat-que-ja-es-obligatoria_1493257.html',
    notes: 'Decret 209/2023 Fitxa — buyer-facing for comerciales leaves; not a false “we certify accessibility”.',
  },

  // —— Sabadell ——
  {
    id: 'sab-ajuntament-comunicacio-obres',
    name: "Comunicació prèvia d'obres — Ajuntament de Sabadell",
    type: 'municipal',
    citySlug: 'sabadell',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'interiorismo-colaboracion',
      'reformas-terrazas-balcones',
      'reformas-banos',
      'ventanas',
      'aislamiento-termico-acustico',
      'impermeabilizaciones',
      'albanileria',
      // Dropped acabado/puntual leaves → horarios + housing + Leroy + Punts fill.
      // Comerciales → sab-comunicacio-activitat (municipal slot).
    ],
    relationship:
      'En Sabadell muchas reformas interiores van por comunicació prèvia (no llicència) si no afectan estructura ni patrimonio. Reformix contrastamos el régimen y alineamos alcance y documentación con el trámite municipal.',
    source: 'https://seu.sabadell.cat/opensiac/action/tramitesinfo?id=97&method=enter',
    verifiedAt: '2026-11-20',
    surfaces: ['hub', 'geo'],
    url: 'https://seu.sabadell.cat/opensiac/action/tramitesinfo?id=97&method=enter',
  },
  {
    id: 'sab-horarios-ruido-obras',
    name: 'Horarios de obras y ruido — Ordenança de Sabadell',
    type: 'permits-rules',
    citySlug: 'sabadell',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-salones',
      'reformas-habitaciones',
      'reformas-recibidores',
      'reformas-terrazas-balcones',
      'albanileria',
      'pladur',
      'alicatado',
      'pintura-interior',
      'instalacion-papel-pintado',
      'carpinteria',
      'electricidad',
      'calefaccion-climatizacion',
      'aislamiento-termico-acustico',
      'impermeabilizaciones',
      'ventanas',
      'interiorismo-colaboracion',
      'reformas-oficinas',
      'locales-comerciales-retail',
      'restaurantes-bares',
      'clinicas-centros-sanitarios',
      'gimnasios-centros-deportivos',
      'hoteles-alojamientos',
    ],
    relationship:
      'En Sabadell el horario de obra es 8–21 h de lunes a viernes y 10–21 h sábados/festivos; la maquinaria suele cortarse a las 20 h. El reglamento de la finca puede ser más estricto: lo tenemos en cuenta al calendarizar demoliciones y rozas.',
    source: 'https://web.sabadell.cat/ordenanca-municipal',
    verifiedAt: '2026-11-20',
    surfaces: ['hub', 'geo'],
    url: 'https://web.sabadell.cat/images/Soroll/ordenan%C3%A7asorollSBD2011.pdf',
    notes:
      'Art. obra: horario trabajo 8–21 laborables / 10–21 sáb-fest; maquinaria 8–20 / 10–20. Verificar redacción vigente ante controversia.',
  },
  {
    id: 'sab-punts-blaus',
    name: 'Punts Blaus — deixalleries de Sabadell',
    type: 'waste-reuse',
    citySlug: 'sabadell',
    relatedServices: [
      'montaje-muebles-cocinas',
      'reformas-integrales-pisos',
      'reformas-banos',
      'rehabilitacion-casas',
      'reformas-habitaciones',
      'reformas-recibidores',
      'pladur',
      'albanileria',
      'alicatado',
      'impermeabilizaciones',
      'fontaneria',
      'pintura-interior',
      'instalacion-papel-pintado',
      'carpinteria',
      'locales-comerciales-retail',
      'restaurantes-bares',
      // Dropped: electricidad, cocinas (retail-first), terrazas/ventanas/calefaccion/interiorismo.
    ],
    relationship:
      'Sabadell tiene Punts Blaus fijos (Can Llong y Parc Central) que admiten runes y voluminosos; no admiten pladur ni uralitas. Planificamos la retirada de obra en el alcance — no al contenedor de barrio ni al portal.',
    source: 'https://web.sabadell.cat/deixalleries',
    verifiedAt: '2026-11-20',
    surfaces: ['hub', 'geo'],
    url: 'https://web.sabadell.cat/deixalleries',
    notes:
      'Hub + geo: operational waste L3 for Sabadell (complements sede without inventing obra).',
  },
  {
    id: 'sab-sede-logistics',
    name: 'Base operativa Reformix en Sabadell',
    type: 'logistics',
    citySlug: 'sabadell',
    relatedServices: [
      'montaje-muebles-cocinas',
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-oficinas',
      'locales-comerciales-retail',
      'clinicas-centros-sanitarios',
      'gimnasios-centros-deportivos',
      'hoteles-alojamientos',
      'interiorismo-colaboracion',
      'restaurantes-bares',
      // Dropped técnicos puntuales → Leroy / Punts / housing / horarios fill.
    ],
    relationship:
      'Reformix tiene sede en Sabadell: visita, franjas de carga y rutas de obra en el municipio se planifican desde aquí, con plazos más predecibles que una logística “desde fuera” del Vallès.',
    source: 'https://www.reformix.barcelona/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
    // Relative path: same-origin absolute URLs were treated as external+nofollow.
    url: '/contacto',
    notes:
      'reformas-banos omitted so geo can surface horarios de ruido (buyer-facing for obra húmeda) within the 4-slot cap. Link to contacto (not hub self-link).',
  },
  {
    id: 'sab-ikea',
    name: 'IKEA Sabadell',
    type: 'furniture-retail',
    citySlug: 'sabadell',
    relatedServices: ['montaje-muebles-cocinas', 'reformas-cocinas'],
    relationship:
      'Tienda en Via Sabadell con planificación, encimeras a medida, envío y Click & Collect. Punto de partida frecuente para montaje de muebles y cocinas en Sabadell y el Vallès.',
    source: 'https://www.ikea.com/es/es/stores/barcelona-sabadell/',
    verifiedAt: '2026-11-20',
    surfaces: ['geo'],
    url: 'https://www.ikea.com/es/es/stores/barcelona-sabadell/',
  },
  {
    id: 'sab-conforama',
    name: 'Conforama Sabadell',
    type: 'furniture-retail',
    citySlug: 'sabadell',
    relatedServices: ['montaje-muebles-cocinas', 'reformas-cocinas'],
    relationship:
      'Retail de mobiliario en Centro Comercial Via (Carrer de Can Borrell, Sabadell); relevante para montaje tras compra de sofás, dormitorios o cocinas del cliente.',
    source: 'https://www.conforama.es/tiendas/tienda-sabadell,-barcelona-conforama',
    verifiedAt: '2026-11-20',
    surfaces: ['geo'],
    url: 'https://www.conforama.es/tiendas/tienda-sabadell,-barcelona-conforama',
  },
  {
    id: 'sab-leroy-merlin',
    name: 'Leroy Merlin Sabadell',
    type: 'diy-hypermarket',
    citySlug: 'sabadell',
    relatedServices: [
      'montaje-muebles-cocinas',
      'reformas-cocinas',
      'reformas-banos',
      'pintura-interior',
      'instalacion-papel-pintado',
      'alicatado',
      'pladur',
      'reformas-salones',
      'reformas-habitaciones',
      'reformas-recibidores',
      'albanileria',
      'carpinteria',
      'electricidad',
      'ventanas',
      'calefaccion-climatizacion',
      'impermeabilizaciones',
      'locales-comerciales-retail',
      'gimnasios-centros-deportivos',
      'hoteles-alojamientos',
      'fontaneria',
    ],
    relationship:
      'Hipermercado DIY en Via Sabadell (Serra de Galliners): materiales, sanitarios y módulos frecuentes en reformas y montaje locales. Coordinamos visita y entrega con el día de obra.',
    source: 'https://www.leroymerlin.es/tiendas/sabadell.html',
    verifiedAt: '2026-11-20',
    surfaces: ['geo'],
    url: 'https://www.leroymerlin.es/tiendas/sabadell.html',
  },
  {
    id: 'sab-housing-valles',
    name: 'Vivienda en Sabadell y trama del Vallès Occidental',
    type: 'housing-stock',
    citySlug: 'sabadell',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-banos',
      'reformas-salones',
      'reformas-habitaciones',
      'reformas-recibidores',
      'interiorismo-colaboracion',
      'reformas-terrazas-balcones',
      'aislamiento-termico-acustico',
      'impermeabilizaciones',
      'fontaneria',
      'electricidad',
      'calefaccion-climatizacion',
      'pintura-interior',
      'instalacion-papel-pintado',
      'carpinteria',
      // Dropped: ventanas, pladur, cocinas, albanileria (covered by Punts/Leroy/horarios elsewhere).
    ],
    relationship:
      'Sabadell mezcla pisos de finca antigua y bloques consolidados con casas y adosados en el Vallès. Condiciona si el encargo es redistribución de piso o rehabilitación de casa, y cómo entran materiales y residuos.',
    source: 'https://web.sabadell.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
    notes:
      'Avoid unverified «Eixample» label on Sabadell; tipología = finca antigua / bloques / casas Vallès.',
  },
  {
    id: 'sab-comunicacio-activitat',
    name: "Comunicació d'inici d'activitat — Ajuntament de Sabadell",
    type: 'municipal',
    citySlug: 'sabadell',
    relatedServices: [
      'reformas-oficinas',
      'locales-comerciales-retail',
      'restaurantes-bares',
      'clinicas-centros-sanitarios',
      'gimnasios-centros-deportivos',
      'hoteles-alojamientos',
    ],
    relationship:
      'Abrir o modificar una actividad en un local de Sabadell se comunica al Ayuntamiento (con certificado o proyecto técnico según el epígrafe), normalmente tras las obras. Reformix separa el alcance de obra del hito de actividad para no mezclar plazos.',
    source: 'https://seu.sabadell.cat/opensiac/action/tramitesinfo?id=690&method=enter',
    verifiedAt: '2026-11-21',
    surfaces: ['geo'],
    url: 'https://seu.sabadell.cat/opensiac/action/tramitesinfo?id=690&method=enter',
    notes:
      'Municipal slot on SAB comerciales geo; obras remain sab-ajuntament-comunicacio-obres on vivienda/técnicos.',
  },

  // —— D4: otros hubs (perfil ligero) ——
  {
    id: 'bad-ikea-montigala',
    name: 'IKEA Badalona (Montigalà)',
    type: 'furniture-retail',
    citySlug: 'badalona',
    relatedServices: ['montaje-muebles-cocinas', 'reformas-cocinas'],
    relationship:
      'Tienda en Polígono Montigalà con Click & Collect; ancla comercial fuerte para montaje de muebles y cocinas en Badalona y el Besòs.',
    source: 'https://www.ikea.com/es/es/stores/barcelona-badalona/',
    verifiedAt: '2026-11-17',
    surfaces: ['geo'],
    url: 'https://www.ikea.com/es/es/stores/barcelona-badalona/',
  },
  {
    id: 'bad-assabentat-obres',
    name: 'Comunicació d’obres menors (assabentat) — Badalona',
    displayName: 'Comunicación de obras menores — Badalona',
    type: 'municipal',
    citySlug: 'badalona',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'reformas-oficinas',
      'pintura-interior',
    ],
    relationship:
      'Para reformas interiores sin cambio de distribución, estructura ni fachada, Badalona usa el régimen de obras menores (comunicación). Encajamos el alcance al trámite municipal antes de calendarizar obra.',
    source: 'https://www.badalona.cat/ca/serveis-ajuntament/llicencies-dobres-i-activitats/llicencies-dobres',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
    url: 'https://www.badalona.cat/ca/serveis-ajuntament/llicencies-dobres-i-activitats/llicencies-dobres',
  },
  {
    id: 'lht-ikea-gran-via',
    name: "IKEA Gran Via L'Hospitalet",
    type: 'furniture-retail',
    citySlug: 'hospitalet-de-llobregat',
    relatedServices: ['montaje-muebles-cocinas', 'reformas-cocinas'],
    relationship:
      'Tienda en el Districte Econòmic / Gran Via con Click & Collect; referencia local para montaje tras compra de mobiliario o cocina en L’Hospitalet.',
    source:
      'https://www.ikea.com/es/es/stores/barcelona-hospitalet/click-and-collect-ikea-gran-via-lhospitalet-pubdeb8c110/',
    verifiedAt: '2026-11-17',
    surfaces: ['geo'],
    url: 'https://www.ikea.com/es/es/stores/barcelona-hospitalet/',
  },
  {
    id: 'lht-comunicacio-obres',
    name: "Comunicación previa de obras — L'Hospitalet",
    type: 'municipal',
    citySlug: 'hospitalet-de-llobregat',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'pintura-interior',
      'albanileria',
    ],
    relationship:
      'Actuaciones de poca complejidad (interiores, persianas, reparaciones asimilables) van por comunicación previa municipal. Reformix alinea el alcance del encargo a ese marco.',
    source:
      'https://seuelectronica2.l-h.cat/siac/Procedimiento_ver_doc.aspx?din=150&lang=ca-ES',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: 'https://seuelectronica2.l-h.cat/siac/Procedimiento_ver_doc.aspx?din=150&lang=ca-ES',
  },
  {
    id: 'lht-housing-trama-densa',
    name: "Pisos en trama densa de L'Hospitalet",
    type: 'housing-stock',
    citySlug: 'hospitalet-de-llobregat',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-cocinas',
      'reformas-banos',
      'reformas-salones',
      'fontaneria',
      'albanileria',
      'pintura-interior',
    ],
    relationship:
      'Predomina el piso en bloques densos con portales estrechos y comunidades activas. Condiciona franjas de obra ruidosa, subida de material y cómo encadenamos oficios sin alargar molestias.',
    source: 'https://www.l-h.cat/',
    verifiedAt: '2026-11-21',
    surfaces: ['hub', 'geo'],
    notes:
      'Tipología AMB densa para hub Condiciones ≥2; no vignette de barrio sin first-party.',
  },
  {
    id: 'bad-housing-trama',
    name: 'Vivienda en trama consolidada de Badalona',
    type: 'housing-stock',
    citySlug: 'badalona',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-cocinas',
      'reformas-banos',
      'reformas-oficinas',
      'rehabilitacion-casas',
      'fontaneria',
      'pintura-interior',
    ],
    relationship:
      'Badalona mezcla pisos de trama consolidada con vivienda en pendiente hacia Collserola. Eso marca acceso de furgoneta, subida de material y si el encargo es redistribución de piso o rehabilitación de casa.',
    source: 'https://www.badalona.cat/',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
    notes:
      'Housing tipología for hub Condiciones ≥2; also offices in trama for Wave 2; IKEA stays geo-only.',
  },
  {
    id: 'ter-comunicacio-obres',
    name: "Comunicació prèvia d'obres (CMOB) — Terrassa",
    displayName: 'Comunicación previa de obras — Terrassa',
    type: 'municipal',
    citySlug: 'terrassa',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'pladur',
      'pintura-interior',
    ],
    relationship:
      'En Terrassa, muchas obras interiores sin cambio de distribución ni tabiques de pladur van por comunicación previa municipal. Lo usamos para fijar documentación y plazos antes de la visita — sin dar el régimen por hecho.',
    source: 'https://aoberta.terrassa.cat/tramits/fitxa.jsp?id=1501',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
    url: 'https://aoberta.terrassa.cat/tramits/fitxa.jsp?id=1501',
  },
  {
    id: 'ter-housing-valles',
    name: 'Vivienda en Terrassa y trama del Vallès Occidental',
    type: 'housing-stock',
    citySlug: 'terrassa',
    relatedServices: [
      'reformas-integrales-pisos',
      'rehabilitacion-casas',
      'reformas-cocinas',
      'reformas-banos',
      'pladur',
      'reformas-salones',
      'aislamiento-termico-acustico',
    ],
    relationship:
      'Terrassa combina pisos de bloque consolidado con casas y adosados en el Vallès. Condiciona si el encargo es redistribución de piso o rehabilitación de casa, y cómo entran materiales y residuos.',
    source: 'https://www.terrassa.cat/',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
    notes: 'Housing tipología for hub Condiciones ≥2 alongside CMOB municipal.',
  },
  {
    id: 'fp-fachada-castelldefels',
    name: 'Rehabilitación de fachada — casa familiar en Castelldefels',
    type: 'first-party',
    citySlug: 'castelldefels',
    relatedServices: ['rehabilitacion-casas', 'albanileria'],
    relationship:
      'Proyecto Reformix en Castelldefels: rehabilitación de fachada documentada en el municipio.',
    source:
      'https://www.reformix.barcelona/proyectos/rehabilitacion-fachada-castelldefels-casa-familiar',
    verifiedAt: '2026-11-17',
    surfaces: ['hub', 'geo'],
    url: '/proyectos/rehabilitacion-fachada-castelldefels-casa-familiar',
  },
  {
    id: 'fp-alicatado-escaleras-montmar',
    name: 'Alicatado exterior de escaleras — Montmar, Castelldefels',
    type: 'first-party',
    citySlug: 'castelldefels',
    relatedServices: ['alicatado', 'albanileria'],
    relationship:
      'Obra Reformix en Montmar (Castelldefels): escaleras y plataformas exteriores con solera a pendiente y remates a piedra documentados.',
    source:
      'https://www.reformix.barcelona/proyectos/alicatado-exterior-escaleras-montmar-castelldefels',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
    url: '/proyectos/alicatado-exterior-escaleras-montmar-castelldefels',
  },
  {
    id: 'fp-alicatado-patron-montmar',
    name: 'Alicatado exterior con patrón — Montmar, Castelldefels',
    type: 'first-party',
    citySlug: 'castelldefels',
    relatedServices: ['alicatado', 'albanileria'],
    relationship:
      'Patio en Montmar con patrón cerámico de varios formatos en suelo y paredes, incluida la zona de barbacoa — alicatado exterior documentado.',
    source:
      'https://www.reformix.barcelona/proyectos/alicatado-exterior-patron-ceramico-montmar-castelldefels',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
    url: '/proyectos/alicatado-exterior-patron-ceramico-montmar-castelldefels',
  },
  {
    id: 'fp-fachada-montmar',
    name: 'Rehabilitación de fachada de patio — Montmar, Castelldefels',
    type: 'first-party',
    citySlug: 'castelldefels',
    relatedServices: ['rehabilitacion-casas', 'albanileria'],
    relationship:
      'Fachada de patio en Montmar: saneado, pintura rugosa y zócalo de piedra documentados — distinto de una fachada alta con andamio.',
    source:
      'https://www.reformix.barcelona/proyectos/rehabilitacion-fachada-montmar-castelldefels',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
    url: '/proyectos/rehabilitacion-fachada-montmar-castelldefels',
  },
  {
    id: 'fp-cocina-ikea-cornella',
    name: 'Reforma de cocina IKEA — Cornellà de Llobregat',
    type: 'first-party',
    citySlug: 'cornella-de-llobregat',
    relatedServices: [
      'reformas-cocinas',
      'montaje-muebles-cocinas',
      'pladur',
      'alicatado',
    ],
    relationship:
      'Cocina IKEA en Cornellà con Pladur, alicatado de cocción y pasillo de lavadora: instalaciones y montaje documentados en el Baix Llobregat.',
    source:
      'https://www.reformix.barcelona/proyectos/reforma-cocina-ikea-cornella-de-llobregat',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
    url: '/proyectos/reforma-cocina-ikea-cornella-de-llobregat',
  },
  {
    id: 'fp-integral-vilanova',
    name: 'Reforma integral de piso — Vilanova i la Geltrú',
    type: 'first-party',
    citySlug: 'vilanova-i-la-geltru',
    relatedServices: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'pintura-interior',
    ],
    relationship:
      'Integral en un piso de Vilanova: cocina Obramat, baño e instalaciones con vecinos y portal reales del Garraf.',
    source:
      'https://www.reformix.barcelona/proyectos/reforma-integral-piso-vilanova-i-la-geltru',
    verifiedAt: '2026-12-06',
    surfaces: ['hub', 'geo'],
    url: '/proyectos/reforma-integral-piso-vilanova-i-la-geltru',
  },
];

export const LOCAL_ENTITIES: LocalEntity[] = [
  ...CORE_ENTITIES.map((e) => {
    if (e.citySlug === 'sabadell') return withCityAngles(e, SAB_ENTITY_ANGLES);
    if (e.citySlug === 'terrassa') return withCityAngles(e, TER_ENTITY_ANGLES);
    if (e.citySlug === 'badalona') return withCityAngles(e, BAD_ENTITY_ANGLES);
    return withCityAngles(e, BCN_ENTITY_ANGLES);
  }),
  ...D6_LIGHT_ENTITIES.map((e) =>
    withCityAngles(e, {
      ...WAVE1_ENTITY_ANGLES,
      ...TER_ENTITY_ANGLES,
      ...BAD_ENTITY_ANGLES,
      ...CER_ENTITY_ANGLES,
      ...SCV_ENTITY_ANGLES,
    }),
  ),
];
