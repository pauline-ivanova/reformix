/**
 * Local landings registry — source of truth for /zonas/**, ServiceAreas, matrix.
 */

export type {
  City,
  CityGroup,
  CityGroupId,
  GeoPageContent,
  GeoServiceStatus,
  LeafService,
  LeafServiceGroupId,
  LocalEntity,
  LocalEntitySurface,
  LocalEntityType,
} from './types';

export {
  CITIES,
  CITY_GROUPS,
  GEO_LANDING_CITY_SLUGS,
  GEO_SELECTIVE_LANDINGS,
  cityHubPath,
  getCitiesByGroup,
  getCityByName,
  getCityBySlug,
  getCitySlugs,
  getMunicipioSuggestionNames,
} from './cities';

export { cityGeoMeta } from './city-geo-meta';
export type { CityGeoInput, CityGeoMetaTags } from './city-geo-meta';

export {
  CATEGORY_HUB_SLUGS,
  LEAF_SERVICES,
  LEAF_SERVICE_GROUP_LABELS,
  LEAF_SERVICE_GROUP_ORDER,
  geoServicePath,
  getLeafServiceBySlug,
  getLeafServiceSlugs,
  hubCatalogGroupId,
  isLeafServiceSlug,
  servicePillarPath,
} from './leaf-services';

export {
  BARCELONA_DISTRICT_HUBS,
  districtNoteOverlapRatio,
  getBarcelonaHubDistricts,
  withBarcelonaDistrictNotes,
} from './barcelona-districts';
export type { HubDistrictsBlock } from './barcelona-districts';

export {
  HUB_CONTACT_HREF,
  hubAboutText,
  hubCtaDescription,
  hubFaqItems,
  hubFaqTitle,
  hubHeroSubtitle,
  hubLocalCuesSubtitle,
  hubMetaDescription,
  hubMetaKeywords,
  hubMetaTitle,
  hubServicesSubtitle,
  hubServicesTitle,
} from './hub-ui-copy';
export type { HubCopyCity } from './hub-ui-copy';

export {
  hubServiceTeaser,
  hubServiceTeaserLeafCoverage,
  hubTeaserCitySpamIssues,
} from './hub-service-teasers';

export {
  GEO_MATRIX,
  getAllLandingCells,
  getCoveredForCity,
  getGeoStatus,
  getLandingsForCity,
  getLandingsForService,
  getMatrixCell,
} from './matrix';
export type { MatrixCell } from './matrix';

export {
  LOCAL_ENTITIES,
  entityAppearsOn,
  entityDisplayName,
  entityRelationshipForService,
  entitySurfaces,
  getEntitiesForCity,
  getEntitiesForCityService,
  getHubEntitiesForCity,
  hasEntityAngleForService,
  isLocalEntityType,
  isPublishableEntity,
} from './entities';

export { GEO_PAGE_CONTENT, getGeoPageContent } from './geo-content';

export {
  getPillarHero,
  resolveServiceShareImage,
} from './pillar-heroes';

export {
  MIN_PROYECTOS_SECTION,
  getGeoServicePageModel,
  getHubPageModel,
  getHubServiceLinks,
  groupHubServicesForDisplay,
  getProyectosForCity,
  getProyectosForCityService,
  getProyectosForService,
  proyectosForPageSection,
  getServiceAreaGroups,
} from './derived';
export type {
  GeoServicePageModel,
  HubPageModel,
  HubServiceLink,
  ServiceAreaCityLink,
  ServiceAreaGroupView,
} from './derived';
