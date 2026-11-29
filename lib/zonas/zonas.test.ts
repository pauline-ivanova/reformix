import assert from 'node:assert/strict';
import { CONTACT_SERVICE_GROUPS } from '../contact-services.ts';
import { getAllProyectos } from '../proyectos/index.ts';
import {
  collectBannedInStrings,
  collectEditorialStampHits,
  commercialH2CitySpamIssues,
  copyBalanceIssues,
  crossCityLeafOverlapIssues,
  crossPageFaqOverlapIssues,
  ctaSinCompromisoDedupeIssues,
  districtNoteCloneIssues,
  documentamosClaimIssues,
  EDITORIAL_RAISE_ALLOWLIST,
  hubOriginFaqIssues,
  metaDescriptionLengthIssues,
  metaTitleLengthIssues,
  missingEntityAngleIssues,
  originCityLeakIssues,
  sabadellBarcelonaLeakIssues,
  workAreaSectionOverlapIssues,
} from './content-qa.ts';
import { GEO_PAGE_CONTENT } from './geo-content.ts';
import {
  geoTrustFeatures,
  geoCommercialSectionSubtitle,
  geoCommercialSectionTitle,
  geoDistrictsIntro,
  geoDistrictsTitle,
  geoLocalCuesSubtitle,
  geoLocalCuesTitle,
  geoProjectsSubtitle,
  geoWorkAreasPillarCta,
  geoWorkAreasSubtitle,
  geoWorkAreasTitle,
  hubTrustFeatures,
  isAwkwardWorkAreasTitle,
} from './geo-ui-copy.ts';
import {
  CATEGORY_HUB_SLUGS,
  CITIES,
  CITY_GROUPS,
  GEO_LANDING_CITY_SLUGS,
  GEO_MATRIX,
  LEAF_SERVICES,
  LEAF_SERVICE_GROUP_ORDER,
  LOCAL_ENTITIES,
  districtNoteOverlapRatio,
  entityAppearsOn,
  cityGeoMeta,
  getAllLandingCells,
  getCityBySlug,
  getEntitiesForCity,
  entityRelationshipForService,
  getEntitiesForCityService,
  hasEntityAngleForService,
  getGeoPageContent,
  getGeoStatus,
  HUB_CONTACT_HREF,
  MIN_PROYECTOS_SECTION,
  getGeoServicePageModel,
  getHubPageModel,
  getHubServiceLinks,
  groupHubServicesForDisplay,
  getLeafServiceBySlug,
  getPillarHero,
  resolveServiceShareImage,
  getMunicipioSuggestionNames,
  getProyectosForCity,
  getProyectosForCityService,
  getProyectosForService,
  getServiceAreaGroups,
  proyectosForPageSection,
  hubAboutText,
  hubCatalogGroupId,
  hubCtaDescription,
  hubFaqItems,
  hubHeroSubtitle,
  hubMetaDescription,
  hubMetaTitle,
  hubServiceTeaser,
  hubServiceTeaserLeafCoverage,
  hubTeaserCitySpamIssues,
  hubServicesSubtitle,
  hubServicesTitle,
  isLeafServiceSlug,
  isPublishableEntity,
} from './index.ts';

assert.equal(CITIES.length, 32, '32 service-area cities');
assert.equal(new Set(CITIES.map((c) => c.slug)).size, 32, 'unique city slugs');
assert.equal(new Set(CITIES.map((c) => c.name)).size, 32, 'unique city names');

for (const group of CITY_GROUPS) {
  assert.ok(
    CITIES.some((c) => c.groupId === group.id),
    `group ${group.id} has cities`,
  );
}

for (const slug of GEO_LANDING_CITY_SLUGS) {
  assert.ok(getCityBySlug(slug), `landing city ${slug} exists`);
}

assert.equal(LEAF_SERVICES.length, 28, '28 leaf services');
assert.equal(
  new Set(LEAF_SERVICES.map((s) => s.slug)).size,
  LEAF_SERVICES.length,
  'unique leaf slugs',
);

for (const leaf of LEAF_SERVICES) {
  const hero = getPillarHero(leaf.slug);
  assert.ok(hero?.src, `pillar hero for ${leaf.slug}`);
  assert.equal(
    resolveServiceShareImage(`/${leaf.slug}`),
    hero!.src,
    `pillar OG path for ${leaf.slug}`,
  );
  assert.equal(
    resolveServiceShareImage(`/zonas/barcelona/${leaf.slug}`),
    hero!.src,
    `geo OG path for ${leaf.slug}`,
  );
}
assert.equal(resolveServiceShareImage('/zonas/barcelona'), undefined);
assert.equal(resolveServiceShareImage('/contacto'), undefined);

const contactLeafValues = CONTACT_SERVICE_GROUPS.flatMap((g) =>
  g.options.map((o) => o.value),
).filter(
  (v) =>
    v !== 'otro' &&
    !(CATEGORY_HUB_SLUGS as readonly string[]).includes(v),
);

for (const slug of contactLeafValues) {
  assert.ok(
    isLeafServiceSlug(slug),
    `contact leaf ${slug} is in LEAF_SERVICES`,
  );
}

for (const service of LEAF_SERVICES) {
  assert.ok(
    contactLeafValues.includes(service.slug),
    `leaf ${service.slug} exists in CONTACT_SERVICE_GROUPS`,
  );
}

assert.equal(
  GEO_MATRIX.length,
  CITIES.length * LEAF_SERVICES.length,
  'full matrix size',
);

for (const cell of getAllLandingCells()) {
  assert.ok(getCityBySlug(cell.citySlug), `landing city ${cell.citySlug}`);
  assert.ok(
    getLeafServiceBySlug(cell.serviceSlug),
    `landing service ${cell.serviceSlug}`,
  );
  assert.equal(getGeoStatus(cell.citySlug, cell.serviceSlug), 'landing');
}

for (const citySlug of GEO_LANDING_CITY_SLUGS) {
  for (const service of LEAF_SERVICES) {
    assert.equal(
      getGeoStatus(citySlug, service.slug),
      'landing',
      `${citySlug} × ${service.slug}`,
    );
  }
}

assert.equal(
  getGeoStatus('terrassa', 'montaje-muebles-cocinas'),
  'covered',
  'non-priority city is covered',
);

const suggestions = getMunicipioSuggestionNames();
assert.equal(suggestions.length, 32);
assert.deepEqual(
  suggestions,
  [...suggestions].sort((a, b) => a.localeCompare(b, 'es')),
);

const groups = getServiceAreaGroups();
assert.equal(groups.length, 2);
assert.ok(groups.every((g) => g.cities.every((c) => c.href.startsWith('/zonas/'))));

const bcnHubServices = getHubServiceLinks('barcelona');
assert.ok(bcnHubServices.every((s) => s.status === 'landing'));
assert.ok(bcnHubServices.every((s) => s.href.startsWith('/zonas/barcelona/')));

const terrassaHub = getHubServiceLinks('terrassa');
assert.ok(terrassaHub.every((s) => s.status === 'covered'));
assert.ok(terrassaHub.every((s) => s.href.startsWith('/') && !s.href.includes('/zonas/')));

{
  const banos = getProyectosForService('reformas-banos');
  assert.ok(
    banos.length >= MIN_PROYECTOS_SECTION,
    'reformas-banos has ≥2 proyectos for pillar teaser',
  );
  assert.equal(
    proyectosForPageSection(banos).length,
    banos.length,
    'pillar teaser shows when ≥2',
  );
  const montaje = getProyectosForService('montaje-muebles-cocinas');
  assert.ok(montaje.length < MIN_PROYECTOS_SECTION);
  assert.deepEqual(
    proyectosForPageSection(montaje),
    [],
    'pillar teaser hides when <2 proyectos for service',
  );
}

for (const entity of LOCAL_ENTITIES) {
  assert.ok(isPublishableEntity(entity), `entity ${entity.id} publishable`);
  if (entity.citySlug) {
    assert.ok(getCityBySlug(entity.citySlug), `entity city ${entity.citySlug}`);
  }
  for (const slug of entity.relatedServices) {
    assert.ok(isLeafServiceSlug(slug), `entity service ${slug}`);
  }
}

const entityIds = LOCAL_ENTITIES.map((e) => e.id);
assert.equal(new Set(entityIds).size, entityIds.length, 'unique entity ids');

const bcnEntities = LOCAL_ENTITIES.filter((e) => e.citySlug === 'barcelona');
const sabEntities = LOCAL_ENTITIES.filter((e) => e.citySlug === 'sabadell');
assert.ok(bcnEntities.length >= 8, 'Barcelona research baseline');
assert.ok(sabEntities.length >= 8, 'Sabadell E3 research baseline');
assert.ok(
  bcnEntities.some((e) => e.type === 'furniture-retail'),
  'BCN has furniture-retail',
);
assert.ok(
  bcnEntities.some((e) => e.type === 'municipal'),
  'BCN has municipal',
);
assert.ok(
  sabEntities.some((e) => e.id === 'sab-ikea'),
  'Sabadell has IKEA',
);
assert.ok(
  sabEntities.some((e) => e.id === 'sab-punts-blaus'),
  'Sabadell has Punts Blaus',
);
assert.ok(
  sabEntities.some((e) => e.id === 'sab-leroy-merlin'),
  'Sabadell has Leroy Merlin',
);

// D4 light hubs
for (const slug of [
  'badalona',
  'hospitalet-de-llobregat',
  'terrassa',
  'castelldefels',
]) {
  assert.ok(
    LOCAL_ENTITIES.some((e) => e.citySlug === slug),
    `D4 hub profile ${slug}`,
  );
}

// D6: every city in registry has ≥1 publishable entity (light municipal OK)
for (const city of CITIES) {
  assert.ok(
    LOCAL_ENTITIES.some(
      (e) => e.citySlug === city.slug && isPublishableEntity(e),
    ),
    `D6 entity coverage ${city.slug}`,
  );
}
assert.ok(
  LOCAL_ENTITIES.some((e) => e.id === 'cas-comunicacio-previa-obres'),
  'Castelldefels has municipal besides first-party',
);
assert.ok(
  getEntitiesForCity('sant-cugat-del-valles').length >= 1,
  'Sant Cugat hub surfaces ≥1 entity',
);

// D5: hub must not surface pure retail-only entities
const bcnHubEntities = getEntitiesForCity('barcelona');
assert.ok(bcnHubEntities.every((e) => entityAppearsOn(e, 'hub')));
assert.ok(
  !bcnHubEntities.some((e) => e.type === 'furniture-retail'),
  'BCN hub excludes furniture-retail',
);
const bcnMontaje = getEntitiesForCityService(
  'barcelona',
  'montaje-muebles-cocinas',
  4,
);
assert.ok(
  bcnMontaje.some((e) => e.id === 'bcn-ikea-gran-via'),
  'montaje geo includes IKEA',
);
{
  const furniture = bcnMontaje.filter((e) => e.type === 'furniture-retail');
  assert.ok(
    furniture.length >= 2,
    `montaje should show ≥2 furniture-retail, got ${furniture.map((e) => e.id).join(',')}`,
  );
  assert.ok(
    furniture.some((e) => e.id.startsWith('bcn-conforama')),
    'montaje includes Conforama (not only IKEA)',
  );
  for (const e of bcnMontaje) {
    const blurb = entityRelationshipForService(e, 'montaje-muebles-cocinas');
    assert.deepEqual(
      collectBannedInStrings([blurb]),
      [],
      `montaje cue ${e.id} banned`,
    );
  }
}

for (const service of LEAF_SERVICES) {
  const serviceSlug = service.slug;
  const pageContent = getGeoPageContent('barcelona', serviceSlug);
  assert.ok(pageContent, `E2 Barcelona content ${serviceSlug}`);
  assert.ok(pageContent.intro.length >= 2);
  const faqLen = pageContent.faq?.length ?? 0;
  assert.ok(faqLen >= 2, `E2 FAQ ${serviceSlug}`);
  assert.equal(faqLen % 2, 0, `E2 FAQ even columns ${serviceSlug}`);
  assert.ok(
    pageContent.workAreas && pageContent.workAreas.length >= 3,
    `E2 workAreas ${serviceSlug}`,
  );
  const districtCount = pageContent.districts?.items.length ?? 0;
  assert.ok(
    pageContent.districts &&
      (districtCount === 10 || (districtCount >= 3 && districtCount <= 5)),
    `E2 districts full(10) or scenario(3–5) ${serviceSlug}, got ${districtCount}`,
  );
  assert.ok(
    !(pageContent.faq ?? []).some((f) => /en barcelona\s*\?/i.test(f.question)),
    `E2 FAQ city-spam ${serviceSlug}`,
  );
}

// E3 Sabadell — unique copy 28/28; districts optional (omit or scenario 3–5)
for (const service of LEAF_SERVICES) {
  const serviceSlug = service.slug;
  const pageContent = getGeoPageContent('sabadell', serviceSlug);
  assert.ok(pageContent, `E3 Sabadell content ${serviceSlug}`);
  assert.ok(pageContent.intro.length >= 2);
  const faqLen = pageContent.faq?.length ?? 0;
  assert.equal(faqLen, 4, `E3 FAQ×4 ${serviceSlug}`);
  assert.ok(
    pageContent.workAreas && pageContent.workAreas.length >= 3,
    `E3 workAreas ${serviceSlug}`,
  );
  assert.ok(
    pageContent.sections && pageContent.sections.length >= 3,
    `E3 price-factor sections ${serviceSlug}`,
  );
  assert.ok(
    pageContent.sectionsIntro &&
      /coste|precio|presupuesto|influyen|depende/i.test(
        pageContent.sectionsIntro,
      ) &&
      !/no publicamos/i.test(pageContent.sectionsIntro),
    `E3 price intro factors-first ${serviceSlug}`,
  );
  const districtCount = pageContent.districts?.items.length ?? 0;
  if (pageContent.districts) {
    assert.ok(
      districtCount >= 3 && districtCount <= 5,
      `E3 districts scenario(3–5) ${serviceSlug}, got ${districtCount}`,
    );
    assert.ok(
      pageContent.districts.items.every((d) => !d.barrios?.length),
      `E3 districts omit barrios ${serviceSlug}`,
    );
  }
  assert.ok(
    !(pageContent.faq ?? []).some((f) => /en sabadell\s*\?/i.test(f.question)),
    `E3 FAQ city-spam ${serviceSlug}`,
  );
}

const pladurGeo = getGeoPageContent('barcelona', 'pladur');
assert.equal(
  pladurGeo?.districts?.items.length,
  4,
  'pladur uses 4 grounded district scenarios, not 10 vignettes',
);
assert.ok(
  pladurGeo?.sections?.some((s) => /tabique interior/i.test(s.heading)),
  'pladur sections include price-factor cards',
);
assert.ok(
  pladurGeo?.sectionsIntro &&
    !/no publicamos un precio fijo/i.test(pladurGeo.sectionsIntro),
  'pladur price intro leads with factors, not a refusal',
);
assert.ok(
  pladurGeo?.districts?.items.every((d) => !d.barrios?.length),
  'pladur scenario cards omit barrio lists',
);
assert.ok(
  getEntitiesForCityService('barcelona', 'pladur', 4).some(
    (e) => e.id === 'fp-pladur-sant-gervasi',
  ),
  'pladur geo shows pladur-first first-party proof',
);

assert.ok(
  EDITORIAL_RAISE_ALLOWLIST.has('pladur'),
  'pladur is on editorial-raise allowlist',
);
for (const page of GEO_PAGE_CONTENT.filter((p) =>
  EDITORIAL_RAISE_ALLOWLIST.has(p.serviceSlug),
)) {
  const stampParts = [
    page.metaDescription,
    ...page.intro,
    page.workAreasIntro,
    ...(page.workAreas?.flatMap((s) => [s.heading, s.body]) ?? []),
    page.sectionsIntro,
    ...(page.sections?.flatMap((s) => [s.heading, s.body]) ?? []),
    page.districts?.title,
    page.districts?.intro,
    ...(page.districts?.items.flatMap((d) => [d.name, d.note]) ?? []),
    ...(page.faq?.flatMap((f) => [f.question, f.answer]) ?? []),
  ];
  const stamps = collectEditorialStampHits(stampParts);
  assert.deepEqual(
    stamps,
    [],
    `${page.citySlug}/${page.serviceSlug} editorial stamps: ${stamps.join(', ')}`,
  );
  assert.ok(
    page.sectionsIntro && /coste|precio|presupuesto|influyen/i.test(page.sectionsIntro),
    `${page.serviceSlug} sectionsIntro should lead with price factors`,
  );
  assert.ok(
    (page.sections?.length ?? 0) >= 3,
    `${page.serviceSlug} should have ≥3 price-factor section cards`,
  );
  const districtCount = page.districts?.items.length ?? 0;
  if (page.citySlug === 'sabadell') {
    // SAB: omit districts OR scenario 3–5 (never invent full×10)
    if (page.districts) {
      assert.ok(
        districtCount >= 3 && districtCount <= 5,
        `${page.citySlug}/${page.serviceSlug} scenario 3–5, got ${districtCount}`,
      );
      assert.ok(
        page.districts.items.every((d) => !d.barrios?.length),
        `${page.citySlug}/${page.serviceSlug} omit barrio lists`,
      );
    }
  } else {
    assert.ok(
      districtCount >= 3 && districtCount <= 5,
      `${page.serviceSlug} editorial raise expects scenario 3–5 districts, got ${districtCount}`,
    );
    assert.ok(
      page.districts?.items.every((d) => !d.barrios?.length),
      `${page.serviceSlug} scenario cards omit barrio lists`,
    );
  }
}

assert.ok(
  getEntitiesForCityService('barcelona', 'interiorismo-colaboracion', 4).some(
    (e) => e.id === 'bcn-pro-interioristas',
  ),
  'interiorismo geo includes pro-ecosystem',
);

for (const project of getAllProyectos()) {
  assert.ok(
    getCityBySlug(project.municipioSlug),
    `${project.slug} municipioSlug valid`,
  );
  assert.ok(project.serviceSlugs.length > 0, `${project.slug} serviceSlugs`);
  for (const slug of project.serviceSlugs) {
    assert.ok(
      isLeafServiceSlug(slug),
      `${project.slug} service ${slug} is leaf`,
    );
  }
}

assert.equal(MIN_PROYECTOS_SECTION, 2);
assert.deepEqual(proyectosForPageSection([]), []);
assert.deepEqual(
  proyectosForPageSection(getAllProyectos().slice(0, 1)),
  [],
  'single proyecto → no page section',
);
{
  const two = getAllProyectos().slice(0, 2);
  if (two.length >= 2) {
    assert.equal(proyectosForPageSection(two).length, 2);
  }
}
for (const cell of getAllLandingCells()) {
  const raw = getProyectosForCityService(cell.citySlug, cell.serviceSlug);
  const model = getGeoServicePageModel(cell.citySlug, cell.serviceSlug);
  assert.ok(model);
  if (raw.length < MIN_PROYECTOS_SECTION) {
    assert.equal(
      model.proyectos.length,
      0,
      `${cell.citySlug}/${cell.serviceSlug} hides <${MIN_PROYECTOS_SECTION} proyectos`,
    );
  } else {
    assert.equal(model.proyectos.length, raw.length);
  }
}
{
  const bcnRaw = getProyectosForCity('barcelona');
  const hub = getHubPageModel('barcelona');
  assert.ok(hub);
  if (bcnRaw.length < MIN_PROYECTOS_SECTION) {
    assert.equal(hub.proyectos.length, 0, 'hub hides <2 proyectos');
  } else {
    assert.equal(hub.proyectos.length, bcnRaw.length);
  }
}

// --- Content QA: public voice + visual balance ---
const trustCopy = geoTrustFeatures('Barcelona');
assert.deepEqual(
  copyBalanceIssues(trustCopy),
  [],
  `trust strip balance: ${copyBalanceIssues(trustCopy).join('; ')}`,
);

const uiCopyParts = [
  ...trustCopy.flatMap((i) => [i.title, i.description]),
  geoWorkAreasTitle('reformas-integrales-pisos', 'Barcelona'),
  geoWorkAreasSubtitle(),
  geoWorkAreasPillarCta('Reformas integrales de pisos'),
  geoCommercialSectionTitle('reformas-integrales-pisos', 'Barcelona'),
  geoCommercialSectionSubtitle(),
  geoDistrictsTitle('Reformas integrales de pisos', 'Barcelona'),
  geoDistrictsIntro('Barcelona'),
  geoLocalCuesTitle('reformas-integrales-pisos', 'Barcelona'),
  geoLocalCuesSubtitle('reformas-integrales-pisos'),
  geoLocalCuesSubtitle('reformas-oficinas'),
  geoProjectsSubtitle('Barcelona'),
];
assert.deepEqual(
  collectBannedInStrings(uiCopyParts),
  [],
  `geo-ui-copy banned: ${collectBannedInStrings(uiCopyParts).join(', ')}`,
);
assert.ok(
  !/vivienda/i.test(geoLocalCuesSubtitle('reformas-oficinas')),
  'comerciales cues subtitle must not say vivienda',
);
assert.ok(
  /vivienda/i.test(geoLocalCuesSubtitle('reformas-integrales-pisos')),
  'housing cues subtitle keeps vivienda',
);
assert.equal(
  isAwkwardWorkAreasTitle(
    geoWorkAreasTitle('reformas-cocinas', 'Barcelona'),
  ),
  false,
  'workAreas H2 must not dump raw plural label',
);
assert.ok(
  geoWorkAreasTitle('reformas-cocinas', 'Barcelona').includes(
    'reforma de cocina',
  ),
);
assert.notEqual(
  geoCommercialSectionTitle('reformas-cocinas', 'Barcelona'),
  geoCommercialSectionTitle('reformas-banos', 'Barcelona'),
  'commercial H2 should differ by leaf',
);
assert.notEqual(
  geoLocalCuesTitle('montaje-muebles-cocinas', 'Barcelona'),
  geoLocalCuesTitle('reformas-terrazas-balcones', 'Barcelona'),
  'local-cues H2 should differ by leaf',
);
// Exact-match service×city lives in workAreas only — not in commercial / cues.
assert.ok(
  geoWorkAreasTitle('pladur', 'Barcelona').includes('Pladur en Barcelona'),
  'pladur workAreas keeps one strong service×city',
);
assert.equal(
  geoCommercialSectionTitle('pladur', 'Barcelona').includes('Pladur en Barcelona'),
  false,
  'pladur commercial H2 must not repeat exact-match',
);
assert.equal(
  geoLocalCuesTitle('pladur', 'Barcelona').includes('Pladur en Barcelona'),
  false,
  'pladur local-cues H2 must not repeat exact-match',
);
assert.deepEqual(
  commercialH2CitySpamIssues(
    geoCommercialSectionTitle('pladur', 'Barcelona'),
    'Barcelona',
  ),
  [],
  'commercial H2 must not include city (Wave 1)',
);
assert.deepEqual(
  commercialH2CitySpamIssues(
    geoCommercialSectionTitle('pladur', 'Sabadell'),
    'Sabadell',
  ),
  [],
  'commercial H2 must not include Sabadell either',
);

for (const page of GEO_PAGE_CONTENT) {
  const parts = [
    page.metaDescription,
    ...page.intro,
    ...(page.workAreas?.flatMap((s) => [s.heading, s.body]) ?? []),
    ...(page.sections?.flatMap((s) => [s.heading, s.body]) ?? []),
    page.districts?.title,
    page.districts?.intro,
    ...(page.districts?.items.flatMap((d) => [d.name, d.note]) ?? []),
    ...(page.faq?.flatMap((f) => [f.question, f.answer]) ?? []),
  ];
  const banned = collectBannedInStrings(parts);
  assert.deepEqual(
    banned,
    [],
    `${page.citySlug}/${page.serviceSlug} banned: ${banned.join(', ')}`,
  );
  if (page.workAreas && page.workAreas.length >= 2) {
    const issues = copyBalanceIssues(
      page.workAreas.map((s) => ({ title: s.heading, description: s.body })),
    );
    assert.deepEqual(
      issues,
      [],
      `${page.citySlug}/${page.serviceSlug} workAreas balance: ${issues.join('; ')}`,
    );
  }
  if (page.sections && page.sections.length >= 2) {
    const issues = copyBalanceIssues(
      page.sections.map((s) => ({ title: s.heading, description: s.body })),
    );
    assert.deepEqual(
      issues,
      [],
      `${page.citySlug}/${page.serviceSlug} section balance: ${issues.join('; ')}`,
    );
  }
  if (page.districts && page.districts.items.length >= 2) {
    // Names are proper nouns (Eixample vs Sarrià-Sant Gervasi) — balance notes only.
    const issues = copyBalanceIssues(
      page.districts.items.map((d) => ({
        title: 'distrito',
        description: d.note,
      })),
    );
    assert.deepEqual(
      issues,
      [],
      `${page.citySlug}/${page.serviceSlug} districts note balance: ${issues.join('; ')}`,
    );
  }

  // Editorial gate: role separation WA ↔ sections
  const overlap = workAreaSectionOverlapIssues(page.workAreas, page.sections);
  assert.deepEqual(
    overlap,
    [],
    `${page.citySlug}/${page.serviceSlug} WA↔section overlap: ${overlap.join('; ')}`,
  );

  // No HQ-city leak on Barcelona geo
  const leaks = originCityLeakIssues(page.citySlug, [
    page.metaDescription,
    page.metaTitle,
    ...page.intro,
  ]);
  assert.deepEqual(
    leaks,
    [],
    `${page.citySlug}/${page.serviceSlug} origin leak: ${leaks.join(', ')}`,
  );

  const docClaims = documentamosClaimIssues([
    page.districts?.intro,
    ...(page.districts?.items.map((d) => d.note) ?? []),
    ...page.intro,
  ]);
  assert.deepEqual(
    docClaims,
    [],
    `${page.citySlug}/${page.serviceSlug} documentamos claims: ${docClaims.join(', ')}`,
  );

  if (page.citySlug === 'sabadell') {
    const sabLeaks = sabadellBarcelonaLeakIssues([
      page.metaDescription,
      ...page.intro,
      ...(page.workAreas?.flatMap((s) => [s.heading, s.body]) ?? []),
      ...(page.sections?.flatMap((s) => [s.heading, s.body]) ?? []),
      page.districts?.intro,
      ...(page.districts?.items.flatMap((d) => [d.name, d.note]) ?? []),
      ...(page.faq?.flatMap((f) => [f.question, f.answer]) ?? []),
    ]);
    assert.deepEqual(
      sabLeaks,
      [],
      `${page.serviceSlug} SAB←BCN leak: ${sabLeaks.join(', ')}`,
    );
  }

  {
    const cityName = page.citySlug === 'sabadell' ? 'Sabadell' : 'Barcelona';
    const citySpam = commercialH2CitySpamIssues(
      geoCommercialSectionTitle(page.serviceSlug, cityName),
      cityName,
    );
    assert.deepEqual(
      citySpam,
      [],
      `${page.citySlug}/${page.serviceSlug} commercial city spam: ${citySpam.join(', ')}`,
    );
  }

  const waTitle = geoWorkAreasTitle(page.serviceSlug, 'Barcelona');
  assert.equal(
    isAwkwardWorkAreasTitle(waTitle),
    false,
    `${page.serviceSlug} awkward H2: ${waTitle}`,
  );

  if (page.citySlug === 'barcelona' || page.citySlug === 'sabadell') {
    const cityName = page.citySlug === 'barcelona' ? 'Barcelona' : 'Sabadell';
    const service = getLeafServiceBySlug(page.serviceSlug);
    assert.ok(service);
    const docTitle =
      page.metaTitle ?? `${service.label} en ${cityName} | Reformix`;
    const titleIssues = metaTitleLengthIssues(docTitle, { min: 50 });
    assert.deepEqual(
      titleIssues,
      [],
      `${page.citySlug}/${page.serviceSlug} meta title: ${titleIssues.join('; ')} (${docTitle.length} chars)`,
    );
    assert.ok(
      page.metaTitle && page.metaDescription,
      `${page.citySlug}/${page.serviceSlug} must author metaTitle + metaDescription`,
    );
    const descIssues = metaDescriptionLengthIssues(page.metaDescription!);
    assert.deepEqual(
      descIssues,
      [],
      `${page.citySlug}/${page.serviceSlug} meta description: ${descIssues.join('; ')} (${page.metaDescription!.length} chars)`,
    );

    const ents = getEntitiesForCityService(
      page.citySlug,
      page.serviceSlug,
      4,
    );
    assert.ok(
      ents.length >= 2,
      `${page.citySlug}/${page.serviceSlug} entities <2 (KB gap)`,
    );
    const angleGaps = missingEntityAngleIssues(
      page.serviceSlug,
      ents,
      (id, slug) => {
        const ent = ents.find((e) => e.id === id);
        return ent ? hasEntityAngleForService(ent, slug) : false;
      },
    );
    assert.deepEqual(
      angleGaps,
      [],
      `${page.citySlug}/${page.serviceSlug} entity angles: ${angleGaps.join('; ')}`,
    );
    for (const ent of ents) {
      const blurb = entityRelationshipForService(ent, page.serviceSlug);
      assert.deepEqual(
        collectBannedInStrings([blurb]),
        [],
        `${ent.id}@${page.serviceSlug} angle banned`,
      );
    }
  }
}

{
  const faqOverlap = crossPageFaqOverlapIssues(
    GEO_PAGE_CONTENT.filter((p) => p.citySlug === 'barcelona'),
  );
  assert.deepEqual(
    faqOverlap,
    [],
    `cross-page FAQ overlap BCN: ${faqOverlap.join(' · ')}`,
  );
}

{
  const faqOverlap = crossPageFaqOverlapIssues(
    GEO_PAGE_CONTENT.filter((p) => p.citySlug === 'sabadell'),
  );
  assert.deepEqual(
    faqOverlap,
    [],
    `cross-page FAQ overlap SAB: ${faqOverlap.join(' · ')}`,
  );
}

{
  const bcnDistrictClones = districtNoteCloneIssues(
    GEO_PAGE_CONTENT.filter((p) => p.citySlug === 'barcelona'),
  );
  assert.deepEqual(
    bcnDistrictClones,
    [],
    `BCN district note clones: ${bcnDistrictClones.join(' · ')}`,
  );
}

{
  const pageText = (p: (typeof GEO_PAGE_CONTENT)[number]) =>
    [
      ...p.intro,
      ...(p.workAreas?.flatMap((s) => [s.heading, s.body]) ?? []),
      ...(p.sections?.flatMap((s) => [s.heading, s.body]) ?? []),
      ...(p.faq?.map((f) => f.answer) ?? []),
    ].join(' ');

  const pairs = LEAF_SERVICES.map((leaf) => {
    const bcn = GEO_PAGE_CONTENT.find(
      (p) => p.citySlug === 'barcelona' && p.serviceSlug === leaf.slug,
    );
    const sab = GEO_PAGE_CONTENT.find(
      (p) => p.citySlug === 'sabadell' && p.serviceSlug === leaf.slug,
    );
    if (!bcn || !sab) return null;
    return {
      serviceSlug: leaf.slug,
      cityA: 'barcelona',
      textA: pageText(bcn),
      cityB: 'sabadell',
      textB: pageText(sab),
    };
  }).filter((p): p is NonNullable<typeof p> => p !== null);

  const crossCity = crossCityLeafOverlapIssues(pairs, 0.55);
  assert.deepEqual(
    crossCity,
    [],
    `BCN↔SAB city-swap overlap: ${crossCity.join(' · ')}`,
  );
}

// Proof/teaser: known defer while proyecto bank is thin (<2 per leaf).
{
  const bcnTagged = getAllProyectos().filter(
    (p) => p.municipioSlug === 'barcelona',
  );
  const sabTagged = getAllProyectos().filter(
    (p) => p.municipioSlug === 'sabadell',
  );
  assert.equal(bcnTagged.length, 3, 'BCN tagged proyectos');
  assert.equal(
    sabTagged.length,
    1,
    'Sabadell has one tagged proyecto (section stays hidden below MIN_PROYECTOS_SECTION)',
  );
}

const bcnHub = getHubPageModel('barcelona');
assert.ok(bcnHub?.districts && bcnHub.districts.items.length === 10);
assert.deepEqual(
  copyBalanceIssues(
    bcnHub!.districts!.items.map((d) => ({
      title: 'distrito',
      description: d.note,
    })),
  ),
  [],
  'BCN hub districts notes balanced',
);
assert.equal(bcnHub!.entities.length, 4, 'hub shows 4 entities');
assert.equal(
  new Set(bcnHub!.entities.map((e) => e.type)).size,
  bcnHub!.entities.length,
  'hub entities are type-diverse (no 2× trámite)',
);
assert.ok(
  bcnHub!.entities.some((e) => e.type === 'first-party'),
  'BCN hub prefers first-party cue when available',
);
assert.ok(
  !bcnHub!.entities.some(
    (e) => e.type === 'furniture-retail' || e.type === 'diy-hypermarket',
  ),
  'BCN hub cues stay free of retail catalogs',
);
assert.deepEqual(
  LEAF_SERVICE_GROUP_ORDER,
  ['integrales', 'estancia', 'tecnicos', 'comerciales'],
  'hub catalog H3s match Header (montaje folded into tecnicos)',
);
assert.equal(hubCatalogGroupId('montaje'), 'tecnicos');
assert.equal(hubCatalogGroupId('integrales'), 'integrales');
assert.ok(
  bcnHub!.services.some((s) => s.groupId === 'montaje'),
  'registry still keeps montaje groupId',
);

{
  const byGroup = groupHubServicesForDisplay(bcnHub!.services);
  const tecnicos = byGroup.get('tecnicos') ?? [];
  assert.ok(tecnicos.length > 0, 'tecnicos group present on hub catalog');
  assert.equal(
    tecnicos[tecnicos.length - 1]?.groupId,
    'montaje',
    'montaje is last inside técnicos on hub catalog',
  );
  assert.ok(!byGroup.has('montaje'), 'no standalone montaje H3 on hub');
}

assert.equal(HUB_CONTACT_HREF, '/contacto');
assert.ok(!HUB_CONTACT_HREF.includes('?'), 'hub CTA has no ?service=');

const bcnCopy = {
  slug: 'barcelona',
  name: 'Barcelona',
  comarca: 'Barcelonès',
};
const sabCopy = {
  slug: 'sabadell',
  name: 'Sabadell',
  comarca: 'Vallès Occidental',
};
const gavaCopy = {
  slug: 'gava',
  name: 'Gavà',
  comarca: 'Baix Llobregat',
};
const hubTitle = hubMetaTitle(bcnCopy.name);
const hubDesc = hubMetaDescription(bcnCopy);
assert.deepEqual(
  metaTitleLengthIssues(hubTitle),
  [],
  `BCN hub title band: ${hubTitle} (${hubTitle.length})`,
);
assert.ok(
  hubDesc.length >= 140 && hubDesc.length <= 160,
  `hub meta description len ${hubDesc.length}`,
);
assert.match(hubMetaDescription(bcnCopy), /distritos oficiales/i);
assert.doesNotMatch(hubMetaDescription(sabCopy), /distritos oficiales/i);
assert.doesNotMatch(hubMetaDescription(gavaCopy), /distritos oficiales/i);

{
  const sabHub = getHubPageModel('sabadell');
  assert.ok(sabHub, 'Sabadell hub model');
  assert.equal(sabHub.districts, undefined, 'Sabadell hub omits BCN districts');
  assert.equal(sabHub.entities.length, 4, 'Sabadell hub shows 4 entities');
  assert.equal(
    new Set(sabHub.entities.map((e) => e.type)).size,
    sabHub.entities.length,
    'Sabadell hub entities type-diverse',
  );
  assert.ok(
    !sabHub.entities.some(
      (e) => e.type === 'furniture-retail' || e.type === 'diy-hypermarket',
    ),
    'Sabadell hub cues stay free of retail catalogs',
  );
  assert.ok(sabHub.services.every((s) => s.status === 'landing'));
  assert.ok(
    sabHub.services.every((s) => s.href.startsWith('/zonas/sabadell/')),
  );
  assert.equal(
    sabHub.proyectos.length,
    proyectosForPageSection(getProyectosForCity('sabadell')).length,
  );
  assert.deepEqual(
    metaTitleLengthIssues(hubMetaTitle(sabCopy.name)),
    [],
    `SAB hub title band`,
  );
}

for (const city of CITIES) {
  const copy = { slug: city.slug, name: city.name, comarca: city.comarca };
  const model = getHubPageModel(city.slug);
  assert.ok(model, `hub model ${city.slug}`);
  const faq = hubFaqItems(copy);
  assert.equal(faq.length, 4, `hub FAQ ×4 for ${city.slug}`);
  assert.deepEqual(
    metaTitleLengthIssues(hubMetaTitle(city.name)),
    [],
    `hub meta title ${city.slug}`,
  );
  if (city.slug !== 'barcelona') {
    assert.equal(
      model.districts,
      undefined,
      `${city.slug} must not invent BCN districts`,
    );
  }
  assert.ok(
    model.entities.length >= 2 && model.entities.length <= 4,
    `${city.slug} hub entities 2–4, got ${model.entities.length}`,
  );
  assert.ok(
    new Set(model.entities.map((e) => e.type)).size >= 2,
    `${city.slug} hub entities need type diversity`,
  );
  assert.ok(
    !model.entities.some(
      (e) => e.type === 'furniture-retail' || e.type === 'diy-hypermarket',
    ),
    `${city.slug} hub no retail catalog cues`,
  );
  const catalogTeasers = model.services.map((s) =>
    hubServiceTeaser(s.slug, copy),
  );
  assert.ok(
    catalogTeasers.every((t) => !/Página del servicio/i.test(t)),
    `${city.slug} catalog must not use Página del servicio`,
  );
  assert.deepEqual(
    hubTeaserCitySpamIssues(copy, catalogTeasers),
    [],
    `hub catalog city spam ${city.slug}`,
  );
  const surface = [
    hubHeroSubtitle(copy),
    hubAboutText(copy),
    hubServicesSubtitle(copy),
    hubCtaDescription(copy),
    hubMetaTitle(city.name),
    hubMetaDescription(copy),
    hubServicesTitle(city.name),
    ...catalogTeasers,
    ...faq.flatMap((f) => [f.question, f.answer]),
    ...hubTrustFeatures(city.name).flatMap((t) => [t.title, t.description]),
    ...(model.districts?.items.map((d) => d.note) ?? []),
    ...model.entities.map((e) => e.relationship),
  ];
  assert.deepEqual(
    collectBannedInStrings(surface),
    [],
    `hub banned ${city.slug}: ${collectBannedInStrings(surface).join(', ')}`,
  );
  assert.deepEqual(
    collectEditorialStampHits(surface),
    [],
    `hub editorial stamps ${city.slug}`,
  );
  assert.deepEqual(
    originCityLeakIssues(city.slug, surface),
    [],
    `hub origin leak ${city.slug}`,
  );
  assert.deepEqual(
    hubOriginFaqIssues(faq.flatMap((f) => [f.question, f.answer])),
    [],
    `hub origin FAQ ${city.slug}`,
  );
  assert.deepEqual(
    ctaSinCompromisoDedupeIssues(hubCtaDescription(copy)),
    [],
    `hub CTA sin compromiso dedupe ${city.slug}`,
  );
}

const bcnFaq = hubFaqItems(bcnCopy)
  .flatMap((f) => [f.question, f.answer])
  .join(' ');
const sabFaq = hubFaqItems(sabCopy)
  .flatMap((f) => [f.question, f.answer])
  .join(' ');
const gavaFaq = hubFaqItems(gavaCopy)
  .flatMap((f) => [f.question, f.answer])
  .join(' ');
assert.match(bcnFaq, /10 distritos/i);
assert.match(bcnFaq, /ZBE/i);
assert.doesNotMatch(sabFaq, /10 distritos/i);
assert.doesNotMatch(sabFaq, /ZBE/i);
assert.doesNotMatch(gavaFaq, /10 distritos/i);
assert.doesNotMatch(gavaFaq, /ZBE/i);
assert.match(sabFaq, /municipio/i);

assert.deepEqual(
  copyBalanceIssues(hubTrustFeatures('L\'Hospitalet de Llobregat')),
  [],
  'hub trust stays balanced with long city names',
);

const integrales = getGeoPageContent('barcelona', 'reformas-integrales-pisos');
assert.ok(integrales?.workAreas && integrales.workAreas.length >= 3);
assert.equal(
  integrales?.districts?.items.length,
  4,
  'integrales uses 4 grounded district scenarios after editorial raise',
);

for (const page of GEO_PAGE_CONTENT.filter((p) => p.citySlug === 'barcelona')) {
  if (!page.districts) continue;
  // Scenario-mode geos may list a subset of districtes; only compare present hubs.
  for (const geoItem of page.districts.items) {
    const hubItem = bcnHub!.districts!.items.find((d) => d.name === geoItem.name);
    assert.ok(hubItem, `${page.serviceSlug} district ${geoItem.name} exists on hub`);
    const ratio = districtNoteOverlapRatio(hubItem!.note, geoItem.note);
    assert.ok(
      ratio < 0.55,
      `hub vs ${page.serviceSlug} note too similar for ${geoItem.name}: ${ratio.toFixed(2)}`,
    );
  }
}

const hubCopyParts = [
  hubHeroSubtitle(bcnCopy),
  hubAboutText(bcnCopy),
  hubHeroSubtitle(sabCopy),
  hubAboutText(sabCopy),
  hubServicesTitle('Barcelona'),
  ...hubFaqItems(bcnCopy).flatMap((f) => [f.question, f.answer]),
  ...hubFaqItems(sabCopy).flatMap((f) => [f.question, f.answer]),
  ...bcnHub!.districts!.items.map((d) => d.note),
];
assert.deepEqual(
  collectBannedInStrings(hubCopyParts),
  [],
  `hub copy banned: ${collectBannedInStrings(hubCopyParts).join(', ')}`,
);
assert.notEqual(
  hubAboutText(bcnCopy),
  hubAboutText(sabCopy),
  'BCN and Sabadell hubs have distinct about copy',
);
assert.ok(
  integrales?.districts?.items.every((d) => !d.barrios?.length),
  'integrales scenario cards omit barrio lists after editorial raise',
);

assert.deepEqual(
  hubServiceTeaserLeafCoverage(),
  [],
  'every leaf has a hub catalog base teaser',
);
const lhtCopy = {
  slug: 'hospitalet-de-llobregat',
  name: "L'Hospitalet de Llobregat",
  comarca: 'Barcelonès',
};
const terCopy = {
  slug: 'terrassa',
  name: 'Terrassa',
  comarca: 'Vallès Occidental',
};
const bcnIntegralesTeaser = hubServiceTeaser('reformas-integrales-pisos', bcnCopy);
const lhtIntegralesTeaser = hubServiceTeaser(
  'reformas-integrales-pisos',
  lhtCopy,
);
const terIntegralesTeaser = hubServiceTeaser(
  'reformas-integrales-pisos',
  terCopy,
);
assert.doesNotMatch(bcnIntegralesTeaser, /Página del servicio/i);
assert.doesNotMatch(lhtIntegralesTeaser, /Hospitalet|L’Hospitalet|L'Hospitalet/i);
assert.doesNotMatch(terIntegralesTeaser, /Terrassa/i);
assert.notEqual(
  lhtIntegralesTeaser,
  terIntegralesTeaser,
  'Hospitalet and Terrassa catalog teasers differ by local angle',
);
assert.match(lhtIntegralesTeaser, /bloque denso/i);
assert.match(terIntegralesTeaser, /CMOB|comunicaci/i);
for (const teaser of [bcnIntegralesTeaser, lhtIntegralesTeaser, terIntegralesTeaser]) {
  assert.deepEqual(
    collectBannedInStrings([teaser]),
    [],
    `hub teaser banned: ${teaser}`,
  );
  assert.deepEqual(
    collectEditorialStampHits([teaser]),
    [],
    `hub teaser stamps: ${teaser}`,
  );
}

const integralesEntities = getEntitiesForCityService(
  'barcelona',
  'reformas-integrales-pisos',
  4,
);
assert.equal(new Set(integralesEntities.map((e) => e.type)).size, 4);
assert.ok(integralesEntities.some((e) => e.type === 'housing-stock'));
assert.ok(integralesEntities.some((e) => e.id === 'bcn-zbe-rondas'));
assert.ok(integralesEntities.some((e) => e.id === 'bcn-puntos-verdes-zona'));
assert.ok(!integralesEntities.some((e) => e.id === 'bcn-regimen-obras'));
assert.ok(
  !integralesEntities.some((e) => e.id === 'bcn-horarios-ruido-obras'),
  'ruido covered in sections; prefer ZBE for type diversity',
);

for (const entity of LOCAL_ENTITIES) {
  const banned = collectBannedInStrings([entity.name, entity.relationship]);
  assert.deepEqual(
    banned,
    [],
    `entity ${entity.id} public copy banned: ${banned.join(', ')}`,
  );
  if (entity.relationshipByService) {
    for (const [slug, blurb] of Object.entries(entity.relationshipByService)) {
      assert.ok(
        entity.relatedServices.includes(slug),
        `${entity.id} angle key ${slug} not in relatedServices`,
      );
      assert.ok(blurb.trim().length >= 40, `${entity.id}@${slug} angle too thin`);
      assert.deepEqual(
        collectBannedInStrings([blurb]),
        [],
        `${entity.id}@${slug} angle banned`,
      );
    }
  }
}

// SEO: unique authored meta + OG share image per geo leaf; city-aware geo tags
{
  const titles = new Map<string, string>();
  const descs = new Map<string, string>();
  for (const page of GEO_PAGE_CONTENT) {
    const key = `${page.citySlug}/${page.serviceSlug}`;
    assert.ok(page.metaTitle, `missing metaTitle ${key}`);
    assert.ok(page.metaDescription, `missing metaDescription ${key}`);
    if (titles.has(page.metaTitle!)) {
      assert.fail(
        `duplicate metaTitle: ${page.metaTitle} (${titles.get(page.metaTitle!)} & ${key})`,
      );
    }
    titles.set(page.metaTitle!, key);
    if (descs.has(page.metaDescription!)) {
      assert.fail(
        `duplicate metaDescription: ${key} & ${descs.get(page.metaDescription!)}`,
      );
    }
    descs.set(page.metaDescription!, key);

    const og = resolveServiceShareImage(
      `/zonas/${page.citySlug}/${page.serviceSlug}`,
    );
    assert.ok(og, `OG share image missing for ${key}`);
    assert.ok(getPillarHero(page.serviceSlug), `pillar hero missing ${page.serviceSlug}`);
  }
  assert.equal(titles.size, GEO_PAGE_CONTENT.length);
  assert.equal(descs.size, GEO_PAGE_CONTENT.length);

  const hubTitles = new Map<string, string>();
  const hubDescs = new Map<string, string>();
  for (const city of CITIES) {
    const title = hubMetaTitle(city.name);
    const desc = hubMetaDescription({
      slug: city.slug,
      name: city.name,
      comarca: city.comarca,
    });
    assert.deepEqual(metaTitleLengthIssues(title), [], `hub title ${city.slug}`);
    assert.deepEqual(
      metaDescriptionLengthIssues(desc, { min: 120, max: 160 }),
      [],
      `hub desc ${city.slug}`,
    );
    if (hubTitles.has(title)) {
      assert.fail(`duplicate hub title ${title}`);
    }
    hubTitles.set(title, city.slug);
    if (hubDescs.has(desc)) {
      assert.fail(`duplicate hub desc ${city.slug} & ${hubDescs.get(desc)}`);
    }
    hubDescs.set(desc, city.slug);

    const geo = cityGeoMeta(city);
    assert.equal(geo.region, 'ES-CT');
    assert.match(geo.placename, new RegExp(city.name));
    assert.doesNotMatch(
      geo.placename,
      /^Barcelona, Vallès Occidental$/,
      `${city.slug} must not inherit site-default placename`,
    );
    if (city.slug === 'barcelona' || city.slug === 'sabadell') {
      assert.ok(geo.position, `${city.slug} should expose known coords`);
      assert.ok(geo.icbm);
    } else {
      assert.equal(
        geo.position,
        undefined,
        `${city.slug} must not invent/inherit Barcelona coords`,
      );
    }
  }
  assert.equal(hubTitles.size, CITIES.length);
  assert.equal(hubDescs.size, CITIES.length);

  const bcnGeo = cityGeoMeta({
    slug: 'barcelona',
    name: 'Barcelona',
    comarca: 'Barcelonès',
  });
  const sabGeo = cityGeoMeta({
    slug: 'sabadell',
    name: 'Sabadell',
    comarca: 'Vallès Occidental',
  });
  assert.notEqual(bcnGeo.position, sabGeo.position);
}

console.log('zonas registry tests passed');
