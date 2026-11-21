# Канон leaf-услуг (geo-service matrix)

Источник правды: `lib/zonas/leaf-services.ts`.  
Сверка с Header и `CONTACT_SERVICE_GROUPS` (`lib/contact-services.ts`) — A3.

Geo-service создаём **только** для leaf-slug ниже.  
**Не** для category hubs и не для `otro`.

Новая geo-страница по leaf: чеклист [`playbook-geo.md`](./playbook-geo.md) §1 (эталон: `reformas-integrales-pisos` × Barcelona).
## Montaje

| Slug | Label |
|------|-------|
| `montaje-muebles-cocinas` | Montaje de muebles y cocinas |

## Reformas integrales

| Slug | Label |
|------|-------|
| `reformas-integrales-pisos` | Reformas integrales de pisos |
| `rehabilitacion-casas` | Rehabilitación de casas |
| `interiorismo-colaboracion` | Interiorismo en colaboración |

Исключено: `reformas-integrales` (category hub).

## Reformas por estancia

| Slug | Label |
|------|-------|
| `reformas-cocinas` | Reformas de cocinas |
| `reformas-banos` | Reformas de baños |
| `reformas-salones` | Reformas de salones |
| `reformas-habitaciones` | Reformas de habitaciones |
| `reformas-terrazas-balcones` | Reformas de terrazas y balcones |
| `reformas-recibidores` | Reformas de recibidores |

Исключено: `reformas-por-estancia`.

## Servicios técnicos

| Slug | Label |
|------|-------|
| `alicatado` | Alicatado y solados |
| `pladur` | Pladur y falsos techos |
| `ventanas` | Ventanas y aluminio |
| `pintura-interior` | Pintura interior |
| `instalacion-papel-pintado` | Instalación de papel pintado |
| `aislamiento-termico-acustico` | Aislamiento térmico y acústico |
| `fontaneria` | Fontanería |
| `electricidad` | Electricidad |
| `calefaccion-climatizacion` | Calefacción y climatización |
| `carpinteria` | Carpintería |
| `albanileria` | Albañilería |
| `impermeabilizaciones` | Impermeabilizaciones |

Исключено: `servicios-tecnicos`.

## Reformas comerciales

| Slug | Label |
|------|-------|
| `reformas-oficinas` | Reformas de oficinas |
| `locales-comerciales-retail` | Locales comerciales y retail |
| `restaurantes-bares` | Restaurantes y bares |
| `clinicas-centros-sanitarios` | Clínicas y centros sanitarios |
| `gimnasios-centros-deportivos` | Gimnasios y centros deportivos |
| `hoteles-alojamientos` | Hoteles y alojamientos |

Исключено: `reformas-comerciales`.

## URL geo-service

`/zonas/{city}/{service-slug}/` — только при статусе `landing` в матрице.
