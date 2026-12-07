/**
 * Leaf-specific entity blurbs for Sant Cugat del Vallès geo pages (G5 Wave 3 pack ×2).
 * Keys must be ⊆ entity.relatedServices. Merged in entities-data.ts.
 * Keep L3 facts here; page body should not restate the same numbers/vignettes.
 *
 * Asesor municipal de trámites: el Ayuntamiento orienta comunicación previa vs
 * licencia según emplazamiento y tipo de obra — lo aclaramos en visita, no damos
 * el régimen por hecho.
 */

export const SCV_ENTITY_ANGLES: Record<string, Record<string, string>> = {
  'scv-assessor-tramits-obres': {
    'reformas-integrales-pisos':
      'Una redistribución o tocar envolvente suele salir de una comunicación de poca entidad. Revisamos el resultado del asesor municipal de trámites con tu planta antes de derribar.',
    'reformas-banos':
      'Reponer sanitarios en el mismo sitio suele ser de menor entidad; mover inodoro o ducha, o tocar tabiques, puede pedir otro régimen. Lo aclaramos con el asesor de trámites antes de picar.',
  },

  'scv-housing-urbanitzacions': {
    'reformas-integrales-pisos':
      'Piso de núcleo compacto y casa/adosado en urbanización no comparten calendario: portal, vecinos y acceso de parcela marcan subida de material, ruido y retirada. La planta visitada fija el plan.',
    'reformas-banos':
      'En el núcleo pesan portal, bajante compartido y vecinos; en urbanización, el acceso de parcela cambia el día de sanitarios y escombro. El replanteo parte de esa tipología.',
  },

  'scv-deixalleria-can-calopa': {
    'reformas-integrales-pisos':
      'El volumen de una integral suele superar lo razonable para el punto limpio. Dimensionamos contenedor/gestor y reservamos Can Calopa para fracciones admisibles de obra menor.',
    'reformas-banos':
      'Alicatado roto y escombro de baño no van al contenedor de barrio. Si el volumen es admisible, planificamos viaje a Can Calopa; si no, contenedor o gestor desde el alcance.',
  },
};
