/**
 * Leaf-specific entity blurbs for Cerdanyola geo pages (G5 Wave 3 pack ×4).
 * Keys must be ⊆ entity.relatedServices. Merged in entities-data.ts.
 * Keep L3 facts here; page body should not restate the same numbers/vignettes.
 *
 * Comunicación simplificada municipal: obras interiores menores sin cambio de
 * distribución, estructura ni fachada. Redistribuir o tocar estructura pide
 * otro régimen — lo aclaramos en visita, no lo damos por hecho.
 */

export const CER_ENTITY_ANGLES: Record<string, Record<string, string>> = {
  'cer-comunicacio-simplificada': {
    'reformas-banos':
      'La comunicación simplificada encaja en reponer sanitarios en el mismo perímetro; mover inodoro/ducha o tabiques puede salir de ese régimen. Lo aclaramos con tu croquis — no a mitad de obra.',
    'reformas-cocinas':
      'Renovar alicatado o mueble en el mismo sitio ≠ abrir al salón o mover desagües. Identificamos si toca comunicación simplificada u otro trámite antes del derribo.',
    'reformas-integrales-pisos':
      'Redistribuir o cambiar instalaciones suele dejar atrás la comunicación simplificada. El trámite aplicable queda en el alcance escrito, no improvisado en obra.',
    'reformas-oficinas':
      'Acabados de despacho en el mismo perímetro ≠ mover tabiques o instalaciones. Aclaramos comunicación simplificada u otro régimen con la planta del local antes de calendarizar.',
  },

  'cer-housing-mixto': {
    'reformas-banos':
      'En piso del núcleo pesan portal, bajante y vecinos; en casa o adosado, la descarga por parcela cambia el día de sanitarios y escombro. El replanteo parte de esa tipología.',
    'reformas-cocinas':
      'Piso de núcleo: bajante y portal marcan si se mueve fregadero o placa. En casa del Vallès la carga de módulos se organiza distinto — lo medimos en la visita.',
    'reformas-integrales-pisos':
      'Bloque del núcleo y casa/adosado no comparten calendario: tipología y acceso marcan subida de material, ruido y retirada. La planta visitada fija el plan.',
    'reformas-oficinas':
      'Despachos en trama del núcleo condicionan franjas de ruido y carga frente a un local con acceso rodado. El brief parte del espacio medido.',
  },

  'cer-deixalleria-municipal': {
    'reformas-banos':
      'Alicatado y escombro de baño no van al contenedor de barrio. Si el volumen cabe, planificamos viaje al punto limpio municipal (carretera a Sant Cugat); si no, contenedor o gestor desde el alcance.',
    'reformas-cocinas':
      'Cerámica, mueble viejo y embalaje: acordamos qué cabe en el punto limpio de la carretera a Sant Cugat y qué sale con gestor — sin acumular runa en el rellano.',
    'reformas-integrales-pisos':
      'El volumen de una integral suele superar lo razonable para el punto limpio. Dimensionamos contenedor/gestor y reservamos la municipal para fracciones admisibles de obra menor.',
    'reformas-oficinas':
      'Runa y embalaje de una planta de oficina se planifican con contenedor o gestor; el punto limpio entra solo si la fracción y el volumen encajan — no al cerrar la obra.',
  },
};
