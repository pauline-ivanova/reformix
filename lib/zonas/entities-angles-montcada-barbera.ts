/**
 * Leaf-specific entity blurbs for Montcada i Reixac + Barberà del Vallès geo pages.
 * Keys must be ⊆ entity.relatedServices. Merged in entities-data.ts (D6 pack).
 * Keep L3 facts here; page body should not restate the same numbers/vignettes.
 */

export const WAVE1_ENTITY_ANGLES: Record<string, Record<string, string>> = {
  'mir-comunicacio-obres-usos': {
    'reformas-banos':
      'Montcada clasifica actuaciones 0–14 (sin documentación técnica) y 15–40 (más alcance) con autoliquidación previa. Si mueves inodoro o ducha, identificamos el código antes de abrir rozas.',
    'reformas-cocinas':
      'Abrir al salón o mover desagües suele salir del rango de solo acabados. Contrastamos el código aplicable con tu croquis y la autoliquidación, no a mitad de derribo.',
    'reformas-integrales-pisos':
      'Una redistribución o cambio de instalaciones suele pedir otro código que un acabado superficial. Fijamos código y autoliquidación en el alcance escrito.',
    'locales-comerciales-retail':
      'Adecuar un bajo o cambiar usos no se tramita como un interior de vivienda. Contrastamos la ficha de comunicación previa de Montcada antes de demoler.',
  },

  'mir-housing-mixto': {
    'reformas-banos':
      'En el núcleo el portal y el bajante compartido marcan rozas y bajada de escombro; en bordes con mejor acceso el ritmo de sanitarios es otro. El replanteo parte de esa tipología.',
    'reformas-cocinas':
      'Piso consolidado: bajante y portal estrecho condicionan mover fregadero o placa. En vivienda de borde la carga de módulos se organiza distinto — lo vemos in situ.',
    'reformas-integrales-pisos':
      'Núcleos consolidados y bordes no comparten logística: tipología y pendiente marcan calendario, subida de material y retirada.',
    'locales-comerciales-retail':
      'Bajos en trama compacta condicionan escaparate y carga en calle frente a locales con acceso rodado. El brief parte del bajo medido.',
  },

  'mir-deixalleria-municipal': {
    'reformas-banos':
      'Alicatado roto y escombro de baño no van al contenedor de barrio. Si el volumen es admisible, planificamos viaje al punto limpio de La Ferreria; si no, contenedor o gestor desde el alcance.',
    'reformas-cocinas':
      'Cerámica, mueble viejo y embalaje: acordamos qué va al punto limpio municipal y qué sale con gestor, para no acumular runa en el rellano.',
    'reformas-integrales-pisos':
      'El volumen de una integral suele superar lo razonable para el punto limpio. Dimensionamos contenedor/gestor y reservamos la municipal para fracciones admisibles.',
    'locales-comerciales-retail':
      'Runa y embalaje de un local se planifican con contenedor o gestor; el punto limpio entra solo si la fracción y el volumen encajan — no al cerrar la obra.',
  },

  'bdv-comunicacio-previa-obres': {
    'reformas-banos':
      'Mover sanitarios o tocar tabiques puede pedir comunicación previa con documentación técnica. Lo contrastamos con la ficha de Barberà antes de romper alicatado.',
    'locales-comerciales-retail':
      'Muchas adecuaciones de locales van por comunicación previa con papeles técnicos. Preparamos emplazamiento y documentación según la ficha municipal — sin dar la licencia por hecha.',
  },

  'bdv-housing-trama': {
    'reformas-banos':
      'En pisos plurifamiliares el portal, el ascensor y el reglamento de comunidad condicionan el picado. Calendarizamos el derribo a franjas que admita la finca.',
    'locales-comerciales-retail':
      'Locales en trama consolidada comparten fachada o portal con vecinos: ruido y carga se planifican con la calle, no solo con los m² de venta.',
  },

  'bdv-deixalleria-municipal': {
    'reformas-banos':
      'Escombro y voluminosos de baño: el punto limpio de Circumval·lació admite fracciones concretas. Contrastamos qué cabe allí y qué sale con contenedor, sin acumular escombro en el portal.',
    'locales-comerciales-retail':
      'Comercios pueden usar el punto limpio según kg y fracción (con tarifa pública si aplica). En el alcance fijamos contenedor/gestor o punto limpio antes de demoler.',
  },
};
