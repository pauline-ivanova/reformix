import assert from 'node:assert/strict';
import {
  getAllProyectos,
  getProyectoBySlug,
  getProyectoSlugs,
  HOME_FEATURED_LIMIT,
  PROJECTS_PAGE_SIZE,
  filterProjectsByType,
  getVisibleFilterGroups,
  orderProjectsForIndex,
  primaryFilterId,
  projectMatchesFilter,
  selectHomeFeaturedProjects,
} from './proyectos/index.ts';

const projects = getAllProyectos();
assert.ok(projects.length >= 2, 'at least two proyectos');

const slugs = getProyectoSlugs();
assert.equal(slugs.length, projects.length);
assert.ok(new Set(slugs).size === slugs.length, 'unique slugs');

for (const project of projects) {
  assert.ok(project.metaTitle.length <= 60, `${project.slug} title soft max`);
  assert.ok(project.metaDescription.length <= 160, `${project.slug} description soft max`);
  assert.match(project.metaTitle, /Reformix/);
  assert.ok(project.galleryIntro.length > 20, `${project.slug} galleryIntro`);
  assert.equal(project.faqTitleLines.length, 2);
  assert.ok(project.closingCta.buttonHref === '/contacto');
  assert.ok(project.gallery.some((g) => g.phase === 'antes'));
  assert.ok(project.gallery.some((g) => g.phase === 'proceso'));
  assert.ok(project.gallery.some((g) => g.phase === 'despues'));
  assert.ok(project.gallery.length >= 6, `${project.slug} gallery size`);
  assert.ok(
    project.gallery.every((g) => g.src.startsWith(`/images/proyectos/${project.slug}/`)),
    `${project.slug} gallery paths`,
  );
  assert.ok(project.heroImage.includes(`/images/proyectos/${project.slug}/`));
  assert.equal(project.trustPoints.length, 3);
  assert.ok(project.midCta.features.length === 0);
  assert.ok(project.faqs.length >= 4);
  assert.equal(project.faqs.length % 2, 0, `${project.slug} FAQ even`);
  assert.ok(
    project.faqs.some((f) => /cuesta|presupuesto/i.test(f.question)),
    `${project.slug} commercial FAQ`,
  );
  assert.ok(
    (project.trustPoints.join(' ') + ' ' + project.midCta.features.join(' ')).match(
      /presupuesto cerrado/gi,
    )?.length === 1,
  );

  const proseWordCount =
    `${project.reto} ${project.solucion} ${project.proceso.map((p) => `${p.title} ${p.text}`).join(' ')} ${project.resultado} ${project.takeaways.join(' ')}`
      .trim()
      .split(/\s+/).length;
  assert.ok(
    proseWordCount >= 320 && proseWordCount <= 700,
    `${project.slug} prose word count, got ${proseWordCount}`,
  );
}

const pilot = getProyectoBySlug('rehabilitacion-fachada-castelldefels-casa-familiar');
assert.ok(pilot, 'pilot proyecto exists');
assert.equal(pilot.municipioSlug, 'castelldefels');
assert.ok(pilot.serviceSlugs.includes('rehabilitacion-casas'));
assert.match(pilot.metaTitle, /Castelldefels/);
assert.match(pilot.h1, /Castelldefels/);
assert.match(pilot.ficha.zona, /Castelldefels/);
assert.ok(pilot.ficha.sistema);
assert.ok(pilot.ficha.remates);
assert.equal(pilot.ficha.plazo, '4 semanas');
assert.ok(!pilot.ficha.superficie, 'do not invent superficie on pilot');
assert.ok(pilot.relatedServices.some((s) => s.href === '/rehabilitacion-casas'));
assert.doesNotMatch(
  `${pilot.reto} ${pilot.solucion} ${pilot.resultado} ${pilot.cardSummary}`.toLowerCase(),
  /vallès|sabadell/,
);

const wallpaper = getProyectoBySlug('papel-pintado-piso-sant-gervasi-barcelona');
assert.ok(wallpaper, 'wallpaper proyecto exists');
assert.equal(wallpaper.municipioSlug, 'barcelona');
assert.equal(wallpaper.barrio, 'Sarrià-Sant Gervasi');
assert.ok(wallpaper.serviceSlugs.includes('instalacion-papel-pintado'));
assert.match(wallpaper.metaTitle, /Empapelado.*Sant Gervasi/i);
assert.match(wallpaper.h1, /^Empapelado en un piso de Sant Gervasi$/);
assert.match(wallpaper.metaDescription, /empapelado|Sant Gervasi|pladur/i);
assert.match(wallpaper.ficha.zona, /Sant Gervasi|Barcelona/);
assert.equal(wallpaper.ficha.plazo, '2 semanas');
assert.ok(!wallpaper.ficha.year, 'do not invent year');
assert.ok(!wallpaper.ficha.superficie, 'do not invent superficie');
assert.ok(wallpaper.relatedServices.some((s) => s.href === '/instalacion-papel-pintado'));
assert.ok(wallpaper.relatedServices.some((s) => s.href === '/pladur'));
assert.equal(wallpaper.relatedServices[0]?.href, '/instalacion-papel-pintado');
assert.match(wallpaper.closingCta.buttonText, /empapelado/i);
assert.ok(wallpaper.heroPrimaryCta?.href === '/contacto');
assert.match(wallpaper.heroSecondaryCta?.href ?? '', /wa\.me/);
assert.match(
  `${wallpaper.reto} ${wallpaper.solucion} ${wallpaper.resultado}`.toLowerCase(),
  /barcelona|sant gervasi|pladur|papel/,
);
assert.doesNotMatch(
  `${wallpaper.reto} ${wallpaper.solucion} ${wallpaper.resultado} ${wallpaper.cardSummary}`.toLowerCase(),
  /calle santaló|calle santalo|castelldefels/,
);

const ikeaHorta = getProyectoBySlug('montaje-cocina-ikea-horta-guinardo-barcelona');
assert.ok(ikeaHorta, 'IKEA Horta proyecto exists');
assert.equal(ikeaHorta.municipioSlug, 'barcelona');
assert.equal(ikeaHorta.barrio, 'Horta-Guinardó');
assert.ok(ikeaHorta.serviceSlugs.includes('montaje-muebles-cocinas'));
assert.ok(ikeaHorta.serviceSlugs.includes('reformas-cocinas'));
assert.match(ikeaHorta.metaTitle, /IKEA.*Horta-Guinardó|Horta-Guinardó.*IKEA/i);
assert.match(ikeaHorta.h1, /IKEA.*Horta-Guinardó/i);
assert.equal(ikeaHorta.ficha.plazo, '2 semanas');
assert.ok(!ikeaHorta.ficha.year, 'do not invent year');
assert.ok(!ikeaHorta.ficha.superficie, 'do not invent superficie');
assert.ok(ikeaHorta.relatedServices.some((s) => s.href === '/montaje-muebles-cocinas'));
assert.equal(ikeaHorta.relatedServices[0]?.href, '/montaje-muebles-cocinas');
assert.match(ikeaHorta.closingCta.buttonText, /montaje/i);
assert.ok(ikeaHorta.heroPrimaryCta?.href === '/contacto');
assert.match(ikeaHorta.heroSecondaryCta?.href ?? '', /wa\.me/);
assert.equal(ikeaHorta.gallery.length, 6);
assert.match(
  `${ikeaHorta.reto} ${ikeaHorta.solucion} ${ikeaHorta.resultado}`.toLowerCase(),
  /ikea|horta|barcelona|montaje/,
);
assert.doesNotMatch(
  `${ikeaHorta.reto} ${ikeaHorta.solucion} ${ikeaHorta.resultado} ${ikeaHorta.cardSummary} ${ikeaHorta.keywords.join(' ')}`.toLowerCase(),
  /axstad|metod|vitro|calle |sant gervasi|castelldefels/,
);
assert.ok(ikeaHorta.relatedServices.some((s) => s.href === '/electricidad'));
assert.doesNotMatch(ikeaHorta.headings.solucion, /^Solución:/i);
assert.match(ikeaHorta.resultado, /IKEA|Barcelona/i);

const newProjects: Array<{
  slug: string;
  municipioSlug: string;
  barrio?: string;
  serviceSlugs: string[];
  plazo?: string;
  galleryMin: number;
  zonaIncludes: string;
}> = [
  {
    slug: 'alicatado-exterior-escaleras-montmar-castelldefels',
    municipioSlug: 'castelldefels',
    barrio: 'Montmar',
    serviceSlugs: ['alicatado', 'albanileria'],
    galleryMin: 6,
    zonaIncludes: 'Montmar',
  },
  {
    slug: 'alicatado-exterior-patron-ceramico-montmar-castelldefels',
    municipioSlug: 'castelldefels',
    barrio: 'Montmar',
    serviceSlugs: ['alicatado', 'albanileria'],
    galleryMin: 9,
    zonaIncludes: 'Montmar',
  },
  {
    slug: 'reforma-cocina-ikea-cornella-de-llobregat',
    municipioSlug: 'cornella-de-llobregat',
    serviceSlugs: [
      'reformas-cocinas',
      'montaje-muebles-cocinas',
      'alicatado',
      'fontaneria',
      'electricidad',
      'pladur',
    ],
    galleryMin: 6,
    zonaIncludes: 'Cornellà',
  },
  {
    slug: 'rehabilitacion-fachada-montmar-castelldefels',
    municipioSlug: 'castelldefels',
    barrio: 'Montmar',
    serviceSlugs: ['rehabilitacion-casas', 'albanileria'],
    galleryMin: 9,
    zonaIncludes: 'Montmar',
  },
  {
    slug: 'reforma-integral-piso-vilanova-i-la-geltru',
    municipioSlug: 'vilanova-i-la-geltru',
    serviceSlugs: [
      'reformas-integrales-pisos',
      'reformas-banos',
      'reformas-cocinas',
      'electricidad',
      'fontaneria',
      'alicatado',
      'pintura-interior',
    ],
    galleryMin: 9,
    zonaIncludes: 'Vilanova',
  },
];

assert.deepEqual(
  slugs.slice(-newProjects.length),
  newProjects.map((n) => n.slug),
  'new proyectos registered last, in order',
);

for (const expected of newProjects) {
  const p = getProyectoBySlug(expected.slug);
  assert.ok(p, `${expected.slug} exists`);
  assert.equal(p.municipioSlug, expected.municipioSlug);
  assert.equal(p.barrio, expected.barrio);
  assert.deepEqual([...p.serviceSlugs].sort(), [...expected.serviceSlugs].sort());
  for (const serviceSlug of expected.serviceSlugs) {
    assert.ok(
      p.relatedServices.some((s) => s.href === `/${serviceSlug}`),
      `${expected.slug} related service /${serviceSlug}`,
    );
  }
  assert.ok(!p.ficha.year, `${expected.slug} no invented year`);
  assert.ok(!p.ficha.superficie, `${expected.slug} no invented superficie`);
  assert.equal(p.ficha.plazo, expected.plazo, `${expected.slug} plazo`);
  assert.ok(p.gallery.length >= expected.galleryMin, `${expected.slug} gallery size`);
  assert.equal(p.gallery.length % 3, 0, `${expected.slug} gallery length divisible by 3`);
  assert.ok(
    p.ficha.zona.includes(expected.zonaIncludes),
    `${expected.slug} zona includes ${expected.zonaIncludes}`,
  );
  assert.match(p.heroPrimaryCta?.href ?? '', /\/contacto/);
  assert.match(p.heroSecondaryCta?.href ?? '', /wa\.me/);
  const copy = [
    p.title,
    p.h1,
    p.subtitle,
    p.reto,
    p.solucion,
    p.proceso.map((s) => `${s.title} ${s.text}`).join(' '),
    p.resultado,
    p.takeaways.join(' '),
    p.cardSummary,
    p.keywords.join(' '),
    p.faqs.map((f) => `${f.question} ${f.answer}`).join(' '),
    p.ficha.zona,
    p.ficha.trabajos,
    p.gallery.map((g) => `${g.alt} ${g.caption}`).join(' '),
  ].join(' ');
  assert.doesNotMatch(
    copy,
    /\b(calle|carrer|c\/|avenida|avinguda|av\.|passeig|paseo)\s+[\p{L}'. ]+,?\s*\d+/iu,
    `${expected.slug} no exact street address`,
  );
  assert.doesNotMatch(copy, /\b(19|20)\d{2}\b/, `${expected.slug} no year in copy`);
}

const montmarFence = getProyectoBySlug('actualizacion-valla-montmar-castelldefels')!;
const montmarParking = getProyectoBySlug('pavimentacion-aparcamiento-montmar-castelldefels')!;
assert.doesNotMatch(
  `${montmarFence.reto} ${montmarFence.solucion} ${montmarFence.resultado} ${montmarFence.faqs.map((f) => f.answer).join(' ')}`,
  /piedra/i,
  'stone cladding belongs to the parking project only',
);
assert.match(
  `${montmarParking.solucion} ${montmarParking.resultado}`,
  /piedra/i,
);
assert.match(montmarParking.metaTitle, /Castelldefels/);
assert.match(montmarParking.h1, /Castelldefels/);

const okupacionHost = getProyectoBySlug('reforma-basica-piso-ca-n-aurell-terrassa')!;
assert.match(okupacionHost.reto, /okupaci[oó]n/i);
assert.doesNotMatch(
  [
    okupacionHost.slug,
    okupacionHost.title,
    okupacionHost.metaTitle,
    okupacionHost.metaDescription,
    okupacionHost.h1,
    okupacionHost.subtitle,
    okupacionHost.solucion,
    okupacionHost.resultado,
    okupacionHost.cardSummary,
    okupacionHost.keywords.join(' '),
    okupacionHost.faqs.map((f) => `${f.question} ${f.answer}`).join(' '),
  ].join(' '),
  /okup/i,
  'okupación only as starting-state context in reto',
);

const sabBath = getProyectoBySlug('reforma-bano-economica-creu-de-barbera-sabadell')!;
assert.match(
  `${sabBath.solucion} ${sabBath.proceso.map((s) => s.text).join(' ')}`,
  /pasillo/i,
  'Sabadell scope includes electricidad del pasillo',
);

assert.equal(getProyectoBySlug('no-existe'), undefined);

assert.equal(PROJECTS_PAGE_SIZE, 6);
assert.equal(HOME_FEATURED_LIMIT, 3);
const newestFirst = orderProjectsForIndex(projects);
assert.equal(newestFirst[0]?.slug, projects[projects.length - 1]?.slug);
assert.equal(newestFirst.length, projects.length);

const homeFeatured = selectHomeFeaturedProjects(projects);
assert.equal(homeFeatured.length, HOME_FEATURED_LIMIT);
assert.equal(
  new Set(homeFeatured.map((p) => primaryFilterId(p.serviceSlugs))).size,
  HOME_FEATURED_LIMIT,
  'homepage teaser uses distinct work types',
);
assert.ok(
  homeFeatured.every((p) => p.municipioSlug === 'barcelona' || p.municipioSlug === 'sabadell'),
  'homepage teaser prefers Barcelona/Sabadell while enough priority proof exists',
);

assert.equal(filterProjectsByType(projects, 'all').length, projects.length);
const banos = filterProjectsByType(projects, 'banos');
assert.ok(banos.length >= 2, 'baños filter has cases');
assert.ok(banos.every((p) => projectMatchesFilter(p.serviceSlugs, 'banos')));
const cocinas = filterProjectsByType(projects, 'cocinas');
assert.ok(cocinas.some((p) => p.slug.includes('cocina') || p.slug.includes('ikea')));
const fachadas = filterProjectsByType(projects, 'fachadas');
assert.ok(fachadas.some((p) => p.slug.includes('fachada') || p.slug.includes('valla') || p.slug.includes('alicatado')));
const visibleChips = getVisibleFilterGroups(projects);
assert.ok(visibleChips[0]?.id === 'all');
assert.ok(visibleChips.some((c) => c.id === 'banos'));
assert.ok(visibleChips.every((c) => c.id === 'all' || filterProjectsByType(projects, c.id).length > 0));

console.log(`proyectos-data tests: ok (${projects.length} projects)`);
