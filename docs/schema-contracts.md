# Schema contracts (Reformix)

**Статус:** канон · 2026-11-17  
**Связано:** [`ops-stack.md`](./ops-stack.md) Phase E · `lib/schema/` · [`JsonLd.tsx`](../app/components/common/JsonLd.tsx) · geo: [`local-landings/`](./local-landings/)

## Принцип

Entity-граф + контракт по типу страницы. Не densest markup.

- FAQ / Review — только из **visible** UI
- Полные Org / LocalBusiness / WebSite — только в **layout** (`/#organization`, `/#localbusiness`, `/#website`)
- Остальные страницы ссылаются через `@id` (`lib/schema/ids.ts`)
- SearchAction — только когда появится реальный site search (Phase F)
- Не мутировать Org / LocalBusiness **per-URL** (один `@id` → одни утверждения на всём сайте)

## Shared IDs

| `@id` | Тип | Define |
|-------|-----|--------|
| `/#organization` | Organization | Layout |
| `/#localbusiness` | LocalBusiness + HomeAndConstructionBusiness | Layout (`parentOrganization` → Org) |
| `/#website` | WebSite | Layout |
| `{service}/#service` | Service | Spoke landings |
| `/zonas/{city}/{service}/#service` | Service | Geo-service (отдельная сущность от spoke) |
| `{hub}/#collection` | CollectionPage | Category hubs · city hubs |

## Layout entity rules

| Поле | Правило |
|------|---------|
| `LocalBusiness.alternateName` | Стабильные алиасы сайта (массив), напр. `Empresa de reformas en Barcelona` + `… en Sabadell`. **Не** менять под город текущего URL |
| `Organization.knowsAbout` | Site-wide: category hubs + **все** leaf labels из `LEAF_SERVICES` (`organizationKnowsAbout()`) |
| `areaServed` на Org / LB | Footprint бренда (основные города / comarca), не тема лендинга |

Паттерн «Empresa de reformas en {ciudad}» на **странице** города — в `CollectionPage.name` city hub (и в title/H1 copy), не в layout `alternateName` per-page.

## `areaServed` на page-level Service

| Контекст | Правило | Helper |
|----------|---------|--------|
| Geo-service / city-aware Service | **Barcelona + Sabadell** (primary) **+ город этой страницы**, без дублей | `areaServedForGeoPage(cityName)` |
| Spoke service (без города URL) | Primary + Vallès Occidental (или явный список) | `areaServedDefaultSpoke` / `generateServiceSchema` |

## Page contracts

| Страница | Must | Builder |
|----------|------|---------|
| Layout (все) | Organization · LocalBusiness · WebSite | `app/layout.tsx` + `JsonLd.tsx` |
| Home | FAQ · Review (visible testimonials, `itemReviewed` → LocalBusiness; no self-serving AggregateRating) | `app/page.tsx` |
| Hub (`/reformas-integrales`, `/reformas-por-estancia`, `/servicios-tecnicos`, `/reformas-comerciales`) | CollectionPage · ItemList · FAQ · Breadcrumb | `lib/schema/utility-pages.ts` |
| Spoke service | Service · FAQ · Breadcrumb (`provider` → `/#localbusiness`) | `generateServiceSchema` |
| City hub (`/zonas/{city}/`) | CollectionPage · ItemList (каталог leaf) · FAQ (visible hub FAQ) · Breadcrumb; `name` = `Empresa de reformas en {ciudad}` | `buildCityHubJsonLd` |
| Geo-service (`/zonas/{city}/{service}/`) | Service · FAQ (visible) · Breadcrumb; `areaServed` = BCN + Sabadell + city; `provider` → `/#localbusiness` | `buildGeoServiceJsonLd` |
| Proyectos index (`/proyectos`) | CollectionPage · ItemList · Breadcrumb | `buildProyectosIndexJsonLd` |
| Proyecto (`/proyectos/[slug]`) | Article · Breadcrumb · FAQ (si visible) | `buildProyectoArticleJsonLd` + `generateFAQSchema` |
| Contacto | ContactPage · ContactPoint · Breadcrumb | `buildContactPageJsonLd` |
| Legal (`/aviso-legal`, `/privacidad`, `/cookies`) | WebPage · about Org · Breadcrumb | `buildLegalPageJsonLd` |

## NEVER

- FAQ / Review не из UI
- Полный LocalBusiness / Organization на каждой странице без `@id`
- Self-serving `AggregateRating` на LocalBusiness (Google rich results fail)
- Fake SearchAction (`/?s=…`) без реального поиска
- Per-page смена `alternateName` / `knowsAbout` / footprint `areaServed` у layout-entity
- Geo `Service.areaServed` только с «чужим» городом без primary BCN+Sabadell (или наоборот — только primary без города страницы, если он не primary)
- Авто-правка MD ссылок без review
- HTML negotiation на `*.xml` sitemap routes (всегда XML)

## Tests

```bash
npm run schema:test
```
