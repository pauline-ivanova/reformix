/**
 * Leaf-specific entity blurbs for Badalona geo pages (G5 Wave 2 pack ×4).
 * Keys must be ⊆ entity.relatedServices. Merged in entities-data.ts.
 * Keep L3 facts here; page body should not restate the same numbers/vignettes.
 *
 * Obras menores (assabentat municipal): interiores sin cambio de distribución,
 * estructura ni fachada. Redistribuir o tocar estructura pide otro régimen —
 * lo aclaramos en visita, no lo damos por hecho.
 */

export const BAD_ENTITY_ANGLES: Record<string, Record<string, string>> = {
  'bad-assabentat-obres': {
    'reformas-banos':
      'Reponer sanitarios en el mismo perímetro suele encajar en el trámite de obras menores; mover inodoro o ducha, o tocar tabiques, puede pedir otro régimen. Lo aclaramos con tu croquis antes de picar.',
    'reformas-cocinas':
      'Renovar alicatado o mueble en el mismo sitio no es lo mismo que abrir al salón o mover desagües. Identificamos si toca obras menores o un régimen mayor antes del derribo.',
    'reformas-integrales-pisos':
      'Una redistribución o cambio de instalaciones suele dejar atrás el régimen de obras menores. Fijamos el trámite aplicable en el alcance escrito, no a mitad de obra.',
    'reformas-oficinas':
      'Renovar acabados de despacho no es lo mismo que mover tabiques o instalaciones. Aclaramos obras menores u otro régimen con la planta del local antes de calendarizar.',
  },

  'bad-housing-trama': {
    'reformas-banos':
      'En trama consolidada pesan portal, bajante compartido y vecinos; en vivienda en pendiente hacia Collserola, el acceso de furgoneta cambia el día de sanitarios y escombro. El replanteo parte de esa tipología.',
    'reformas-cocinas':
      'Piso de trama: bajante y portal marcan si se mueve fregadero o placa. En vivienda de ladera la carga de módulos y la descarga se organizan distinto — lo medimos en la visita.',
    'reformas-integrales-pisos':
      'Bloque de trama y casa en pendiente no comparten calendario: tipología y acceso marcan subida de material, ruido y retirada. La planta visitada fija el plan.',
    'reformas-oficinas':
      'Despachos en bajos o plantas de trama densa condicionan franjas de ruido y carga en calle frente a un local con acceso rodado. El brief parte del espacio medido.',
  },

  'bad-deixalleria-pomar': {
    'reformas-banos':
      'Alicatado roto y escombro de baño no van al contenedor de barrio. Si el volumen es admisible, planificamos viaje al punto limpio Pomar; si no, contenedor o gestor desde el alcance.',
    'reformas-cocinas':
      'Cerámica, mueble viejo y embalaje: acordamos qué cabe en Pomar (u otro punto limpio municipal) y qué sale con gestor, para no acumular runa en el rellano.',
    'reformas-integrales-pisos':
      'El volumen de una integral suele superar lo razonable para el punto limpio. Dimensionamos contenedor/gestor y reservamos Pomar para fracciones admisibles de obra menor.',
    'reformas-oficinas':
      'Runa y embalaje de una planta de oficina se planifican con contenedor o gestor; el punto limpio entra solo si la fracción y el volumen encajan — no al cerrar la obra.',
  },

  'bad-ikea-montigala': {
    'reformas-cocinas':
      'Si el mobiliario o la cocina salen de Montigalà (Click & Collect), medimos huecos reales y retrasamos el montaje hasta que obra y encimera estén listos. La compra de la tienda no se mezcla con la obra.',
  },
};
