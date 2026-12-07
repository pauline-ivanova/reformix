/**
 * Index filters for /proyectos — chip groups mapped from serviceSlugs.
 * New projects appear automatically when their serviceSlugs hit a group.
 */

export const PROJECTS_PAGE_SIZE = 6;

/** Homepage ProjectsTeaser — keep the first viewport light; full catalog lives on /proyectos. */
export const HOME_FEATURED_LIMIT = 3;

/** Core service area for homepage proof (brand + Vallès HQ). */
export const HOME_PRIORITY_MUNICIPIOS = ['barcelona', 'sabadell'] as const;

export type ProjectFilterId =
  | 'all'
  | 'cocinas'
  | 'banos'
  | 'fachadas'
  | 'interiores'
  | 'integrales';

export type ProjectFilterGroup = {
  id: ProjectFilterId;
  label: string;
  /** null = Todos (no service match required). */
  serviceSlugs: readonly string[] | null;
};

export const PROJECT_FILTER_GROUPS: readonly ProjectFilterGroup[] = [
  { id: 'all', label: 'Todos', serviceSlugs: null },
  {
    id: 'cocinas',
    label: 'Cocinas',
    serviceSlugs: ['reformas-cocinas', 'montaje-muebles-cocinas'],
  },
  { id: 'banos', label: 'Baños', serviceSlugs: ['reformas-banos'] },
  {
    id: 'fachadas',
    label: 'Fachadas y exterior',
    serviceSlugs: ['rehabilitacion-casas', 'albanileria'],
  },
  {
    id: 'interiores',
    label: 'Interiores',
    serviceSlugs: [
      'pintura-interior',
      'instalacion-papel-pintado',
      'pladur',
      'reformas-habitaciones',
      'reformas-salones',
      'reformas-recibidores',
    ],
  },
  {
    id: 'integrales',
    label: 'Integrales',
    serviceSlugs: ['reformas-integrales-pisos'],
  },
] as const;

export function getFilterGroup(id: ProjectFilterId): ProjectFilterGroup {
  return PROJECT_FILTER_GROUPS.find((g) => g.id === id) ?? PROJECT_FILTER_GROUPS[0];
}

export function projectMatchesFilter(
  serviceSlugs: readonly string[],
  filterId: ProjectFilterId,
): boolean {
  const group = getFilterGroup(filterId);
  if (!group.serviceSlugs) return true;
  return group.serviceSlugs.some((slug) => serviceSlugs.includes(slug));
}

export function filterProjectsByType<T extends { serviceSlugs: readonly string[] }>(
  projects: readonly T[],
  filterId: ProjectFilterId,
): T[] {
  return projects.filter((p) => projectMatchesFilter(p.serviceSlugs, filterId));
}

/** Visible chips: Todos always; others only when count > 0. */
export function getVisibleFilterGroups<T extends { serviceSlugs: readonly string[] }>(
  projects: readonly T[],
): ProjectFilterGroup[] {
  return PROJECT_FILTER_GROUPS.filter((group) => {
    if (!group.serviceSlugs) return true;
    return projects.some((p) => projectMatchesFilter(p.serviceSlugs, group.id));
  });
}

/** Registry is oldest→newest; index shows newest first. */
export function orderProjectsForIndex<T>(projects: readonly T[]): T[] {
  return [...projects].reverse();
}

/**
 * Prefer the most specific commercial group so integrales don't "own"
 * Baños/Cocinas slots as their home chip.
 */
const PRIMARY_FILTER_PRIORITY: readonly ProjectFilterId[] = [
  'integrales',
  'cocinas',
  'banos',
  'fachadas',
  'interiores',
];

export function primaryFilterId(
  serviceSlugs: readonly string[],
): ProjectFilterId | null {
  for (const id of PRIMARY_FILTER_PRIORITY) {
    if (projectMatchesFilter(serviceSlugs, id)) return id;
  }
  return null;
}

/** FNV-1a — stable across sessions; used to reshuffle multi-match cards per chip. */
function stableHash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

type DiversifyProject = {
  slug: string;
  serviceSlugs: readonly string[];
  municipioSlug: string;
};

/**
 * Greedy reorder so consecutive cards (and the first page / H3 outline)
 * alternate work type and municipio instead of stacking same-zone exteriors.
 * Recency remains a soft bias (input should be newest-first).
 */
export function diversifyProjectsForIndex<T extends DiversifyProject>(
  projectsNewestFirst: readonly T[],
): T[] {
  if (projectsNewestFirst.length <= 1) return [...projectsNewestFirst];

  const remaining = [...projectsNewestFirst];
  const picked: T[] = [];

  while (remaining.length > 0) {
    let bestIdx = 0;
    let bestScore = Number.NEGATIVE_INFINITY;

    for (let i = 0; i < remaining.length; i += 1) {
      const score = diversityScore(remaining[i], picked, i);
      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }

    picked.push(remaining.splice(bestIdx, 1)[0]!);
  }

  return picked;
}

function diversityScore(
  candidate: DiversifyProject,
  picked: readonly DiversifyProject[],
  newestRank: number,
): number {
  // Soft preference for newer items (lower index in newest-first input).
  let score = -newestRank * 0.5;

  if (picked.length === 0) return score + 100;

  const type = primaryFilterId(candidate.serviceSlugs);
  const city = candidate.municipioSlug;
  const window = picked.slice(-Math.max(PROJECTS_PAGE_SIZE - 1, 2));

  const typeUsed = picked.some((p) => primaryFilterId(p.serviceSlugs) === type);
  const cityUsed = picked.some((p) => p.municipioSlug === city);
  const typeInWindow = window.some((p) => primaryFilterId(p.serviceSlugs) === type);
  const cityInWindow = window.some((p) => p.municipioSlug === city);

  if (!typeUsed) score += 12;
  else if (!typeInWindow) score += 4;
  else score -= 3;

  if (!cityUsed) score += 16;
  else if (!cityInWindow) score += 4;
  else score -= 6;

  let cityStreak = 0;
  for (let i = picked.length - 1; i >= 0; i -= 1) {
    if (picked[i]!.municipioSlug !== city) break;
    cityStreak += 1;
  }
  if (cityStreak > 0) score -= 14 * cityStreak;

  let typeStreak = 0;
  for (let i = picked.length - 1; i >= 0; i -= 1) {
    if (primaryFilterId(picked[i]!.serviceSlugs) !== type) break;
    typeStreak += 1;
  }
  if (typeStreak > 0) score -= 8 * typeStreak;

  return score;
}

function isHomePriorityMunicipio(municipioSlug: string): boolean {
  return (HOME_PRIORITY_MUNICIPIOS as readonly string[]).includes(municipioSlug);
}

/**
 * Homepage teaser pick: prefer Barcelona / Sabadell, force distinct work types,
 * then fall back to other municipios only to fill empty slots.
 * Input may be registry order; recency is applied inside.
 */
export function selectHomeFeaturedProjects<T extends DiversifyProject>(
  projects: readonly T[],
  limit: number = HOME_FEATURED_LIMIT,
): T[] {
  if (limit <= 0 || projects.length === 0) return [];
  if (projects.length <= limit) {
    return diversifyProjectsForIndex(orderProjectsForIndex(projects));
  }

  const newestFirst = orderProjectsForIndex(projects);
  const remaining = [...newestFirst];
  const picked: T[] = [];

  while (picked.length < limit && remaining.length > 0) {
    let bestIdx = 0;
    let bestScore = Number.NEGATIVE_INFINITY;

    for (let i = 0; i < remaining.length; i += 1) {
      const score = homeFeaturedScore(remaining[i]!, picked, i);
      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }

    picked.push(remaining.splice(bestIdx, 1)[0]!);
  }

  return picked;
}

function homeFeaturedScore(
  candidate: DiversifyProject,
  picked: readonly DiversifyProject[],
  newestRank: number,
): number {
  const type = primaryFilterId(candidate.serviceSlugs);
  const priorityCity = isHomePriorityMunicipio(candidate.municipioSlug);
  // Soft recency bias among otherwise equal candidates.
  let score = -newestRank * 0.25;

  if (priorityCity) score += 40;
  else score -= 20;

  if (picked.length === 0) return score + 10;

  const typeUsed = picked.some((p) => primaryFilterId(p.serviceSlugs) === type);
  if (!typeUsed) score += 50;
  else score -= 80;

  const cityUsed = picked.some((p) => p.municipioSlug === candidate.municipioSlug);
  if (priorityCity && !cityUsed) score += 12;
  else if (cityUsed) score -= 8;

  const priorityCitiesUsed = new Set(
    picked.filter((p) => isHomePriorityMunicipio(p.municipioSlug)).map((p) => p.municipioSlug),
  );
  if (
    priorityCity &&
    !priorityCitiesUsed.has(candidate.municipioSlug) &&
    priorityCitiesUsed.size < HOME_PRIORITY_MUNICIPIOS.length
  ) {
    score += 18;
  }

  return score;
}

/**
 * Filter + order for the index grid.
 * - Todos: diversified mix (type + municipio) so first-page H3s aren't a mono strip
 * - Typed chip: "home" projects first (newest), then cross-listed ones
 *   in a filter-seeded order so the same plaque doesn't stick to the same slot
 */
export function orderProjectsForFilter<
  T extends { slug: string; serviceSlugs: readonly string[]; municipioSlug: string },
>(projectsNewestFirst: readonly T[], filterId: ProjectFilterId): T[] {
  const matched = filterProjectsByType(projectsNewestFirst, filterId);
  if (filterId === 'all') return diversifyProjectsForIndex(matched);

  return matched
    .map((project, index) => ({ project, index }))
    .sort((a, b) => {
      const aHome = primaryFilterId(a.project.serviceSlugs) === filterId ? 0 : 1;
      const bHome = primaryFilterId(b.project.serviceSlugs) === filterId ? 0 : 1;
      if (aHome !== bHome) return aHome - bHome;
      if (aHome === 0) return a.index - b.index;
      const ha = stableHash(`${filterId}:${a.project.slug}`);
      const hb = stableHash(`${filterId}:${b.project.slug}`);
      if (ha !== hb) return ha - hb;
      return a.project.slug.localeCompare(b.project.slug);
    })
    .map(({ project }) => project);
}
