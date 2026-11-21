/**
 * City hub + geo-service JSON-LD builders.
 * Canon: docs/schema-contracts.md
 */

import { getCityBySlug } from '../zonas/cities'
import { hubFaqItems } from '../zonas/hub-ui-copy'
import { areaServedForGeoPage } from './area-served'
import {
  absoluteSchemaUrl,
  buildBreadcrumbList,
  localBusinessRef,
  providerLocalBusinessRef,
  publisherOrgRef,
  websiteRef,
} from './ids'

export type ZonasFaqItem = { question: string; answer: string }

function faqPageNode(
  faqs: ZonasFaqItem[],
  pageUrl: string,
): Record<string, unknown> | null {
  if (!faqs.length) return null
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

/**
 * City hub `/zonas/{city}/`:
 * CollectionPage · ItemList · FAQ (visible) · Breadcrumb
 * Page name carries «Empresa de reformas en {ciudad}».
 */
export function buildCityHubJsonLd(input: {
  cityName: string
  citySlug: string
  description?: string
  services: Array<{ name: string; url: string }>
  faq?: ZonasFaqItem[]
}): object {
  const pagePath = `/zonas/${input.citySlug}`
  const pageUrl = absoluteSchemaUrl(pagePath)
  const title = `Empresa de reformas en ${input.cityName}`
  const description =
    input.description ||
    `Empresa de reformas en ${input.cityName}: integrales, por estancia y servicios técnicos. Presupuesto cerrado y cobertura local.`
  const city = getCityBySlug(input.citySlug)
  const faq =
    input.faq ??
    hubFaqItems({
      slug: input.citySlug,
      name: input.cityName,
      comarca: city?.comarca ?? '',
    })
  const items = input.services.filter((s) => s.url && s.url !== '/contacto')

  const graph: Record<string, unknown>[] = [
    buildBreadcrumbList(
      [
        { name: 'Inicio', url: '/' },
        { name: 'Zonas', url: '/zonas' },
        { name: input.cityName, url: pagePath },
      ],
      { id: `${pageUrl}#breadcrumb` },
    ),
    {
      '@type': 'CollectionPage',
      '@id': `${pageUrl}#collection`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: 'es-ES',
      isPartOf: websiteRef(),
      about: localBusinessRef(),
      publisher: publisherOrgRef(),
      mainEntity: { '@id': `${pageUrl}#list` },
    },
    {
      '@type': 'ItemList',
      '@id': `${pageUrl}#list`,
      name: `Servicios de reformas en ${input.cityName}`,
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: absoluteSchemaUrl(item.url),
      })),
    },
  ]

  const faqNode = faqPageNode(faq, pageUrl)
  if (faqNode) graph.push(faqNode)

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}

/**
 * Geo-service `/zonas/{city}/{service}/`:
 * Service · FAQ (visible) · Breadcrumb
 * areaServed = Barcelona + Sabadell + city of this page (deduped).
 */
export function buildGeoServiceJsonLd(input: {
  cityName: string
  citySlug: string
  serviceLabel: string
  serviceSlug: string
  description?: string
  faq?: ZonasFaqItem[]
}): object {
  const pagePath = `/zonas/${input.citySlug}/${input.serviceSlug}`
  const pageUrl = absoluteSchemaUrl(pagePath)
  const name = `${input.serviceLabel} en ${input.cityName}`
  const description =
    input.description ||
    `${input.serviceLabel} en ${input.cityName}: presupuesto cerrado, alcance por escrito y garantía.`
  const hubPath = `/zonas/${input.citySlug}`

  const graph: Record<string, unknown>[] = [
    buildBreadcrumbList(
      [
        { name: 'Inicio', url: '/' },
        { name: 'Zonas', url: '/zonas' },
        { name: input.cityName, url: hubPath },
        { name: input.serviceLabel, url: pagePath },
      ],
      { id: `${pageUrl}#breadcrumb` },
    ),
    {
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name,
      description,
      serviceType: input.serviceLabel,
      url: pageUrl,
      inLanguage: 'es-ES',
      provider: providerLocalBusinessRef(),
      areaServed: areaServedForGeoPage(input.cityName),
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': pageUrl,
      },
    },
  ]

  const faqNode = faqPageNode(input.faq ?? [], pageUrl)
  if (faqNode) graph.push(faqNode)

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}
