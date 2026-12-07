# Playbook: новая geo / усиление hub

Операционный чеклист по эталонам:

| Тип | URL-эталон | Код / данные |
|-----|------------|--------------|
| City hub | `/zonas/barcelona/` | `CityHubView` · `hub-ui-copy.ts` · `getHubPageModel` |
| Geo-service | `/zonas/barcelona/reformas-integrales-pisos/` | `GeoServiceView` · `geo-content-barcelona.ts` · `barcelona-districts.ts` |

Канон правил: [`content-rules.md`](./content-rules.md).  
Редакционный стандарт geo (цена / districts / entities / proof): [`geo-editorial-standard.md`](./geo-editorial-standard.md).  
Schema (hub / geo): [`../schema-contracts.md`](../schema-contracts.md) · `buildCityHubJsonLd` / `buildGeoServiceJsonLd`.  
DoD синхронизации: [`PLAN.md`](./PLAN.md) §4.  
Трекер BCN (28 leaf): [`bcn-geo-tracker.md`](./bcn-geo-tracker.md).  
Методология entities (история): [`local-landings-notes.md`](./local-landings-notes.md).

**Не** копировать текст эталона с подменой города/услуги. Копировать **процедуру и роли блоков** (см. editorial standard).

---

## 0. Перед копирайтом — intent

| Вопрос | Hub | Geo |
|--------|-----|-----|
| Primary intent | Подрядчик / спектр **в городе** | **Эта** услуга **в этом** городе |
| Не должен | Быть второй homepage; подробно закрывать каждый leaf | Повторять весь pillar или весь hub |
| CTA | `/contacto` без узкого `?service=` | `/contacto?service={slug}` |
| FAQ | Про город (зоны, заказ, спектр) | Услуга × город |

Barcelona hub ≠ homepage — см. таблицу в content-rules.

---

## 1. Новая geo-service (leaf × город)

Порядок работы:

1. **Registry** — ячейка `city × service` = `landing` (`lib/zonas` matrix).
2. **Уникальный copy** — запись в `geo-content-{city}.ts` (не полагаться на thin fallback).
3. **Состав воронки** (`GeoServiceView`) — как в content-rules «Composición»:
   1. Hero + CTA  
   2. Trust strip (равная длина)  
   3. About (зачем эта услуга здесь)  
   4. **workAreas** — суть с pillar (обычно 3) + CTA на `/{service-slug}/`  
   5. **sections** — **price-factors**: intro «El coste…» + **3–4** named factor cards (tipología / logística / alcance — e.g. `Tabique interior`, `Redistribuir planta`; roles editorial standard; not a repeat of workAreas / entities). Bodies start with the factor itself — **no** literal «Influyen…» prefix.  
   6. **districts** (опц., пока BCN) — каркас общий, **notes уникальны** этой поверхности  
   7. Proyectos — только exact `city × service`; **≥ 2** объектов, иначе скрыть (`MIN_PROYECTOS_SECTION`)  
   8. Local cues (entities) — 2–4, разнотипные, buyer-facing  
   9. FAQ ×4 (чётное)  
   10. **Один** final CTA (без mid-CTA)
4. **Не на geo:** ProcessSection (visita→obra) — канон процесса на pillar.
5. **Баланс ролей:**  
   - `workAreas` = что делаем  
   - `sections` = когда/как в городе  
   - entities = факты, которых ещё не было в copy
6. **H2:** один strong service×city (обычно workAreas); остальные — без exact-match в каждом блоке.
7. **Entities:** `relatedServices` + `surfaces` включает `geo`; отбор через helpers (diversity типов). Нет подходящих → не выдумывать.
8. **Schema:** `buildGeoServiceJsonLd` — Service + FAQ(visible) + Breadcrumb; `areaServed` = Barcelona + Sabadell + город страницы (`areaServedForGeoPage`). Не трогать layout Org/LB.
9. **QA:** banned phrases + `copyBalanceIssues` (trust / workAreas / sections / district notes) — `lib/zonas/content-qa.ts`, тесты `zonas.test.ts`.
10. **DoD sync (§4):** hub ссылается на страницу; pillar → Áreas de Servicio → hub (не прямой geo-list); keyword cluster не дублируется хабом/pillar.

### Шаблон мысли для intro / sections

- Intro: buyer job + 1 локальный bottleneck (доступ, trámite, finca…) — не туристический клише.
- Section 1: граница с соседним leaf (montaje vs reforma; piso vs casa…).
- Section 2: logistics / materials / municipal — только если ещё не сказано в entities.

### Когда ставить `districts`

- Город с осмысленной сеткой районов + proof/логистика (сейчас: Barcelona, 10 districtes).
- **Два режима:** (A) полная сетка ×10, если notes реально различны и атрибутируемы; (B) **scenario mode** 3–5 районов с обоснованным tip + intro «покрываем 10 distritos». Не выдумывать уникальную проблему на каждый район.
- Scenario: `includeBarrios: false` в `barcelonaGeoDistricts` — списки barrios в карточках шумят; покрытие города — в intro.
- Notes = finca / stock / proof **этой** услуги — не парафраз notes хаба и не туризм; не «правдоподобная vignette» без опоры; без универсальных решений «для всего района».
- Неофициальные ярлыки (Zona Alta, Born, 22@…) — только внутри `note`, не как хаб списка.
- Без отдельных `/zonas/{city}/{barrio}/` URL.
- Эталон scenario: `/zonas/barcelona/pladur` (4 tipologías + факторы цены без € + entities trámite/residuos).
- **Default для técnicos BCN (editorial raise 2026-11-18):** scenario 3–5, не full×10. Full×10 только если notes реально различны и атрибутируемы.

---

## 2. Усиление / новый city hub

1. Intent: подрядчик в городе, не бренд всей зоны обслуживания.
2. Воронка: hero → trust → about → **каталог** leaf (`landing` + `covered`) → districts (если есть) → proyectos (≥2) → local cues → FAQ ×4 → CTA.
3. Каталог: порядок как Header / `LEAF_SERVICE_GROUP_ORDER`; montaje в técnicos **последним** (как на эталоне BCN). Под каждой услугой — **краткий teaser** (`hubServiceTeaser`): buyer-фраза + LSI, **без** топонима города в каждой карточке (город уже в H1/H2/about). Overrides = локальный *угол* (finca / trámite / landmark), не «…en {ciudad}». Не meta «Página del servicio». Teaser на **landing и covered**.
4. Entities: `surfaces: hub`; **без** retail-каталогов на хабе; **минимум 2** разнотипных на **каждом** city hub (обычно municipal + housing). Нет фактов → блок скрыт; покрытие: [`entities.md`](./entities.md) D6.
5. Districts: тот же каркас, что у geo BCN, **другие notes** (спектр работ / город, не одна leaf). Только при осмысленной сетке (сейчас: BCN).
6. Proyectos на хабе — только при **≥ 2** кейсах по municipio (`MIN_PROYECTOS_SECTION`); один объект не тянем. UI: `CityHubView` + `ProjectsTeaser`.
7. CTA → `/contacto` без `?service=`. Description **без** «sin compromiso» (chip в features). То же на geo final CTA.
8. FAQ / meta / about — **city-aware** (`hub-ui-copy` + `HubCopyCity`): «10 distritos» / ZBE только где правда. About/FAQ **без** origin-GPS («Coordinamos desde Sabadell» / «¿Desde dónde venís…?»); на Sabadell — «base aquí» как локальный факт, без FAQ про provenance.
9. **Schema:** `buildCityHubJsonLd` — CollectionPage · ItemList · FAQ(visible) · Breadcrumb; `name` = `Empresa de reformas en {ciudad}`.
10. QA banned + balance + `originCityLeakIssues` (не-Sabadell) + `hubOriginFaqIssues` + CTA dedupe; не копировать homepage. BCN ≠ Sabadell about (E4).

Фаза 1: geo-service **Barcelona + Sabadell** (full leaf).  
G5 Wave 1: точечный `landing` Montcada×4 + Barberà×2 via `GEO_SELECTIVE_LANDINGS` — не full-city.  
Остальные города = hub MVP. Малые муниципалитеты: минимум уникальности > искусственное выравнивание с BCN (см. PLAN §6) — FAQ/meta при этом честные.

---

## 3. Content QA gate (перед «готово»)

Чеклист прогона (структура + editorial). Авточасть: `content-qa.ts` + `zonas.test.ts`.

### Структура / sync

- [ ] Нет banned / meta-жаргона в публичном copy (`content-qa.ts`)
- [ ] Trust / карточки / district notes — примерно равная длина
- [ ] FAQ: 4 вопроса, интент услуга×город
- [ ] Один final CTA; geo с `?service=`, hub без
- [ ] Process не на geo; pillar-ссылка в workAreas
- [ ] Proyectos: exact match и **≥ 2**; иначе блок скрыт
- [ ] Entities: 2–4 на geo с copy; type diversity; **leaf-angle** (`relationshipByService[slug]`) buyer-facing — не канон hub; не выдумывать
- [ ] H2: один strong service×city; остальные — leaf-tint / city-only (без exact-match spam)
- [ ] `node` / `zonas.test.ts` зелёный
- [ ] Smoke URL 200; ссылки hub ↔ geo ↔ pillar на месте

### Editorial (P0–P2)

Полная планка: [`geo-editorial-standard.md`](./geo-editorial-standard.md) §8.

- [ ] **Дубли ролей:** `workAreas` ≠ парафраз `sections` (jaccard / глаз; хелпер `workAreaSectionOverlapIssues`)
- [ ] **Дубли FAQ между leaf:** ответы trámite/сроки не copy-paste (`crossPageFaqOverlapIssues`)
- [ ] **Entities KB:** eligible ≥2 для BCN geo с copy; thin bank → добить `relatedServices` / research, не маскировать
- [ ] **Entity leaf-angles:** каждый shown entity на geo имеет `relationshipByService[leaf]` (`entities-angles-barcelona.ts` / `missingEntityAngleIssues`) — не один абзац на все leaf
- [ ] **Voice:** intro с leaf-крючком; без банальностей / AI-штампов; без «Desde Sabadell» на не-Sabadell (`originCityLeakIssues`); hub FAQ без «¿Desde dónde venís?» (`hubOriginFaqIssues`)
- [ ] **SEO title:** `metaTitle` или default ~45–65 знаков (`metaTitleLengthIssues`)
- [ ] **SEO H2 workAreas:** нормальный испанский (`geoWorkAreasTitle` + `isAwkwardWorkAreasTitle`), не «Qué incluye reformas de…»
- [ ] **H2 commercial / cues:** различаются по leaf (не один шаблон на все 28)
- [ ] **Цена / districts / proof:** по editorial standard (факторы без фейковых €; full или scenario; proof по теме leaf)

---

## 4. Уроки эталонов (что не повторять как ошибку)

| Ловушка | Решение |
|---------|---------|
| Thin geo = шаблон с подменой города | Уникальная запись + минимум один из: service / location / first-party proof |
| Geo = второй pillar | workAreas кратко + CTA на pillar; процесс только на pillar |
| «Servicio en {ciudad}» в каждом H2 / FAQ | Один strong в workAreas; commercial/cues = leaf-tint; FAQ без наклейки города в каждом вопросе |
| 10 district notes = правдоподобные vignette | Scenario 3–5 с опорой ИЛИ полная сетка только если tip реален; иначе compact coverage |
| Три блока про одно и то же | Развести workAreas / sections / entities; geo ≠ сокращённый pillar |
| Entities: régimen/residuos «как факт» | Формулировки проверяемые + ссылка oficial; «contrastamos / planificamos en el alcance» |
| Mid-CTA + final CTA | Один final после FAQ |
| Related nav / process «ради полноты» | Убраны с geo как дубль |
| District notes copy-paste hub→geo | Notes per surface |
| 4× municipal entities | Diversity типов; hub ≠ магазинный справочник |
| City-fallback проектов | Exact `city × service` или скрыть |
| Один lonely proyecto в секции | Порог ≥ 2 (`MIN_PROYECTOS_SECTION`); 1 → скрыть |
| Meta в UI («matices locales», «hub de…», «Página del servicio») | Голос клиента; catalog = service teaser (`hubServiceTeaser`) |
| Origin-GPS на чужом хабе («Desde Sabadell», «¿Desde dónde…?») | City-job about/FAQ; base только на хабе Sabadell |
| «sin compromiso» в CTA description + chip | Chip only; prose без дубля |

---

## 5. Файлы при типичном E2/E3-листе

| Что | BCN | Sabadell | Wave 1 (MIR / BDV) |
|-----|-----|----------|---------------------|
| Copy geo | `geo-content-barcelona.ts` (+ tecnicos / comerciales) | `geo-content-sabadell.ts` (+ tecnicos / comerciales) | `geo-content-montcada.ts` · `geo-content-barbera.ts` |
| District notes | `barcelonaGeoDistricts` / `geo-districts-barcelona.ts` | omit или scenario tipologías в copy (без сетки ×10) | scenario tipologías в copy |
| Entity angles | `entities-angles-barcelona.ts` (+ e2) | `entities-angles-sabadell.ts` | `entities-angles-montcada-barbera.ts` |
| Entities KB | `entities-data.ts` | тот же файл, блок Sabadell | D6 + Wave1 angles |
| Tracker | [`bcn-geo-tracker.md`](./bcn-geo-tracker.md) | [`sab-geo-tracker.md`](./sab-geo-tracker.md) | [`wave1-g5-montcada-barbera.md`](./wave1-g5-montcada-barbera.md) |
| UI | `GeoServiceView.tsx` | тот же | тот же |
| Тесты | `zonas.test.ts` | тот же | тот же |

Wire: `lib/zonas/geo-content.ts` собирает все packs.  
Registry: full-city = `GEO_LANDING_CITY_SLUGS`; точечные = `GEO_SELECTIVE_LANDINGS`.  
Sabadell и далее: тот же playbook; districts — только если город даёт осмысленную сетку без выдумки.
