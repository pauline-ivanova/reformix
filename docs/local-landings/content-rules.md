# Правила контента: hub · geo-service · pillar

Утверждено как A4 к [`PLAN.md`](./PLAN.md). Цель — развести primary intents и не плодить thin/doorway-страницы.

**Операционный чеклист** (новая geo / усиление hub, эталоны BCN): [`playbook-geo.md`](./playbook-geo.md).  
**Редакционный стандарт geo** (после pladur: districts, цена, entities, proof): [`geo-editorial-standard.md`](./geo-editorial-standard.md).

## Эталонные страницы

| Тип | URL | Зачем смотреть |
|-----|-----|----------------|
| City hub | `/zonas/barcelona/` | Intent хаба ≠ homepage; каталог; districts notes «город»; CTA без `?service=` |
| Geo-service | `/zonas/barcelona/reformas-integrales-pisos/` | Воронка GeoServiceView; workAreas→pillar; local sections; districts notes «услуга»; FAQ×4; один CTA |

Следующие leaf/города копируют **роли блоков и QA**, не текст эталона.

## Primary intents

| Тип | URL | Primary intent | Не должен пытаться |
|-----|-----|----------------|--------------------|
| Service pillar | `/{service-slug}/` | Выбрать и понять услугу (без города) | Быть «услуга в каждом городе» |
| City hub | `/zonas/{city}/` | Найти подрядчика / спектр работ в городе | Подробно закрывать каждую leaf-услугу |
| Geo-service | `/zonas/{city}/{service-slug}/` | Эта услуга в этом городе | Повторять весь хаб или весь pillar |
| Zonas index | `/zonas/` | Навигация по зонам | Толстый SEO-лендинг / каталог услуг |

## Объём контента (редакционный ориентир)

| Слой | Hub | Geo-service | Pillar |
|------|-----|-------------|--------|
| Коммерческий (услуга, процесс, CTA) | общий, кратко | одна услуга подробно | подробно, без geo |
| Локальный (entities, жильё, логистика) | 2–4 общегородских | 2–4 связанных с услугой | нет (или ссылка «Dónde trabajamos») |
| Навигация | → geo-service / pillar | → hub + pillar + смежные | → geo с `landing` |

Проценты с notes (~65–75% commercial / 15–25% local / 10–15% nav) — ориентир, не SEO-метрика.

## CTA

| Страница | CTA |
|----------|-----|
| Hub | Solicitar presupuesto en {ciudad} → `/contacto` (без узкого `?service=`, либо общий donor) |
| Geo-service | Solicitar presupuesto de {servicio} en {ciudad} → `/contacto?service={slug}` |
| Pillar | Как сейчас → `/contacto?service={slug}` |

## Local Entities

- База знаний (`lib/zonas/entities`), не отдельные публичные URL.
- На страницу — только 2–4 релевантных с `relatedServices`, `relationship` (+ `relationshipByService` на geo), `source`, `verifiedAt`.
- Hub: текст = `relationship`. Geo: leaf-angle `relationshipByService[leaf]` (QG на BCN pages с copy).
- Нет подходящих entities → не выдумывать; uniqueness через кейсы, нюансы заказа, first-party proof.
- Hub ≠ справочник магазинов; geo ≠ копия хаба; cues ≠ один абзац entity на все leaf.

## Barrios / distritos (Barcelona)

**Не** плодить URL вида `/zonas/barcelona/eixample/` без отдельного контента и proof.

Аккуратная интеграция (текущий канон):

1. **Хабы = 10 districtes oficiales** (Ajuntament). Не «Norte/Sur» и не выдуманные зоны как каркас.
2. **Внутри хаба** — 5–6 barrios (или все, если их меньше): только экономически/спросово релевантные, **офисловные** официальные имена (`la Dreta de l'Eixample`, не «Dreta»).
3. **Неофициальные ярлыки** (Zona Alta, el Born, Paral·lel, Diagonal Mar / Fòrum, 22@) — только внутри `note` (или FAQ), не как хаб и не вместо официального barrio в списке. La Marina — только если реально целите покрытие; для integral piso обычно не раздувать.
4. **Блок `districts`** — хабы + barrios + короткий note; без barrio URL. Полная сетка ×10 **или** scenario 3–5 с intro о покрытии города (см. playbook). Notes атрибутируемы (stock / proof / logística), не «уникальная проблема района» ради разнообразия. Hub ≠ geo notes.
5. **About / FAQ** — не дублировать все 73; FAQ подтверждает 10 distritos + примеры barrios.
6. **Neighborhood entity** — named barrio с first-party; housing-stock — tipología, не второй каталог.
7. URL `/zonas/barcelona/{barrio}/` — только при уникальном объёме + proof.

## FAQ

| Страница | FAQ |
|----------|-----|
| Hub | Работа в городе: сроки выезда, зоны, как заказать, что входит в спектр |
| Geo-service | Услуга × город: подготовка, материалы/логистика, сроки типичного заказа |
| Pillar | Услуга без geo; не дублировать city-specific ответы |

## Barcelona hub vs homepage

| | Homepage | `/zonas/barcelona/` |
|--|----------|---------------------|
| Intent | Компания / спектр / доверие по всей зоне | Подрядчик и работы **в Barcelona** |
| Гео | Вся зона (AMB + Vallès) | Barcelona (+ barrios при наличии) |
| Услуги | Обзор бренда | Каталог с ссылками на geo-service / pillar |
| Entities | Минимум / нет | Релевантные Barcelona |

Не копировать homepage на хаб BCN. Хаб отвечает на «reformas / montaje en Barcelona», homepage — на бренд и зону обслуживания целиком.

## Уникальность geo-service

Не подменять город в шаблоне. Минимум один из источников:

1. Service-specific context  
2. Location-specific context  
3. First-party evidence (proyectos, отзывы, фото)

## Composición del geo-service (UI)

Geo-service — **лендинг услуги × город**, не текстовая простыня и не каталог ссылок.

Ориентир воронки (`GeoServiceView`):

1. Hero + CTA  
2. Trust strip (presupuesto / alcance / plan local / garantía) — **равная длина** copy  
3. About (зачем эта услуга здесь)  
4. **workAreas** — суть работ с pillar (обычно 3 опоры) + **CTA на pillar** (`/{service-slug}/`)  
5. **sections** — локальные нюансы (1–2), без повтора about/entities  
6. **districts** (опц.) — 4–6 distritos/barrios на странице города, **без** отдельных URL; углы = finca/логистика, не туризм  
7. Proyectos — **только** exact `city × service`; блок только при **≥ 2** объектах (`MIN_PROYECTOS_SECTION`); 0–1 → скрыт  
8. Local planning cues (entities) — buyer-facing, **разнотипные** (не 4× trámite)  
9. FAQ (**чётное** число, обычно 4)  
10. **Один** final CTA → presupuesto (не mid+final дубль; header «Presupuesto Gratis» — глобальный)  

Process (visita→presupuesto→obra) — **на pillar**, не на geo (дубль trust/CTA и ссылки «Ver página de…»).  
Pillar-ссылка живёт в workAreas. Hub — secondary CTA в Hero.

Правило баланса: `workAreas` = «что делаем»; `sections` = «когда/как в этом городе»; entities = факты, которых ещё не было в copy.

Local entities на странице:

- Заголовок в духе «Condiciones de obra en {ciudad}»
- Отбор: `getEntitiesForCityService` диверсифицирует типы (municipal → housing → permits/ruido → waste…)
- Текст = `relationship`; кейсы `/proyectos` — ок

## Content QA (публичный голос)

Внутренние формулировки обсуждений/DoD **не** попадают на лендинг.

Запрещено в публичном UI/copy (см. `lib/zonas/content-qa.ts` + тест в `zonas.test.ts`):

- meta: «matices locales», «sin repetir», «no relleno genérico», «first-party», «plantilla genérica», «base de conocimientos»
- жаргон авторов: «hub de…», «ficha general», «Contexto local» как заголовок для клиента

Вместо этого: «página del servicio» (как CTA, не как «el detalle está en…»), «servicios en {ciudad}», «Así preparamos…».

H2 geo-service: **один** strong service×city (обычно workAreas via `geoWorkAreasTitle(slug)` — нормальный испанский, не «Qué incluye reformas de…»); commercial / local-cues — **leaf-tint** (`geoCommercialSectionTitle` / `geoLocalCuesTitle`), без identical шаблона на все leaf и без exact-match spam.

Editorial gate (дубли WA↔sections, FAQ cross-leaf, origin leak, title length): `content-qa.ts` + playbook §3.

Визуальный баланс сеток:

- В одной FeatureGrid / section titles и descriptions примерно равной длины
- Хелпер `copyBalanceIssues` — порог ratio; правь copy, не только CSS
- `equalCardHeights` на сетках geo — поддержка, не замена редактуры

## DoD синхронизации

См. [`PLAN.md`](./PLAN.md) §4 — формулировка утверждена (A5).

Перед отметкой «готово» — QA-чеклист в [`playbook-geo.md`](./playbook-geo.md) §3.
