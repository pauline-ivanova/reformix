# G5 Wave 1 — сильные гео: Montcada + Barberà (+ locales)

**Статус:** утверждено 2026-11-29 (решение по GSC `docs/seo/gsc/20261129`)  
**Стратегия:** углубить сильные города, **не** плодить одинокие oficinas×город.  
**Эталон сборки:** [`playbook-geo.md`](./playbook-geo.md) · [`geo-editorial-standard.md`](./geo-editorial-standard.md)  
**Источник спроса:** Imp>100 + Pos<50 (и locales при Imp>~50 Pos<50)

---

## Scope (6 geo-service)

Сейчас в матрице: `covered`. Цель волны: `landing` + unique copy.

### Montcada i Reixac

| # | URL | GSC (≈) | Priority |
|---|-----|--------:|----------|
| 1 | `/zonas/montcada-i-reixac/reformas-banos/` | 420 imp · pos 42 | P0 |
| 2 | `/zonas/montcada-i-reixac/reformas-cocinas/` | 186 · 47 | P0 |
| 3 | `/zonas/montcada-i-reixac/reformas-integrales-pisos/` | 198 · 49 | P0 |
| 4 | `/zonas/montcada-i-reixac/locales-comerciales-retail/` | 88 · 47 | P1 (locales) |

### Barberà del Vallès

| # | URL | GSC (≈) | Priority |
|---|-----|--------:|----------|
| 5 | `/zonas/barbera-del-valles/reformas-banos/` | 337 · 45 | P0 |
| 6 | `/zonas/barbera-del-valles/locales-comerciales-retail/` | 96 · 48 | P1 (locales) |

### Явно out of scope этой волны

- Oficinas в Montcada / Barberà / Badia / Cerdanyola / Sant Just / Sant Joan / El Prat — **не открываем** (нет commercial proof; одинокие geo не плодим).
- Comarca-лендинги Vallès — не нужны (pillar уже с Vallès Occidental).
- Полная матрица 28 leaf × город — нет; только строки выше.

---

## План работ (чеклист)

### 0. Registry / каркас

- [x] Точечные ячейки через `GEO_SELECTIVE_LANDINGS` (не full-city) → `landing` · `lib/zonas/cities.ts` + `matrix.ts`
- [x] Остальные leaf этих городов остаются `covered` (хаб → pillar)
- [x] Хабы Montcada / Barberà: ссылки на новые geo вместо pillar для этих 6 (`getHubServiceLinks`)
- [x] Sitemap `/zonas/**` подхватывает новые URL (`getAllLandingCells`)
- [x] Тесты матрицы / derived (`zonas.test.ts` PASS 2026-11-29)

### 1. Entities (light → publishable)

- [x] Montcada: leaf-angles baños / cocinas / integrales / locales · `entities-angles-montcada-barbera.ts`
- [x] Barberà: leaf-angles baños / locales
- [x] Waste L3: `mir-deixalleria-municipal` + `bdv-deixalleria-municipal` (oficial URLs 2026-11-29)
- [x] Не выдумывать retail; first-party только при реальных проектах (0 proyectos tagged)

### 2. Контент geo (unique copy)

Порядок: **baños Montcada → baños Barberà → cocinas Montcada → integrales Montcada → locales Montcada → locales Barberà**.

- [x] Packs: `geo-content-montcada.ts` (4) + `geo-content-barbera.ts` (2)
- [x] QA: playbook + `content-qa` / editorial standard · `zonas.test.ts`
- [x] Editorial raise 2026-11-29: срезаны дубли código/núcleo/comunicación; WA MIR≠BDV; districts без шаблона; 3ª entity waste
- [x] Voice polish 2026-11-30: sectionsIntro diversificados; menos telegraph/meta; sin «planning»; FAQ trámite buyer-facing
- [x] Tracker: этот файл (§0–2 закрыты 2026-11-29)

### 3. Proof / proyectos (параллельно контенту)

См. §«Где нужны примеры объектов» ниже (только Wave 1).  
**Сайт целиком** (pillars / BCN / SAB / hubs): [`proof-gaps-sitewide.md`](./proof-gaps-sitewide.md).  
Geo **можно шипить без teaser** (как SAB), но teaser ≥2 `city×service` — отдельный DoD на unlock.  
**Статус:** teaser скрыт (0 tagged proyectos) — не блокер ship.

### 4. Запуск

- [x] Smoke URL + CTA `?service=` (6 geo 200 + hubs 200; CTA leaf match) — 2026-11-29 localhost:3000
- [x] Quality gate PASS 2026-11-30: `zonas.test.ts` + Wave1 structural/editorial QG + smoke×6+hubs+pillars; proof teaser still deferred (0 tagged)
- [ ] GSC: indexation / query→URL после индексации
- [x] Ретро → Wave 2: Terrassa×4 + Badalona×4 **утверждён · в работе** (2026-12-06) — [`wave2-g5-terrassa-badalona.md`](./wave2-g5-terrassa-badalona.md); Wave 3 scope — [`wave3-g5-cerdanyola-sant-cugat.md`](./wave3-g5-cerdanyola-sant-cugat.md)

---

## Где нужны примеры объектов

Правило сайта: блок Proyectos на geo/hub только при **≥ 2** proyectos с точным `municipioSlug` (+ для geo ещё `serviceSlugs` содержит leaf).  
Сейчас: **0** proyectos с `municipioSlug=montcada-i-reixac` или `barbera-del-valles`.

### На каждый geo Wave 1 (для unlock teaser)

| Geo URL | Нужно кейсов (≥2) | Тема объекта | Сейчас |
|---------|-------------------|--------------|--------|
| `/zonas/montcada-i-reixac/reformas-banos/` | ≥2 | baño в Montcada | 0 |
| `/zonas/montcada-i-reixac/reformas-cocinas/` | ≥2 | cocina в Montcada | 0 |
| `/zonas/montcada-i-reixac/reformas-integrales-pisos/` | ≥2 | integral piso в Montcada | 0 |
| `/zonas/montcada-i-reixac/locales-comerciales-retail/` | ≥2 | local/tienda/retail в Montcada | 0 |
| `/zonas/barbera-del-valles/reformas-banos/` | ≥2 | baño в Barberà del Vallès | 0 |
| `/zonas/barbera-del-valles/locales-comerciales-retail/` | ≥2 | local/tienda в Barberà | 0 |

### На хабы городов (teaser хаба)

| Hub | Нужно | Сейчас |
|-----|-------|--------|
| `/zonas/montcada-i-reixac/` | ≥2 любых proyectos с `municipioSlug=montcada-i-reixac` | 0 |
| `/zonas/barbera-del-valles/` | ≥2 с `municipioSlug=barbera-del-valles` | 0 |

### Практичный минимум сбора (не 12 разных объектов)

Один объект часто закрывает несколько `serviceSlugs`:

| Приоритет | Что снять / оформить | Закрывает |
|-----------|----------------------|-----------|
| 1 | **2× baño** Montcada | geo baños Montcada + вклад в hub |
| 2 | **2× baño** Barberà | geo baños Barberà + hub |
| 3 | **1× cocina** + **1× integral** (или 2 integral с cocina/baño в tags) Montcada | cocinas + integrales + hub |
| 4 | **2× local/retail** (можно 1 Montcada + 1 Barberà как старт; для teaser на каждом geo всё равно нужно ≥2 **в том же городе**) | locales geo |

**Честный минимум для unlock всех 6 geo teaser:**  
- Montcada: 2 baños + 2 cocinas-or-tagged + 2 integrales-or-tagged + 2 locales = до 8, **или** меньше, если одни и те же obras несут несколько `serviceSlugs` и набирается ≥2 на leaf.  
- Barberà: 2 baños + 2 locales.

**Не путать:** проект «Creu de Barberà, Sabadell» → `municipioSlug=sabadell`, **не** Barberà del Vallès.

### Out of scope proof этой волны

- Oficinas / hoteles / HORECA — отдельные кейсы, не блокер Wave 1.  
- Terrassa / Castelldefels / BCN / SAB кейсы **не** подставлять на Montcada/Barberà geo (city-fallback запрещён).

---

## Связь с PLAN

Закрывает решение **G5** в [`PLAN.md`](./PLAN.md): следующая волна после BCN+Sabadell = точечный `landing` Montcada + Barberà (6 URL), не full-city matrix.
