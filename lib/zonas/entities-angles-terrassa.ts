/**
 * Leaf-specific entity blurbs for Terrassa geo pages (G5 Wave 2 pack ×4).
 * Keys must be ⊆ entity.relatedServices. Merged in entities-data.ts.
 * Keep L3 facts here; page body should not restate the same numbers/vignettes.
 *
 * Comunicación previa municipal (CMOB): obras de escasa entidad sin cambio de
 * distribución y sin demoler/montar envans de cartón yeso; sí admite trasdosados /
 * falsos techos / reposición de sanitarios en el mismo perímetro. Contrastamos —
 * no damos el régimen por hecho.
 */

export const TER_ENTITY_ANGLES: Record<string, Record<string, string>> = {
  'ter-comunicacio-obres': {
    'reformas-banos':
      'En Terrassa, reponer sanitarios en el mismo perímetro suele ir por comunicación previa de escasa entidad; mover inodoro/ducha o tocar tabiques puede salir de ese rango. Lo fijamos con tu croquis en el alcance.',
    'reformas-cocinas':
      'Renovar alicatado o mueble sin tocar distribución no se tramita como abrir al estar o mover desagües. Identificamos comunicación previa u otro régimen antes del derribo.',
    'reformas-integrales-pisos':
      'Redistribuir o montar/demoler envans de pladur suele dejar atrás la comunicación previa de escasa entidad. El trámite aplicable queda escrito en el alcance, no a mitad de obra.',
    pladur:
      'Forrar o bajar techo sin cambiar la planta puede seguir en comunicación previa; cerrar estancias con envans de cartón yeso suele pedir otro régimen. Queda aclarado antes de atornillar la primera placa.',
  },

  'ter-housing-valles': {
    'reformas-banos':
      'En bloque consolidado pesan portal, bajante y vecinos; en casa o adosado del Vallès, el acceso de parcela cambia el día de sanitarios y escombro.',
    'reformas-cocinas':
      'Piso de trama: bajante y portal condicionan mover fregadero o placa. En unifamiliar la descarga de módulos se organiza desde la parcela — tipologías distintas.',
    'reformas-integrales-pisos':
      'Bloque plurifamiliar y casa/adosado no comparten calendario: tipología y acceso marcan subida de material, ruido y retirada.',
    pladur:
      'En piso de bloque el polvo fino y el rellano condicionan el montaje; en casa del Vallès suele haber más holgura de descarga. El sistema se cierra tras ver el soporte.',
  },

  'ter-deixalleria-can-barba': {
    'reformas-banos':
      'Alicatado y escombro de baño no van al contenedor de barrio. Si el volumen cabe, viaje a Can Barba (escombro de obra menor); si no, contenedor o gestor desde el alcance.',
    'reformas-cocinas':
      'Cerámica, mueble viejo y embalaje: qué cabe en Can Barba y qué sale con gestor se acuerda antes de demoler, sin acumular runa en el rellano.',
    'reformas-integrales-pisos':
      'El volumen de una integral suele superar lo razonable para el punto limpio. Dimensionamos contenedor/gestor y reservamos Can Barba para fracciones de obra menor.',
    pladur:
      'Recortes de placa: qué admite el punto limpio municipal y qué sale con saco o gestor se planifica en el alcance — no se deja en el portal al cerrar.',
  },
};
