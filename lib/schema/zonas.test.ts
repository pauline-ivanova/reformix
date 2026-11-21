import assert from 'node:assert/strict'
import { areaServedCities, areaServedForGeoPage } from './area-served.ts'
import { organizationKnowsAbout } from './knows-about.ts'
import { buildCityHubJsonLd, buildGeoServiceJsonLd } from './zonas.ts'
import { LEAF_SERVICES } from '../zonas/leaf-services.ts'

assert.deepEqual(areaServedForGeoPage('Barcelona'), [
  { '@type': 'City', name: 'Barcelona' },
  { '@type': 'City', name: 'Sabadell' },
])

assert.deepEqual(areaServedForGeoPage('Sabadell'), [
  { '@type': 'City', name: 'Barcelona' },
  { '@type': 'City', name: 'Sabadell' },
])

assert.deepEqual(areaServedForGeoPage('Terrassa'), [
  { '@type': 'City', name: 'Barcelona' },
  { '@type': 'City', name: 'Sabadell' },
  { '@type': 'City', name: 'Terrassa' },
])

assert.deepEqual(areaServedCities('Barcelona', 'Sabadell', 'Barcelona'), [
  { '@type': 'City', name: 'Barcelona' },
  { '@type': 'City', name: 'Sabadell' },
])

const knows = organizationKnowsAbout()
assert.ok(knows.includes('Reformas de cocinas'))
assert.ok(knows.includes('Montaje de muebles y cocinas'))
assert.ok(knows.includes('Reformas comerciales'))
for (const leaf of LEAF_SERVICES) {
  assert.ok(knows.includes(leaf.label), `knowsAbout missing ${leaf.label}`)
}

const hub = buildCityHubJsonLd({
  cityName: 'Barcelona',
  citySlug: 'barcelona',
  services: [
    { name: 'Reformas de cocinas', url: '/zonas/barcelona/reformas-cocinas' },
  ],
  faq: [{ question: 'Q?', answer: 'A' }],
}) as { '@graph': Array<Record<string, unknown>> }

const hubTypes = hub['@graph'].map((n) => n['@type'])
assert.ok(hubTypes.includes('BreadcrumbList'))
assert.ok(hubTypes.includes('CollectionPage'))
assert.ok(hubTypes.includes('ItemList'))
assert.ok(hubTypes.includes('FAQPage'))
const collection = hub['@graph'].find((n) => n['@type'] === 'CollectionPage')
assert.equal(collection?.name, 'Empresa de reformas en Barcelona')
assert.equal(
  (collection?.['@id'] as string).endsWith('/zonas/barcelona#collection'),
  true,
)
const hubFaq = hub['@graph'].find((n) => n['@type'] === 'FAQPage') as Record<
  string,
  unknown
>
assert.equal(
  (hubFaq['@id'] as string).endsWith('/zonas/barcelona#faq'),
  true,
)
const hubCrumb = hub['@graph'].find(
  (n) => n['@type'] === 'BreadcrumbList',
) as Record<string, unknown>
assert.equal(
  (hubCrumb['@id'] as string).endsWith('/zonas/barcelona#breadcrumb'),
  true,
)

const geo = buildGeoServiceJsonLd({
  cityName: 'Barcelona',
  citySlug: 'barcelona',
  serviceLabel: 'Reformas de cocinas',
  serviceSlug: 'reformas-cocinas',
  faq: [{ question: 'Q?', answer: 'A' }],
}) as { '@graph': Array<Record<string, unknown>> }

const service = geo['@graph'].find((n) => n['@type'] === 'Service') as Record<
  string,
  unknown
>
assert.equal(service.name, 'Reformas de cocinas en Barcelona')
assert.deepEqual(service.areaServed, areaServedForGeoPage('Barcelona'))
assert.equal(
  (service['@id'] as string).endsWith(
    '/zonas/barcelona/reformas-cocinas#service',
  ),
  true,
)
assert.equal(service.inLanguage, 'es-ES')
assert.deepEqual(service.mainEntityOfPage, {
  '@type': 'WebPage',
  '@id': `${(service.url as string)}`,
})
const geoFaq = geo['@graph'].find((n) => n['@type'] === 'FAQPage') as Record<
  string,
  unknown
>
assert.equal(
  (geoFaq['@id'] as string).endsWith(
    '/zonas/barcelona/reformas-cocinas#faq',
  ),
  true,
)
const geoCrumb = geo['@graph'].find(
  (n) => n['@type'] === 'BreadcrumbList',
) as Record<string, unknown>
assert.equal(
  (geoCrumb['@id'] as string).endsWith(
    '/zonas/barcelona/reformas-cocinas#breadcrumb',
  ),
  true,
)

const geoTerrassa = buildGeoServiceJsonLd({
  cityName: 'Terrassa',
  citySlug: 'terrassa',
  serviceLabel: 'Fontanería',
  serviceSlug: 'fontaneria',
}) as { '@graph': Array<Record<string, unknown>> }
const terrassaService = geoTerrassa['@graph'].find(
  (n) => n['@type'] === 'Service',
) as Record<string, unknown>
assert.deepEqual(terrassaService.areaServed, areaServedForGeoPage('Terrassa'))

// Page-level @id uniqueness across two geo leaves
const geoPladur = buildGeoServiceJsonLd({
  cityName: 'Barcelona',
  citySlug: 'barcelona',
  serviceLabel: 'Pladur',
  serviceSlug: 'pladur',
  faq: [{ question: 'Q2?', answer: 'A2' }],
}) as { '@graph': Array<Record<string, unknown>> }
const ids = [
  ...geo['@graph'].map((n) => n['@id']).filter(Boolean),
  ...geoPladur['@graph'].map((n) => n['@id']).filter(Boolean),
] as string[]
assert.equal(new Set(ids).size, ids.length, 'geo schema @ids must be unique')

console.log('schema zonas tests: ok')
