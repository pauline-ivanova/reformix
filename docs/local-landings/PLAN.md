# Local landings — план работ

Трекер проекта геолендингов Reformix.  
Канон решений: [`local-landings-notes.md`](./local-landings-notes.md).  
Правила: [`content-rules.md`](./content-rules.md) · playbook: [`playbook-geo.md`](./playbook-geo.md).  
Индекс документов: [`README.md`](./README.md).

**Эталоны:** `/zonas/barcelona/` · `/zonas/barcelona/reformas-integrales-pisos/`

**Статус:** Фаза 1 (BCN+Sabadell geo) закрыта по контенту. **G5 Wave 1** shipped — [`wave1-g5-montcada-barbera.md`](./wave1-g5-montcada-barbera.md).  
**G5 Wave 2 в работе** (2026-12-06): Terrassa×4 + Badalona×4 — [`wave2-g5-terrassa-badalona.md`](./wave2-g5-terrassa-badalona.md).  
**G5 Wave 3 в работе:** Cerdanyola×4 + Sant Cugat×2 в коде — [`wave3-g5-cerdanyola-sant-cugat.md`](./wave3-g5-cerdanyola-sant-cugat.md).  
**Канон сигналов:** [`proposals-semrush-gsc-2026-11-30.md`](./proposals-semrush-gsc-2026-11-30.md) (B1+B2).  
**Ограничения (2026-11-30):** цены не показываем; proof bank = unlock teaser / рерайт pillars (не блокер geo); oficinas/pladur **в pack** ок; **одинокие geo out**.  
**Обновлено:** 2026-12-06

---

## 0. Зафиксированные решения (фаза 1)

| # | Решение | Статус |
|---|---------|--------|
| 1 | Хабы городов — по списку Áreas de Servicio (≈32) | ✅ утверждено |
| 2 | Полные geo-service (`город × leaf-услуга`) — только **Barcelona** и **Sabadell** | ✅ утверждено |
| 3 | Остальные города: хаб + статус `covered` (услуга доступна через хаб + service pillar) | ✅ утверждено |
| 4 | URL: `/zonas/{city}/`, `/zonas/{city}/{service-slug}/` рядом с flat service URLs; **без** миграции в `/servicios/` | ✅ утверждено |
| 5 | Индекс `/zonas/` — лёгкая навигационная страница, не толстый SEO-лендинг | ✅ утверждено |
| 6 | Один city/service registry + derived sync (включая proyectos) | ✅ утверждено |
| 7 | Local Entities — база знаний; на страницу 2–4 релевантных; отдельные URL под entity — нет | ✅ утверждено |
| 8 | Geo-service только для **leaf-услуг** (не category hubs) | ✅ утверждено |

### Leaf-услуги (матрица geo-service)

Берутся конечные slug из навигации / `CONTACT_SERVICE_GROUPS`, **без** category hubs и без `otro`:

- Montaje: `montaje-muebles-cocinas`
- Integrales: `reformas-integrales-pisos`, `rehabilitacion-casas`, `interiorismo-colaboracion`
- Por estancia: `reformas-cocinas`, `reformas-banos`, `reformas-salones`, `reformas-habitaciones`, `reformas-terrazas-balcones`, `reformas-recibidores`
- Técnicos: `alicatado`, `pladur`, `ventanas`, `pintura-interior`, `instalacion-papel-pintado`, `aislamiento-termico-acustico`, `fontaneria`, `electricidad`, `calefaccion-climatizacion`, `carpinteria`, `albanileria`, `impermeabilizaciones`
- Comerciales: `reformas-oficinas`, `locales-comerciales-retail`, `restaurantes-bares`, `clinicas-centros-sanitarios`, `gimnasios-centros-deportivos`, `hoteles-alojamientos`

**Не** создаём geo-service для: `reformas-integrales`, `reformas-por-estancia`, `servicios-tecnicos`, `reformas-comerciales`.

### Статусы ячейки матрицы `city × service`

| Статус | Значение |
|--------|----------|
| `landing` | Индексируемая geo-service страница |
| `covered` | Услуга доступна; представлена хабом города + service pillar |
| `unavailable` | Услуга в городе недоступна (на будущее) |

---

## 1. Архитектура URL (кратко)

| Тип | URL | Primary intent |
|-----|-----|----------------|
| Service pillar | `/{service-slug}/` (как сейчас) | Услуга без города |
| Zonas index | `/zonas/` | Навигация по зонам |
| City hub | `/zonas/{city}/` | Подрядчик / спектр работ в городе |
| Geo-service | `/zonas/{city}/{service-slug}/` | Эта услуга в этом городе |
| Project | `/proyectos/{slug}/` | Кейс (+ связь с municipio и услугами) |

Перелинковка: hub ↔ geo-service ↔ pillar; project → hub + релевантные geo-service/pillar; pillar → ProjectsTeaser (≥2 по `serviceSlugs`) + Áreas de Servicio → hubs (**не** pillar → geo-service).

---

## 2. Таксономия Local Entities (что ищем)

| # | Тип | Примеры | Типичная релевантность |
|---|-----|---------|------------------------|
| 1 | Мебельный ритейл | IKEA, JYSK, Conforama, местные tiendas | montaje, carpintería |
| 2 | Стройгипермаркеты | Leroy Merlin, Obramat, BAUHAUS | reformas, alicatado, albañilería, pintura |
| 3 | Спецпоставщики | cerámica, parquet, pladur, iluminación, cristalería, ferretería | leaf по материалу |
| 4 | Шоурумы | cocinas, baños, armarios | cocinas, baños, montaje |
| 5 | Мастерские | carpinterías, marmolistas, cristalerías | carpintería, cocinas, baños |
| 6 | Муниципальные учреждения | ayuntamiento, urbanismo, oficina de vivienda | хаб; integrales |
| 7 | Правила и разрешения | obras, ruido, contenedores, residuos | хаб; integrales / baños |
| 8 | Жилищный фонд | типы жилья, ограничения community | хаб + релевантные geo-service |
| 9 | Районы / урбанизации | barrios, promociones | хаб; точечно geo-service |
| 10 | Логистика | parking obra, C&C, ZBE/въезд | хаб; montaje; integrales |
| 11 | Утилизация / reuse | deixalleries, puntos limpios | montaje; obras con demoliciones |
| 12 | Профэкосистема | arquitectos, interioristas, adm. de fincas | integrales; interiorismo |
| 13 | First-party Reformix | проекты, отзывы, фото по municipio | все (приоритет) |

Правило публикации: у сущности есть `relatedServices[]`, `relationship`, `source`, `verifiedAt` — иначе в контент не идёт.

---

## 3. Фазы и чеклист

Отмечать `[x]` по мере закрытия. Даты — по факту.

### Фаза A — Project standard (документация)

- [x] A1. Зафиксировать этот план как рабочий канон фазы 1
- [x] A2. Список городов из Áreas de Servicio → единый канон (slug + display name + comarca/grupo) → [`cities.md`](./cities.md) + `lib/zonas/cities.ts`
- [x] A3. Список leaf-услуг → канон slug (сверка с Header / `CONTACT_SERVICE_GROUPS`) → [`leaf-services.md`](./leaf-services.md) + `lib/zonas/leaf-services.ts`
- [x] A4. Правила контента: hub vs geo-service vs pillar (интенты, CTA, entities, FAQ) → [`content-rules.md`](./content-rules.md)
- [x] A5. DoD синхронизации (см. §4) — утвердить формулировку
- [x] A6. Playbook по эталонам BCN hub + integrales-pisos → [`playbook-geo.md`](./playbook-geo.md)

### Фаза B — Модель данных / registry

- [x] B1. Registry городов (источник правды для ServiceAreas, alcance suggestions, hubs)
- [x] B2. Registry `city × service` со статусами `landing | covered | unavailable`
- [x] B3. Схема Local Entity (поля + типы 1–13)
- [x] B4. Расширить Project: машинные `municipio` (+ опц. `barrio`), `serviceSlugs[]`
- [x] B5. Миграция существующих proyectos под новые поля
- [x] B6. Тесты на согласованность registry (все landing → валидный city+service; нет orphan links)

### Фаза C — Каркас страниц (без полного контента)

- [x] C1. `/zonas/` — индекс (intro + две группы городов со ссылками)
- [x] C2. Шаблон city hub
- [x] C3. Шаблон geo-service
- [x] C4. Хабы для всех городов из Áreas de Servicio (каркас / MVP-контент)
- [x] C5. ServiceAreas на главной (и где ещё) → ссылки на хабы из registry
- [x] C6. На service pillar: ProjectsTeaser (≥2 по услуге) + Áreas de Servicio → hubs (без pillar → geo-service)

### Фаза D — Local entities research

Приоритет исследования: **Barcelona**, **Sabadell**; остальные города — облегчённый профиль под хаб.

- [x] D1. Шаблон карточки entity + таблица/файл базы → [`entities.md`](./entities.md) + `lib/zonas/entities.ts`
- [x] D2. Research Barcelona (типы 1–13, с `relatedServices`) — базовая волна in-code (municipal, permits, housing, neighborhood, logistics, waste, furniture, diy, first-party); specialty/showroom/workshop/pro-ecosystem — добор по мере E2
- [x] D3. Research Sabadell — базовая волна (municipal, furniture×2, housing); углубление вместе с E3
- [x] D4. Облегчённый research остальных хабов — Badalona, L’Hospitalet, Terrassa + Castelldefels first-party; остальные без выдуманных entities
- [x] D5. Редакционный отбор: поле `surfaces` (`hub`/`geo`); hub без retail catalogs
- [x] D6. **Gap KB закрыт (light):** все 32 города имеют ≥1 publishable entity (municipal trámit ± housing где tipología отличима). Файл: `entities-data-d6.ts`. Без выдуманного retail. Трекер: [`entities.md`](./entities.md) §«Покрытие по городам»

### Фаза E — Контент Barcelona + Sabadell (geo-service)

- [x] E1. Заполнить матрицу: все leaf × {Barcelona, Sabadell} → `landing` *(сделано в B2; контент — ниже)*
- [x] E2. Контент geo-service Barcelona — ✅ все 28 leaf: base + `geo-content-barcelona-tecnicos.ts` + `geo-content-barcelona-comerciales.ts` · трекер [`bcn-geo-tracker.md`](./bcn-geo-tracker.md) · [`playbook-geo.md`](./playbook-geo.md)
- [x] E3. Контент geo-service Sabadell — ✅ 28/28 unique copy · packs `geo-content-sabadell.ts` + tecnicos + comerciales · angles `entities-angles-sabadell.ts` · трекер [`sab-geo-tracker.md`](./sab-geo-tracker.md) · `zonas.test.ts` PASS (2026-11-20)
- [ ] E4. Усилить хабы Barcelona и Sabadell (не дублировать homepage на BCN) · playbook §2; эталон BCN hub · ✅ P0 honesty (FAQ/meta/ZBE city-aware) + P1 distinct BCN/Sabadell copy + Proyectos teaser в `CityHubView`; ⏳ ещё: больше first-party proof на хабах; BCN hub proyectos скрыт пока `< 2` tagged (`municipioSlug`) — в registry сейчас 1 BCN + 1 Castelldefels
- [ ] E5. Перелинковка pillar ↔ geo-service ↔ hub для обеих зон
- [ ] E6. QA: primary intents не пересекаются; нет шаблонной подмены города · playbook §3 + content-qa

### Фаза F — Sync / derived blocks (механизм «не забывать»)

- [x] F1. Derived: хаб → услуги (`landing` + `covered`) + связанные proyectos *(каркас)*
- [x] F2. Derived: geo-service → proyectos этого city+service *(каркас)*
- [x] F3. Derived: pillar → proyectos по услуге (≥2) + ServiceAreas *(ServiceGeoFooter)*
- [ ] F4. DoD-чек при добавлении proyecto / geo-landing (см. §4)
- [x] F5. Документировать процедуру → [`playbook-geo.md`](./playbook-geo.md) + индекс [`README.md`](./README.md)

### Фаза G — Запуск и контроль

- [x] G1. Sitemap / indexation для `/zonas/**` *(sitemap-zonas.xml)*
- [ ] G2. Smoke: ключевые URL, CTA, формы (`?service=` donor)
- [ ] G3. Внутренняя перелинковка с `/proyectos` и главных коммерческих страниц
- [ ] G4. GSC: мониторинг покрытия / каннибализации (после индексации)
- [x] G5. Ретро / решение: не full-city matrix; **Wave 1** shipped (Montcada+Barberà×6). **Wave 2 утверждён · в работе** (Terrassa×4+Badalona×4) — [`wave2-g5-terrassa-badalona.md`](./wave2-g5-terrassa-badalona.md). **Wave 3 в работе** (Cerdanyola×4 в коде · Sant Cugat×2 очередь) — [`wave3-g5-cerdanyola-sant-cugat.md`](./wave3-g5-cerdanyola-sant-cugat.md). Одинокие oficinas×город — out; oficinas/pladur в pack ок (proof ≠ gate)

---

## 4. DoD синхронизации

Новый **geo-landing** не считается готовым, пока:

1. В registry ячейка = `landing`
2. Хаб города ссылается на эту страницу
3. Service pillar ведёт в гео через Áreas de Servicio → hub (не прямой список geo-service)
4. Primary keyword cluster закреплён за этим URL (не дублируется хабом/pillar)

Новый **proyecto** не считается готовым, пока:

1. Заполнены `municipio` (+ `serviceSlugs[]`)
2. Проект появляется в derived-блоке хаба municipio (если хаб есть)
3. Проект появляется на релевантных geo-service со статусом `landing` (если есть) — секция Proyectos на странице только при **≥ 2** таких кейсах (`MIN_PROYECTOS_SECTION`)
4. Иначе — хотя бы на service pillar / `/proyectos` (без выдуманной локальной привязки)

---

## 5. Журнал прогресса

| Дата | Что сделано |
|------|-------------|
| 2026-12-06 | **G5 Wave 3 Sant Cugat×2 в коде:** `GEO_SELECTIVE_LANDINGS` + `geo-content-sant-cugat.ts` + angles/`scv-deixalleria-can-calopa` + hub copy + `qg-sant-cugat-wave3.ts` |
| 2026-12-06 | **G5 Wave 3 Cerdanyola×4 в коде:** `GEO_SELECTIVE_LANDINGS` + `geo-content-cerdanyola.ts` + angles/deixalleria + hub copy + `qg-cerdanyola-wave3.ts` |
| 2026-12-06 | **G5 B1+B2 утверждены:** Wave 2 в работе (Terrassa×4+Badalona×4) · Wave 3 в очереди (Cerdanyola×4+Sant Cugat×2). Трекеры `wave2-g5-terrassa-badalona.md` / `wave3-g5-cerdanyola-sant-cugat.md`; proposals §D scope checkboxes |
| 2026-11-30 | Предложения SEMrush+GSC: [`proposals-semrush-gsc-2026-11-30.md`](./proposals-semrush-gsc-2026-11-30.md) — SEMrush=потенциал / GSC=pull; city-pack; proof ≠ gate geo; Wave 2 = Terrassa×4 (+pladur) + Badalona×4 (+oficinas); Wave 3 = Cerdanyola×4 (+oficinas) + Sant Cugat×2; lonely/Esplugues/Badia oficinas-only out; P0 proof bank = pillars teaser |
| 2026-11-29 | G5 Wave 1 editorial raise: дедуп código/núcleo/comunicación; WA MIR≠BDV; districts без шаблона; deixalleria L3 ×2; geo cues = 3 types; `zonas.test.ts` PASS |
| 2026-11-29 | G5 Wave 1 **shipped (content):** `GEO_SELECTIVE_LANDINGS` ×6 · packs `geo-content-montcada.ts` + `geo-content-barbera.ts` · angles `entities-angles-montcada-barbera.ts` · `zonas.test.ts` PASS; proof teaser still 0 |
| 2026-11-29 | G5 Wave 1 зафиксирована: Montcada×4 + Barberà×2 (+locales); одинокие oficinas out; proof-лист в [`wave1-g5-montcada-barbera.md`](./wave1-g5-montcada-barbera.md). База: GSC `docs/seo/gsc/20261129` |
| 2026-11-29 | Pillar footer: убран «Dónde trabajamos» (geo); ProjectsTeaser ≥2 + только Áreas de Servicio → hubs |
| 2026-11-17 | Утверждены решения фазы 1; создан этот план |
| 2026-11-17 | A–C: docs + `lib/zonas` registry + `/zonas/**` каркас + ServiceAreas/WhereWeWork + sitemap; proyectos `municipioSlug`/`serviceSlugs` |
| 2026-11-17 | D1–D3: шаблон entity + research Barcelona/Sabadell в `LOCAL_ENTITIES`; индекс [`entities.md`](./entities.md) |
| 2026-11-17 | D4–D5 + E2: light hubs; `surfaces`; geo-content BCN montaje + cocinas + baños |
| 2026-11-17 | E2: BCN integrales + por estancia; split `geo-content-barcelona.ts`; entity links + pro-ecosystem interiorismo |
| 2026-11-17 | Geo UI: воронка на блоках pillar (`GeoServiceView`); local cues rename; FAQ ×4; content-rules composición |
| 2026-11-17 | Geo QA: воронка what→proof→process→local; banned phrases + balance test; related nav cards; integrales «qué hacemos» |
| 2026-11-17 | Geo: `workAreas` из pillar; убран city-fallback проектов; integrales — redistribución/instalaciones/acabados |
| 2026-11-17 | Geo polish: дедуп copy, SEO H2 workAreas, CTA→pillar, entity type diversity, убран bottom related nav |
| 2026-11-17 | Geo: убран ProcessSection (канон процесса остаётся на pillar) |
| 2026-11-17 | Geo polish #2: SEO H2 «Tu reforma…», distritos в about/FAQ/housing entity; канон barrios в content-rules |
| 2026-11-17 | Geo: блок `districts` (6 distritos BCN) на integrales-pisos; без barrio URLs |
| 2026-11-17 | Geo districts: 10 districtes + 3–6 barrios oficiales/cárdena; Zona Alta solo en notes |
| 2026-11-17 | Geo districts notes: Born, Paral·lel, Diagonal Mar/Fòrum, 22@ (без La Marina) |
| 2026-11-17 | Geo: убран mid CTA — остаётся один final CTA после FAQ |
| 2026-11-17 | Эталоны BCN hub + integrales-pisos → playbook [`playbook-geo.md`](./playbook-geo.md); A6 + F5; ссылки в README / content-rules / entities |
| 2026-11-17 | Proyectos teaser: порог ≥ 2 (`MIN_PROYECTOS_SECTION`); hub/geo model + content-rules / playbook |
| 2026-11-17 | BCN geo tracker [`bcn-geo-tracker.md`](./bcn-geo-tracker.md); audit+fix: WA+districts на 10 existing (notes в `geo-districts-barcelona.ts`) |
| 2026-11-17 | Editorial P0–P2 на 10 BCN geo; QG §3 расширен (дубли/voice/SEO H2); хелперы в `content-qa.ts` |
| 2026-11-17 | Entity leaf-angles BCN (`relationshipByService`); geo cues больше не показывают канон hub |
| 2026-11-17 | Scope фазы 1: geo только BCN+Sabadell; остальные = hub. Hub audit P0/P1: city-aware FAQ/meta, distinct BCN/Sabadell copy, Proyectos teaser wired. D6 entities gap 26/32 |
| 2026-11-17 | Блокер hub proyectos BCN: нужен ≥2 proyecto с `municipioSlug=barcelona` (сейчас 1) |
| 2026-11-17 | D6: light municipal (± housing) для всех 26 пустых городов + Castelldefels municipal; покрытие 32/32 · `entities-data-d6.ts` |
| 2026-11-17 | E2 closed: BCN geo 28/28 unique copy (técnicos+comerciales packs); P0 «Desde Sabadell» fallback fixed; entities angles E2; QG PASS |
| 2026-11-18 | Editorial standard geo после итерации pladur (scenario districts, факторы цены, entities L3, proof): [`geo-editorial-standard.md`](./geo-editorial-standard.md); эталон логики `/zonas/barcelona/pladur` |
| 2026-11-20 | E3 closed: SAB geo 28/28 unique copy; entities KB 8 + angles; Punts Blaus / horario ruido / Leroy / sede logistics; tracker [`sab-geo-tracker.md`](./sab-geo-tracker.md); proof teaser скрыт (0 proyectos `municipioSlug=sabadell`) |
| 2026-11-21 | Geo audit BCN+SAB (~6.2–6.4/10): honesty notes, H2 leaf-tint, worst-leaf rewrites, entities/docs, QA gates; **proof/teaser deferred** (no new proyectos); trackers updated |
| 2026-11-21 | Independent audit geo×56 + hubs×32: BCN geo ~7.3 · SAB ~7.9 · BCN hub **8.2** (proyectos teaser unlocked ×2) · SAB hub 7.6 · MVP ~6.2; P0 none; report [`geo-hub-audit-2026-11-21.md`](./geo-hub-audit-2026-11-21.md) |
| 2026-11-21 | Audit remediation Wave A: SAB thin strips ≥3 (housing/Punts angles ×6 leaves); WA diverge montaje/locales; FAQ Q-shape diversify BCN+SAB; `zonas.test` PASS. Wave B still blocked (0 SAB proyectos; no invent). Wave C deferred (G5). |

---

## 6. Открытые вопросы (не блокируют старт A–B)

| Вопрос | Заметка |
|--------|---------|
| Порядок наполнения leaf для BCN/Sabadell | Вероятно: montaje → cocinas/baños → integrales → остальные; дальше — playbook §1 |
| Глубина хабов малых муниципалитетов | Минимум уникальности > искусственное выравнивание; playbook §2 · FAQ/meta уже city-honest |
| Barcelona hub vs homepage | Развести intents явно в A4 ✅ → content-rules + эталон `/zonas/barcelona/` |
| Когда D6 light-entities для 26 городов | ✅ 2026-11-17 light municipal закрыт; углубление (retail/waste/specialty) — по first-party / E3–E4 |
| Второй (и далее) proyecto BCN | ✅ hub teaser unlocked (2 tagged); leaf geos still need ≥2 exact `city×service` |
| G5 следующий город | ✅ Wave 1 = Montcada + Barberà (не Badia/El Prat oficinas). Proof: 0 tagged — см. wave1 doc |
| G5 Wave 2 / Wave 3 | ✅ B1+B2 утверждены 2026-12-06. Wave 2 **в работе** — [`wave2-g5-terrassa-badalona.md`](./wave2-g5-terrassa-badalona.md). Wave 3 **в работе** (Cerdanyola×4 + Sant Cugat×2) — [`wave3-g5-cerdanyola-sant-cugat.md`](./wave3-g5-cerdanyola-sant-cugat.md). A2–A4 pillar = proof bank (отдельный трек) |

Когда закрываете фазу — обновите чеклист и строку в §5.
