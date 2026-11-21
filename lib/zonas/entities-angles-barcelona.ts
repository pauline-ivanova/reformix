/**
 * Leaf-specific entity blurbs for Barcelona geo-service pages.
 * Keys must be ⊆ entity.relatedServices. Merged in entities-data.ts.
 * E2 técnicos/comerciales: entities-angles-barcelona-e2.ts (merged below).
 */
import { BCN_ENTITY_ANGLES_E2 } from './entities-angles-barcelona-e2';

const BCN_ENTITY_ANGLES_CORE: Record<string, Record<string, string>> = {
  'bcn-ajuntament-eobres': {
    'reformas-integrales-pisos':
      'Antes de una integral, la consulta previa fija si redistribuir va por comunicat u otro régimen. Encajamos documentación y calendario al resultado — no empezamos derribos a ciegas.',
    'rehabilitacion-casas':
      'Fachada, cubierta o cambio estructural no se tratan como un piso interior: la consulta previa orienta el régimen y si hace falta técnico. Lo alineamos en la visita al solar.',
    'interiorismo-colaboracion':
      'Cuando ejecutamos un plano de estudio, acordamos quién aporta qué a eObres: Reformix alinea obra y plazos; el proyectista lo que corresponda a su firma.',
    'reformas-terrazas-balcones':
      'Cerramiento, volumen o cambio visible en fachada suele salir del régimen de un interior. La consulta previa aclara viabilidad antes de presupuestar aluminio o estructura ligera.',
  },

  'bcn-regimen-obras': {
    'reformas-integrales-pisos':
      'Redistribuir medio piso suele encajar en comunicat; un lavado de cara sin tocar tabiques, en régimen menor. No usamos la misma etiqueta que para una sola estancia.',
    'reformas-cocinas':
      'Cocina sin cambiar distribución ≠ cocina abierta al estar. El régimen lo fija el alcance real (tabique sí/no), no el nombre de la partida en el presupuesto.',
    'reformas-banos':
      'Baño sin redistribuir el resto del piso suele ser régimen menor; mover aparatos o rozas estructurales se revisa aparte. Lo dejamos claro antes de demoler.',
    'rehabilitacion-casas':
      'Envolvente o cubierta pueden salir del marco de “obras menores” de un piso. El régimen se confirma caso a caso con el Ayuntamiento y el alcance visitado.',
    'reformas-salones':
      'Pintura y suelos en el estar ≈ régimen menor; tirar el tabique a cocina ya es otro encaje. Separaremos ambos en el presupuesto si el brief los mezcla.',
    'reformas-habitaciones':
      'Empapelar o pintar un dormitorio no es lo mismo que abrir huecos entre habitaciones. El régimen sigue al alcance, no al número de estancias.',
    'reformas-terrazas-balcones':
      'Solado interior de terraza ≠ cerramiento a fachada. El régimen de obras menores cubre poco lo visible al exterior: lo contrastamos antes del alzado.',
    'interiorismo-colaboracion':
      'El régimen lo marca lo que se construye (tabiques, instalaciones), no el autor del plano. Alineamos el alcance técnico del estudio con el trámite real.',
    'reformas-recibidores':
      'Hall con solo pintura o armario suele ser régimen menor; abrir tabique al salón ya no. Marcamos el perímetro real antes de derribar.',
    'instalacion-papel-pintado':
      'Empapelar sin tocar distribución suele ser régimen menor. Si el brief mezcla papel con derribo de tabiques, el régimen ya no es el de “solo acabado”.',
  },

  'bcn-horarios-ruido-obras': {
    'reformas-integrales-pisos':
      'En una integral las demoliciones y rozas concentran el ruido: las acotamos a laborables y al reglamento de la finca para no alargar semanas de pico.',
    'reformas-salones':
      'Rozas e iluminación en el estar se hacen en franjas cortas. Evitamos convertir el salón en obra eterna de martillo en horario de descanso.',
    'reformas-habitaciones':
      'Lijado, rozas o armarios en dormitorio con el piso habitado: picos cortos en franjas que admita la comunidad.',
    'reformas-recibidores':
      'Obra de hall es corta pero suena en el portal. Avisamos y concentraremos demoliciones o solado en franjas que admita la comunidad.',
    'reformas-terrazas-balcones':
      'Trabajo exterior (solado, barandilla) también tiene límite de ruido y vecinos abajo. Franjas laborales y protección de fachada van en el planning.',
    albanileria:
      'Rozas y demoliciones de albañilería se acotan a horarios de obra ruidosa en Barcelona; el reglamento de finca puede ser más estricto que la ordenanza.',
    pladur:
      'Corte y atornillado de pladur tienen picos de ruido: los metemos en franjas laborales y protegemos zonas comunes del polvo fino.',
    'instalacion-papel-pintado':
      'Preparación de pared (lijado, masilla) molesta más que el tendido del papel. Acotamos picos; el encolado en sí es más silencioso.',
  },

  'bcn-zbe-rondas': {
    'montaje-muebles-cocinas':
      'La ZBE condiciona furgoneta el día del montaje y del Click & Collect. Coordinamos franja de carga con distintivo vigente para no dejar módulos en doble fila.',
    'reformas-integrales-pisos':
      'Durante una integral entran runa, yeso y sanitarios dentro de las rondas. Planificamos accesos de obra con la ZBE, no solo el calendario de gremios.',
  },

  'bcn-puntos-verdes-zona': {
    'montaje-muebles-cocinas':
      'Cartón, porexpan y voluminosos del montaje no van al contenedor de barrio. Si el alcance incluye retirada, sacamos embalaje a punto verde de zona.',
    'reformas-integrales-pisos':
      'Runa de una integral va a puntos verdes de zona / gestor, no al portal. La retirada se planifica con las demoliciones, no al final “como se pueda”.',
    'reformas-terrazas-balcones':
      'Solado viejo y restos de impermeabilización son residuos de obra: salida controlada a punto verde de zona, no a la vía bajo el balcón.',
    pladur:
      'Recortes de placa y embalaje no van al contenedor de barrio. En el alcance fijamos si la retirada va con saco o contenedor de obra / gestor; no se improvisan residuos en el portal.',
    albanileria:
      'Runa de albañilería no se deja en la calle: planificación de contenedor o punto verde de zona según volumen.',
  },

  'bcn-housing-eixample': {
    'reformas-integrales-pisos':
      'Pisos con pasillo largo y estancias a patio: redistribuir implica qué se puede abrir y qué instalaciones renovar juntas. La tipología manda el alcance.',
    'reformas-cocinas':
      'Cocinas a patio de luces o a calle estrecha condicionan luz, extracción y subida de módulos. El layout se valida con el piso real, no solo con el catálogo.',
    'reformas-banos':
      'Baños en finca antigua suelen compartir bajante y espesores irregulares. El replanteo parte de esa tipología, no de un baño de showroom.',
    'reformas-salones':
      'Estares a patio o a calle en manzana densa: luz y forjado compartido limitan aperturas. Acabados o derribo se deciden con esa trama en mente.',
    'interiorismo-colaboracion':
      'Un plano ambicioso en finca consolidada se ejecuta solo tras contrastar muros, patio y ascensor. El diseño sobrevive si la tipología está en el planning.',
    fontaneria:
      'Bajantes y rozas en trama consolidada condicionan cualquier intervención de fontanería. Partimos del edificio real, no del esquema genérico.',
  },

  'bcn-barrio-sant-gervasi': {
    'reformas-habitaciones':
      'En Sarrià-Sant Gervasi hemos ejecutado habitaciones con pladur y papel: prueba de barrio para polvo, acceso y acabados — no plantilla para todo Barcelona.',
    'instalacion-papel-pintado':
      'Caso documentado de empapelado en Sarrià-Sant Gervasi: referencia real de soporte y ejecución en este distrito.',
  },

  'bcn-ikea-gran-via': {
    'montaje-muebles-cocinas':
      'Muchos pedidos de BCN salen de IKEA Gran Via (L’Hospitalet) con Click & Collect. Coordinamos recogida o domicilio con el día de montaje en tu piso.',
    'reformas-cocinas':
      'Si la cocina es de IKEA u otra tienda, separamos obra (agua, luz, alicatado) de montaje de módulos. Gran Via suele ser el origen logístico del mobiliario.',
  },

  'bcn-conforama-badalona': {
    'montaje-muebles-cocinas':
      'Conforama Montigalà (Badalona) es origen habitual de sofás, dormitorios y cocinas para clientes de Barcelona. Montamos tras compra o entrega a tu finca.',
    'reformas-cocinas':
      'Cocina Conforama + obra en el piso: separamos montaje de módulos de fontanería/alicatado para que el presupuesto no mezcle partidas.',
  },

  'bcn-conforama-sant-boi': {
    'montaje-muebles-cocinas':
      'Desde Sant Boi llegan muchos pedidos Conforama a pisos de Barcelona. Fijamos franja de montaje cuando el material ya está en el portal o en el salón.',
    'reformas-cocinas':
      'Si aportas cocina Conforama de Sant Boi, el montaje va aparte de la obra húmeda. Encaje típico tras entrega a domicilio en la ciudad.',
  },

  'bcn-leroy-merlin-urban': {
    'reformas-banos':
      'Puedes aportar sanitarios o alicatado de Leroy Merlin Urban (Fontanella); nosotros fijamos desagües, estanqueidad y secuencia. El ticket de tienda no sustituye el alcance de obra.',
    'reformas-salones':
      'Suelos, pintura o iluminación de Fontanella encajan si el soporte está preparado. Reformix ejecuta; tú eliges material en tienda si quieres.',
    'reformas-recibidores':
      'Armario, pintura o suelo de entrada comprados en Urban: montamos/instalamos según alcance. Medimos el hall antes de que el mueble no quepa en el portal.',
    'pintura-interior':
      'Pintura y utensilios de Leroy Merlin Urban cuando el cliente aporta producto y Reformix aplica en obra.',
    alicatado:
      'Revestimientos de Urban para baño/cocina: Reformix coloca si el soporte y el alcance están claros.',
    pladur:
      'Placas y perfiles de bricolaje urbano: útiles si el cliente aporta material y nosotros ejecutamos el tabique o techo.',
    albanileria:
      'Materiales de albañilería ligera desde Fontanella cuando el encargo es ejecución, no suministro completo.',
  },

  'bcn-bauhaus-zona-franca': {
    'pintura-interior':
      'BAUHAUS Zona Franca como origen de pintura/material cuando el cliente compra y Reformix aplica.',
    alicatado:
      'Gran superficie para gres y complementos: encaja si aportas material y nosotros alicatamos.',
    albanileria:
      'Áridos y materiales de obra desde Zona Franca cuando el alcance es ejecución profesional en vivienda.',
    carpinteria:
      'Tableros y herrajes de BAUHAUS si el cliente aporta producto y Reformix instala carpintería.',
  },

  'fp-papel-pintado-sant-gervasi': {
    'reformas-habitaciones':
      'Proyecto Reformix en Sarrià-Sant Gervasi con papel y pladur en dormitorio: acabados reales documentados en Barcelona ciudad.',
    'instalacion-papel-pintado':
      'Empapelado documentado en piso de Sarrià-Sant Gervasi: referencia de ejecución real, no mockup.',
    'reformas-salones':
      'Misma obra en Sant Gervasi: salón con chimenea y papel texturizado documentado — referencia de acabado en estar, no solo en dormitorio.',
  },

  'fp-montaje-cocina-horta': {
    'montaje-muebles-cocinas':
      'Cocina IKEA montada en Horta-Guinardó: anclajes, encastre y piso recogido documentados. Referencia real de montaje en finca de Barcelona.',
    'reformas-cocinas':
      'Misma obra en Horta-Guinardó: instalaciones (agua/luz) y montaje de módulos en una cocina real — no un showroom.',
  },

  'fp-pladur-sant-gervasi': {
    pladur:
      'Obra en Sarrià-Sant Gervasi: pladur alisado, nichos y remates preparados para el acabado (empapelado). Referencia real de preparación de soporte — con fotos del proceso.',
  },

  'bcn-pro-interioristas': {
    'interiorismo-colaboracion':
      'Trabajamos con arquitectos e interioristas independientes en Barcelona: ellos diseñan, nosotros ejecutamos. No competimos con el estudio ni abrimos showroom propio en esta línea.',
    'reformas-integrales-pisos':
      'Si ya hay proyectista en una integral, podemos ejecutar su plano con el mismo protocolo de colaboración — sin reinterpretar el diseño.',
  },
};

function mergeAngles(
  core: Record<string, Record<string, string>>,
  extra: Record<string, Record<string, string>>,
): Record<string, Record<string, string>> {
  const out: Record<string, Record<string, string>> = { ...core };
  for (const [entityId, angles] of Object.entries(extra)) {
    out[entityId] = { ...out[entityId], ...angles };
  }
  return out;
}

export const BCN_ENTITY_ANGLES = mergeAngles(
  BCN_ENTITY_ANGLES_CORE,
  BCN_ENTITY_ANGLES_E2,
);
