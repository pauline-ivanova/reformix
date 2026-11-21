import { getAllProyectos } from '../proyectos/index';
import type { Project } from '../proyectos/types';
import {
  getBarcelonaHubDistricts,
  type HubDistrictsBlock,
} from './barcelona-districts';
import { CITIES, CITY_GROUPS, cityHubPath, getCityBySlug } from './cities';
import {
  getEntitiesForCityService,
  getHubEntitiesForCity,
} from './entities';
import { getGeoPageContent } from './geo-content';
import {
  geoServicePath,
  getLeafServiceBySlug,
  LEAF_SERVICE_GROUP_LABELS,
  LEAF_SERVICES,
  servicePillarPath,
} from './leaf-services';
import {
  getCoveredForCity,
  getLandingsForCity,
  getLandingsForService,
} from './matrix';
import type {
  City,
  GeoPageContent,
  LeafService,
  LeafServiceGroupId,
  LocalEntity,
} from './types';

export type ServiceAreaCityLink = {
  name: string;
  slug: string;
  href: string;
};

export type ServiceAreaGroupView = {
  title: string;
  cities: ServiceAreaCityLink[];
};

/** Groups for ServiceAreas /zonas index — linked to city hubs. */
export function getServiceAreaGroups(): ServiceAreaGroupView[] {
  return CITY_GROUPS.map((group) => ({
    title: group.title,
    cities: CITIES.filter((c) => c.groupId === group.id).map((c) => ({
      name: c.name,
      slug: c.slug,
      href: cityHubPath(c.slug),
    })),
  }));
}

export type HubServiceLink = {
  slug: string;
  label: string;
  groupId: LeafServiceGroupId;
  groupLabel: string;
  status: 'landing' | 'covered';
  href: string;
};

/**
 * Hub catalog UI groups: montaje folds into técnicos and is appended last
 * (Header parity). Keys follow LEAF_SERVICE_GROUP_ORDER minus standalone montaje.
 */
export function groupHubServicesForDisplay(
  services: HubServiceLink[],
): Map<LeafServiceGroupId, HubServiceLink[]> {
  const byGroup = new Map<LeafServiceGroupId, HubServiceLink[]>();
  const montajeItems: HubServiceLink[] = [];
  for (const service of services) {
    if (service.groupId === 'montaje') {
      montajeItems.push(service);
      continue;
    }
    const list = byGroup.get(service.groupId) ?? [];
    list.push(service);
    byGroup.set(service.groupId, list);
  }
  if (montajeItems.length > 0) {
    const tecnicos = byGroup.get('tecnicos') ?? [];
    byGroup.set('tecnicos', [...tecnicos, ...montajeItems]);
  }
  return byGroup;
}

/** Services shown on a city hub (landing → geo URL; covered → pillar). */
export function getHubServiceLinks(citySlug: string): HubServiceLink[] {
  const landings = new Set(
    getLandingsForCity(citySlug).map((c) => c.serviceSlug),
  );
  const covered = new Set(
    getCoveredForCity(citySlug).map((c) => c.serviceSlug),
  );

  return LEAF_SERVICES.flatMap((service): HubServiceLink[] => {
    if (landings.has(service.slug)) {
      return [
        {
          slug: service.slug,
          label: service.label,
          groupId: service.groupId,
          groupLabel: LEAF_SERVICE_GROUP_LABELS[service.groupId],
          status: 'landing',
          href: geoServicePath(citySlug, service.slug),
        },
      ];
    }
    if (covered.has(service.slug)) {
      return [
        {
          slug: service.slug,
          label: service.label,
          groupId: service.groupId,
          groupLabel: LEAF_SERVICE_GROUP_LABELS[service.groupId],
          status: 'covered',
          href: servicePillarPath(service.slug),
        },
      ];
    }
    return [];
  });
}

export type WhereWeWorkLink = {
  citySlug: string;
  cityName: string;
  href: string;
};

/** Pillar block «Dónde trabajamos» — only `landing` cells. */
export function getWhereWeWorkLinks(serviceSlug: string): WhereWeWorkLink[] {
  return getLandingsForService(serviceSlug).flatMap((cell) => {
    const city = getCityBySlug(cell.citySlug);
    if (!city) return [];
    return [
      {
        citySlug: city.slug,
        cityName: city.name,
        href: geoServicePath(city.slug, serviceSlug),
      },
    ];
  });
}

/** Min proyectos to render a Proyectos teaser on hub / geo (1 case = hide). */
export const MIN_PROYECTOS_SECTION = 2;

export function getProyectosForCity(citySlug: string): Project[] {
  return getAllProyectos().filter((p) => p.municipioSlug === citySlug);
}

export function getProyectosForCityService(
  citySlug: string,
  serviceSlug: string,
): Project[] {
  return getProyectosForCity(citySlug).filter((p) =>
    p.serviceSlugs.includes(serviceSlug),
  );
}

/** Page teaser: show section only with ≥ MIN_PROYECTOS_SECTION matches. */
export function proyectosForPageSection(projects: Project[]): Project[] {
  return projects.length >= MIN_PROYECTOS_SECTION ? projects : [];
}

export type HubPageModel = {
  city: City;
  services: HubServiceLink[];
  proyectos: Project[];
  entities: LocalEntity[];
  /** Barcelona: 10 districtes + barrios; other cities omit. */
  districts?: HubDistrictsBlock;
};

export function getHubPageModel(citySlug: string): HubPageModel | null {
  const city = getCityBySlug(citySlug);
  if (!city) return null;
  return {
    city,
    services: getHubServiceLinks(citySlug),
    proyectos: proyectosForPageSection(getProyectosForCity(citySlug)),
    entities: getHubEntitiesForCity(citySlug, 4),
    districts:
      citySlug === 'barcelona' ? getBarcelonaHubDistricts() : undefined,
  };
}

export type GeoServicePageModel = {
  city: City;
  service: LeafService;
  hubHref: string;
  pillarHref: string;
  /**
   * Exact city × service proyectos only (no weak city-wide fallback).
   * Empty unless ≥ MIN_PROYECTOS_SECTION.
   */
  proyectos: Project[];
  entities: LocalEntity[];
  content?: GeoPageContent;
};

export function getGeoServicePageModel(
  citySlug: string,
  serviceSlug: string,
): GeoServicePageModel | null {
  const city = getCityBySlug(citySlug);
  const service = getLeafServiceBySlug(serviceSlug);
  if (!city || !service) return null;
  return {
    city,
    service,
    hubHref: cityHubPath(citySlug),
    pillarHref: servicePillarPath(serviceSlug),
    proyectos: proyectosForPageSection(
      getProyectosForCityService(citySlug, serviceSlug),
    ),
    entities: getEntitiesForCityService(citySlug, serviceSlug, 4),
    content: getGeoPageContent(citySlug, serviceSlug),
  };
}
