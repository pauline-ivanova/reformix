import assert from 'node:assert/strict';
import {
  HOME_FEATURED_LIMIT,
  PROJECTS_PAGE_SIZE,
  diversifyProjectsForIndex,
  filterProjectsByType,
  getVisibleFilterGroups,
  orderProjectsForFilter,
  orderProjectsForIndex,
  primaryFilterId,
  projectMatchesFilter,
  selectHomeFeaturedProjects,
} from './filter.ts';

assert.equal(PROJECTS_PAGE_SIZE, 6);
assert.equal(HOME_FEATURED_LIMIT, 3);

const sample = [
  { slug: 'old', serviceSlugs: ['rehabilitacion-casas'], municipioSlug: 'castelldefels' },
  { slug: 'mid', serviceSlugs: ['reformas-banos', 'alicatado'], municipioSlug: 'sabadell' },
  { slug: 'new', serviceSlugs: ['reformas-cocinas', 'montaje-muebles-cocinas'], municipioSlug: 'barcelona' },
];

const ordered = orderProjectsForIndex(sample);
assert.deepEqual(
  ordered.map((p) => p.slug),
  ['new', 'mid', 'old'],
);

assert.equal(filterProjectsByType(sample, 'all').length, 3);
assert.ok(projectMatchesFilter(['reformas-banos'], 'banos'));
assert.ok(!projectMatchesFilter(['albanileria'], 'banos'));
assert.equal(filterProjectsByType(sample, 'banos').length, 1);
assert.equal(filterProjectsByType(sample, 'cocinas')[0]?.slug, 'new');
assert.equal(filterProjectsByType(sample, 'fachadas')[0]?.slug, 'old');

const chips = getVisibleFilterGroups(sample);
assert.equal(chips[0]?.id, 'all');
assert.ok(chips.some((c) => c.id === 'banos'));
assert.ok(chips.some((c) => c.id === 'cocinas'));
assert.ok(chips.some((c) => c.id === 'fachadas'));
assert.ok(!chips.some((c) => c.id === 'integrales'));
assert.ok(!chips.some((c) => c.id === 'interiores'));

assert.equal(primaryFilterId(['reformas-integrales-pisos', 'reformas-banos']), 'integrales');
assert.equal(primaryFilterId(['reformas-banos', 'alicatado']), 'banos');
assert.equal(primaryFilterId(['reformas-cocinas']), 'cocinas');

const mixed = orderProjectsForIndex([
  {
    slug: 'integral-a',
    serviceSlugs: ['reformas-integrales-pisos', 'reformas-banos'],
    municipioSlug: 'vilanova-i-la-geltru',
  },
  { slug: 'bath-old', serviceSlugs: ['reformas-banos'], municipioSlug: 'barcelona' },
  { slug: 'bath-new', serviceSlugs: ['reformas-banos'], municipioSlug: 'sabadell' },
  {
    slug: 'integral-b',
    serviceSlugs: ['reformas-integrales-pisos', 'reformas-banos', 'reformas-cocinas'],
    municipioSlug: 'terrassa',
  },
]);
const banosOrder = orderProjectsForFilter(mixed, 'banos').map((p) => p.slug);
assert.deepEqual(banosOrder.slice(0, 2), ['bath-new', 'bath-old'], 'home baños first, newest first');
assert.ok(banosOrder.indexOf('bath-new') < banosOrder.indexOf('integral-a'));
assert.ok(banosOrder.indexOf('bath-new') < banosOrder.indexOf('integral-b'));

const cocinasOrder = orderProjectsForFilter(mixed, 'cocinas').map((p) => p.slug);
const banosCross = banosOrder.filter((s) => s.startsWith('integral'));
const cocinasCross = cocinasOrder.filter((s) => s.startsWith('integral'));
assert.ok(cocinasCross.length === 1 && cocinasCross[0] === 'integral-b');
assert.notDeepEqual(
  banosCross,
  cocinasCross,
  'cross-listed order can differ by chip when sets differ',
);

const banosCrossOnly = orderProjectsForFilter(
  [
    {
      slug: 'integral-a',
      serviceSlugs: ['reformas-integrales-pisos', 'reformas-banos', 'reformas-cocinas'],
      municipioSlug: 'vilanova-i-la-geltru',
    },
    {
      slug: 'integral-b',
      serviceSlugs: ['reformas-integrales-pisos', 'reformas-banos', 'reformas-cocinas'],
      municipioSlug: 'terrassa',
    },
  ],
  'banos',
).map((p) => p.slug);
const cocinasCrossOnly = orderProjectsForFilter(
  [
    {
      slug: 'integral-a',
      serviceSlugs: ['reformas-integrales-pisos', 'reformas-banos', 'reformas-cocinas'],
      municipioSlug: 'vilanova-i-la-geltru',
    },
    {
      slug: 'integral-b',
      serviceSlugs: ['reformas-integrales-pisos', 'reformas-banos', 'reformas-cocinas'],
      municipioSlug: 'terrassa',
    },
  ],
  'cocinas',
).map((p) => p.slug);
assert.notDeepEqual(
  banosCrossOnly,
  cocinasCrossOnly,
  'same cross-listed set reshuffles per filter chip',
);

/** Newest-first clump of Montmar exteriors — diversify should break the mono strip. */
const clumpedNewestFirst = orderProjectsForIndex([
  { slug: 'older-bath', serviceSlugs: ['reformas-banos'], municipioSlug: 'barcelona' },
  { slug: 'older-cocina', serviceSlugs: ['reformas-cocinas'], municipioSlug: 'barcelona' },
  { slug: 'papel', serviceSlugs: ['instalacion-papel-pintado'], municipioSlug: 'barcelona' },
  { slug: 'montmar-a', serviceSlugs: ['albanileria'], municipioSlug: 'castelldefels' },
  { slug: 'montmar-b', serviceSlugs: ['albanileria', 'alicatado'], municipioSlug: 'castelldefels' },
  { slug: 'montmar-c', serviceSlugs: ['rehabilitacion-casas'], municipioSlug: 'castelldefels' },
  {
    slug: 'newest-integral',
    serviceSlugs: ['reformas-integrales-pisos'],
    municipioSlug: 'vilanova-i-la-geltru',
  },
]);

assert.deepEqual(
  clumpedNewestFirst.slice(0, 4).map((p) => p.slug),
  ['newest-integral', 'montmar-c', 'montmar-b', 'montmar-a'],
  'sanity: newest-first clumps Montmar',
);

const diversified = diversifyProjectsForIndex(clumpedNewestFirst);
const firstSix = diversified.slice(0, PROJECTS_PAGE_SIZE);
const firstSixTypes = firstSix.map((p) => primaryFilterId(p.serviceSlugs));
const firstSixCities = firstSix.map((p) => p.municipioSlug);

assert.equal(new Set(firstSixTypes).size >= 4, true, `type spread in first 6: ${firstSixTypes.join(',')}`);
assert.equal(
  new Set(firstSixCities).size >= 3,
  true,
  `city spread in first 6: ${firstSixCities.join(',')}`,
);

let maxCityStreak = 1;
let cityStreak = 1;
for (let i = 1; i < firstSix.length; i += 1) {
  if (firstSix[i]!.municipioSlug === firstSix[i - 1]!.municipioSlug) {
    cityStreak += 1;
    maxCityStreak = Math.max(maxCityStreak, cityStreak);
  } else {
    cityStreak = 1;
  }
}
// Algorithm soft-penalizes streaks; last slots may still pair same city with distinct types.
assert.ok(maxCityStreak <= 2, `no Montmar-style city clump in first page, streak=${maxCityStreak}`);

const todosOrder = orderProjectsForFilter(clumpedNewestFirst, 'all').map((p) => p.slug);
assert.deepEqual(todosOrder, diversified.map((p) => p.slug));

const homePool = [
  { slug: 'bcn-bath', serviceSlugs: ['reformas-banos'], municipioSlug: 'barcelona' },
  { slug: 'bcn-cocina', serviceSlugs: ['reformas-cocinas'], municipioSlug: 'barcelona' },
  { slug: 'bcn-papel', serviceSlugs: ['instalacion-papel-pintado'], municipioSlug: 'barcelona' },
  { slug: 'sab-bath', serviceSlugs: ['reformas-banos'], municipioSlug: 'sabadell' },
  { slug: 'cdf-fachada', serviceSlugs: ['rehabilitacion-casas'], municipioSlug: 'castelldefels' },
  { slug: 'cdf-alba', serviceSlugs: ['albanileria'], municipioSlug: 'castelldefels' },
  {
    slug: 'vng-integral',
    serviceSlugs: ['reformas-integrales-pisos'],
    municipioSlug: 'vilanova-i-la-geltru',
  },
];

const homeFeatured = selectHomeFeaturedProjects(homePool);
assert.equal(homeFeatured.length, HOME_FEATURED_LIMIT);
assert.ok(
  homeFeatured.every((p) => p.municipioSlug === 'barcelona' || p.municipioSlug === 'sabadell'),
  `home teaser stays in BCN/SAB when enough priority proof exists: ${homeFeatured
    .map((p) => p.municipioSlug)
    .join(',')}`,
);
assert.equal(
  new Set(homeFeatured.map((p) => primaryFilterId(p.serviceSlugs))).size,
  HOME_FEATURED_LIMIT,
  'home teaser uses distinct work types',
);
assert.ok(
  homeFeatured.some((p) => p.municipioSlug === 'barcelona'),
  'home teaser includes Barcelona',
);
assert.ok(
  homeFeatured.some((p) => p.municipioSlug === 'sabadell'),
  'home teaser includes Sabadell when available with a free type slot',
);

const sparseHome = selectHomeFeaturedProjects([
  { slug: 'only-sab', serviceSlugs: ['reformas-banos'], municipioSlug: 'sabadell' },
  { slug: 'cdf-a', serviceSlugs: ['rehabilitacion-casas'], municipioSlug: 'castelldefels' },
  { slug: 'cdf-b', serviceSlugs: ['albanileria'], municipioSlug: 'castelldefels' },
  { slug: 'vng', serviceSlugs: ['reformas-integrales-pisos'], municipioSlug: 'vilanova-i-la-geltru' },
]);
assert.equal(sparseHome.length, 3);
assert.equal(sparseHome[0]?.municipioSlug, 'sabadell');
assert.equal(
  new Set(sparseHome.map((p) => primaryFilterId(p.serviceSlugs))).size,
  3,
  'fallback still diversifies work types',
);

assert.deepEqual(selectHomeFeaturedProjects([]), []);
assert.equal(selectHomeFeaturedProjects(homePool, 0).length, 0);

console.log('proyectos filter tests: ok');
console.log('first-6 diversified:', firstSix.map((p) => `${p.slug}/${p.municipioSlug}`).join(' · '));
console.log(
  'home featured:',
  homeFeatured.map((p) => `${p.slug}/${p.municipioSlug}`).join(' · '),
);
