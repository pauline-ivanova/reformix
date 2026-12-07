# Предложения: новые лендинги + редакция существующих

**Дата:** 2026-11-30 · **утверждение scope:** 2026-12-06  
**Статус:** **B1 (Wave 2) + B2 (Wave 3) утверждены и взяты в работу** · аудит A / product-ограничения без изменений  
**Трекеры:** [`wave2-g5-terrassa-badalona.md`](./wave2-g5-terrassa-badalona.md) · [`wave3-g5-cerdanyola-sant-cugat.md`](./wave3-g5-cerdanyola-sant-cugat.md)  
**Источники:**

| Источник | Путь |
|----------|------|
| SEMrush `reformas` | `docs/seo/semrush/reformas_*_2026-11-29.csv` |
| SEMrush `reformas-integrales` | `docs/seo/semrush/reformas-integrales_all-keywords_es_2026-11-30.csv` |
| SEMrush montaje | `docs/seo/semrush/montaje-de-*_2026-11-30.csv` |
| GSC gap (3 мес.) | `docs/seo/gsc/20261129/GAP-ANALYSIS.md` |
| Proof bank | [`proof-gaps-sitewide.md`](./proof-gaps-sitewide.md) |
| Канон geo | [`PLAN.md`](./PLAN.md) · [`wave1-g5-montcada-barbera.md`](./wave1-g5-montcada-barbera.md) |

**Как читать обоснования**

- **SEMrush** = потенциал рынка (volume / KD / CPC): что *можно* ловить. Шум Madrid отфильтрован; geo на long-tail тонкий, но city-head полезен.
- **GSC** = что сайт *уже* тянет (imp / pos). Ограничено качеством, авторитетом, наличием URL — **не** полный снимок спроса.
- **SEMrush есть, GSC слаб/0** → чаще «у нас нет покрытия / силы», а не «спроса нет». Кандидат на новый pack, не отбраковка.
- **GSC сильный** → уже тянем: приоритет усиления / pack вокруг ячейки; ретро после ship.
- **Правило продукта:** новые geo только `city ∈ Áreas` + leaf из registry; **city-pack ≥2–3 leaf** (не одинокий URL на город); узкая волна, не full-matrix.
- **Proof ≠ блокер geo ship** (как Wave 1): teaser может остаться скрыт; не ждём commercial bank, чтобы открыть oficinas/pladur **внутри** уже живого city-pack. Proof остаётся P0 для **рерайта pillars** A2–A4, не для selective geo.

### Ограничения product (блокер редакции A)

Зафиксировано 2026-11-30:

| Ограничение | Следствие |
|-------------|-----------|
| **Цены на сайте не показываем** | Никаких блоков/FAQ с цифрами, «precio desde», «baratas/low cost» URL или секций «ради SEO» |
| **Commercial / usable proof работ пока нет** | Не планируем рерайт A2–A4 «под кейсы»; teaser на pillars/geo скрыт (`MIN_PROYECTOS_SECTION` ≥ 2). Не выдумывать proyectos. **Geo ship — ок без proof** |
| **Не opt ради opt** | Если угол уже на странице (FAQ/H1/секция) — не дописывать «кластерные» H2 только из SEMrush |

**Без proof разрешено:** Wave 2/3 geo ship (в т.ч. oficinas/pladur **в pack**); тонкий CTR title/meta; SAB hub «empresa»; внутренние ссылки / индекс.  
**Без proof запрещено как «усиление pillar»:** кейсы, precio, niche angles (hamburgueserías и т.п.), desmontaje/mudanzas, montaje keyword-секции.

**Критерии аудита A:** (1) страница уже закрывает угол? (2) SEMrush-потенциал vs GSC-факт (weak GSC ≠ no demand) (3) без цен / без proof — что реально можно сделать? (4) коммерческий вес Reformix (5) не opt ради opt.

---

## Резюме приоритетов

| Приоритет | Тип | Что | Зачем сейчас |
|-----------|-----|-----|--------------|
| **P0 (блокер)** | Proof bank | 2× oficinas, 2× locales; затем HORECA/hoteles | Без этого «усиление» A2–A4 = keyword-opt; GSC oficinas ~9k@62 |
| **P1** | Новые URL | **Wave 2:** Terrassa×4 + Badalona×4 (×8) | ✅ **в работе** (2026-12-06) · residential + Terrassa pladur + Badalona oficinas; ship **без** proof |
| **P2** | Тонкая правка | SAB hub «empresa» (A8); опц. CTR title oficinas/locales | Единственная редакция A без proof/цен |
| **P1** | Новые URL | **Wave 3:** Cerdanyola×4 + Sant Cugat×2 (×6) | ✅ **Cerdanyola×4 в коде** (2026-12-06) · Sant Cugat×2 в очереди — см. B2 |
| **Вне очереди** | Редакция | A1 montaje · A4 niche · A5 pladur pillar-copy · A6 SATE-copy · A7 baratas · Matadepera hub-rewrite | Уже на странице / нет цен; geo pladur — в Wave 2 Terrassa |
| **P3** | Не делать | Одинокие geo (1 URL / город без pack); Esplugues×1; montaje×город; Badia/El Prat oficinas-only; Granollers/Mataró; naves; «baratas»; `/montaje-ikea` | Lonely / вне зоны |

Wave 1 (Montcada + Barberà ×6) **уже shipped** — follow-up = proof/GSC, не повтор scope.

---

## A. Редакция существующих (без новых URL)

### A1. `/montaje-muebles-cocinas` — вне очереди

**Сейчас:** pillar есть; meta Ikea/Leroy/Obramat; GSC ~7 кликов · 1 560 imp · CTR 0.45% · pos ~35. Queries уже релевантны. В registry 1 tagged (IKEA Horta) — **teaser всё равно скрыт** (&lt; 2); usable gallery/proof по product — нет.

| Идея из SEMrush | Вердикт при ограничениях |
|-----------------|--------------------------|
| H1/title → head `montaje de muebles` | Не приоритет (opt); опц. CTR-only позже |
| FAQ/блок precio, «a domicilio precio» | **Нельзя** — цены не показываем |
| Desmontaje + remontaje | **Не делать** — mudanzas SERP |
| Секция cocina vs muebles / Leroy блок | Opt ради opt — вне очереди |
| IKEA угол + teaser proyecto | **Блокер proof** (нужен ≥2 usable) |
| Кросс «cocinas baratas…» | **Не делать** (baratas + нет цен) |

**Когда вернуться:** ≥2 usable tagged proof на montaje **или** явный CTR-only пасс (title/meta only).  
**Не делать:** `/montaje-ikea`, URL desmontaje/mudanzas, montaje×город.

---

### A2. `/reformas-oficinas` — P0 = **proof bank**, не рерайт

| Сигнал | Цифра | Вывод |
|--------|------:|-------|
| GSC Pages | ~9 431 imp · 1 click · pos ~62 | Главный «ложный gap» |
| SEMrush | 880+590 / KD9 · CPC ~5–13 | Коммерческий вес — ок |
| Proof | **0** tagged oficinas | Teaser скрыт |

**Уже на странице:** FAQ normativas / fase / plazos / garantías; feature-process. «Добавить FAQ licencias» ≈ дубль.

**Делать сейчас:** собрать 2 офисных proyectos → unlock teaser на pillar (+ ссылки с comerciales/hubs).  
**Не делать без proof:** контент-пасс pillar «под SEMrush»; блок цен.  
**Geo oficinas:** ок **внутри city-pack** (Badalona / Cerdanyola — B1/B2); teaser на geo всё равно скрыт до ≥2 tagged. Не шипим oficinas-only города (Badia / El Prat).  
**Опц. без proof:** CTR title/meta (P2).

---

### A3. `/locales-comerciales-retail` (+ BCN geo) — P0 = **proof**, рерайт вторичен

| Сигнал | Цифра |
|--------|------:|
| GSC pillar | ~1 714 imp · 4 clicks · pos ~42 |
| SEMrush | national 1300/KD9; BCN cluster 210–260 |
| Proof | **0** locales tagged |
| Title/H1 + FAQ | уже «Locales Comerciales»; normativas/actividad есть |

**Делать:** 2 retail/local proof.  
**Не делать:** keyword-секции «ради 1300 vol»; переписывать pillar вместо proof. Wave 1 locales — ждать GSC. Каннибализация pillar↔BCN — заметка, не copy-sprint.

---

### A4. `/hoteles-alojamientos`, `/restaurantes-bares` — вне очереди до proof

| URL | GSC | На странице | Proof |
|-----|-----|-------------|------:|
| hoteles | ~3 413 · 0 · ~58 | FAQ полное | 0 |
| restaurantes | ~2 958 · 0 · ~63 | FAQ seguridad alimentaria и т.д. | 0 |
| hamburgueserías | ~40–50 imp | — | — |

Рычаг = кейсы, не niche angles. **Hamburgueserías — не делать** угол сейчас. После 2 HORECA/hotel proof — снова ранг; до этого вне очереди.

---

### A5. `/pladur` — **закрыто**

На странице уже: title/H1 «Pladur y Falsos Techos»; falsos techos; techos desmontables; FAQ continuo vs desmontable; tabiques; pillar teaser **unlocked**.

Orphan ~200@46 = ранг, не отсутствие текста. Не leaf «falsos-techos». Geo pladur не трогать ради этого.

---

### A6. `/aislamiento-termico-acustico` — ignore (content)

SATE уже в карточках / материалах / FAQ. Редакционного gap нет. Proof = 0 → teaser скрыт, но это не copy-задача. Продукт «делаем ли SATE?» — отдельно. Не плодить URL.

---

### A7. Integrales + BCN/SAB — сузить

| Идея | Вердикт |
|------|---------|
| Head national 12k/KD39 | Без proof не вытянуть рерайтом |
| Ранг BCN/SAB integrales geo | Ждать + proof (pisos: 1 tagged → нужен +1) |
| «empresas… sabadell» | → **A8 SAB hub** (P2), не отдельный integrales-рерайт |
| presupuesto / low cost / baratas | **Не делать** — нет цен; «presupuesto cerrado» уже есть |
| casas → `/rehabilitacion-casas` | Teaser unlocked; не приоритет |

---

### A8. City hubs — только Sabadell «empresa»

| Hub | Вердикт |
|-----|---------|
| `/zonas/sabadell/` | **P2:** title/lead «empresa de reformas» (GSC empresa-queries; без цен/proof) |
| Matadepera / Ripollet / Esplugues / Castellar | Hub-only (не плодить leaf) — **рерайт отложить** без proof |

---

## B. Новые лендинги (geo)

### Правило city-pack (все волны)

| Правило | Следствие |
|---------|-----------|
| **≥2–3 leaf на город** (ядро: integrales / cocinas / baños; ± pladur / oficinas / locales по сигналу) | Один URL на город = **одинокий** → не шипим |
| SEMrush без GSC | Потенциал без покрытия → pack ок |
| GSC сильный leaf | Включаем в pack того же города (не откладываем «до proof») |
| **Proof ≠ gate** на geo | Teaser может быть скрыт; ship URL всё равно |
| Oficinas / pladur **alone** (город без residential pack) | Out (Badia / El Prat / lonely pladur) — не то же, что leaf внутри pack |

Эталон pack: Wave 1 Montcada×4 / Barberà×2. Wave 2+ — residential + сильные siblings (pladur / oficinas) в том же городе.

---

### B0. Wave 1 — уже сделано

6 URL Montcada/Barberà — [`wave1-g5-montcada-barbera.md`](./wave1-g5-montcada-barbera.md).  
**Follow-up:** tagged proof (≥2 на city×service для teaser); GSC после индексации. **Не блокер** для планирования Wave 2.  
*Исторически Wave 1 без oficinas — решение 2026-11-29; для Wave 2/3 oficinas **в pack** разрешены без proof-gate.*

---

### B1. Wave 2 — Terrassa ×4 + Badalona ×4

**Статус:** ✅ **утверждено · в работе** (2026-12-06) · трекер [`wave2-g5-terrassa-badalona.md`](./wave2-g5-terrassa-badalona.md)  
**Логика сигналов:** SEMrush = city demand / низкий KD (потенциал). GSC слаб/0 на residential → **нет geo-покрытия**, не «спроса нет». GSC сильный на pladur Terrassa / (слабо) oficinas — берём **в pack**, не separately.  
**Паттерн:** `GEO_SELECTIVE_LANDINGS`, unique copy, city-pack, без full-matrix.  
**Proof:** не блокер ship (в т.ч. oficinas/pladur).  
**Ретро:** GSC после индексации — открылся ли потенциал.

#### Terrassa (pack ×4)

| # | URL | SEMrush (ориент.) | GSC 3 мес. (ориент.) | Чтение |
|---|-----|-------------------|----------------------|--------|
| 1 | `/zonas/terrassa/reformas-integrales-pisos/` | ~320/KD8; city Σ ~1.2k–2.9k | ~17 imp | Потенциал без покрытия |
| 2 | `/zonas/terrassa/reformas-cocinas/` | cluster ~580 avgKD~4 | ~2 imp | То же |
| 3 | `/zonas/terrassa/reformas-banos/` | ~290 avgKD~5 | ~67@71 | Слабый pull; pack |
| 4 | `/zonas/terrassa/pladur/` | — | **~126@62** | Уже тянем; sibling pack (не lonely) |

Terrassa oficinas (~88@49) — пока не в Wave 2 (слабее pladur; при ретро можно +1). Не блокер proof — просто приоритет pladur выше.

#### Badalona (pack ×4)

| # | URL | SEMrush (ориент.) | GSC 3 мес. (ориент.) | Чтение |
|---|-----|-------------------|----------------------|--------|
| 5 | `/zonas/badalona/reformas-integrales-pisos/` | 320+260, KD8–15 | ~3 imp | Потенциал без покрытия |
| 6 | `/zonas/badalona/reformas-cocinas/` | ~420 avgKD~5 | ~10 imp | То же |
| 7 | `/zonas/badalona/reformas-banos/` | слабее cocinas, KD низкий | ~0 | Sibling residential |
| 8 | `/zonas/badalona/reformas-oficinas/` | metro demand | ~7 (слаб) | Город перспективный; oficinas в pack, не alone; proof ≠ gate |

**Почему не montaje×город:** geo vol ничтожен; A1 pillar **вне очереди**.  
**Почему не Badia / El Prat oficinas-only:** одинокий oficinas-город — out (нет residential pack).

**DoD:** registry `landing` · unique packs · entities light · hub links · sitemap · `zonas.test` · proof не блокер · **8 URL = 2 city-packs**.

---

### B2. Wave 3 — Cerdanyola ×4 + Sant Cugat ×2

**Статус:** ✅ **в работе** (2026-12-06) · Cerdanyola×4 в коде · Sant Cugat×2 в очереди · трекер [`wave3-g5-cerdanyola-sant-cugat.md`](./wave3-g5-cerdanyola-sant-cugat.md)  
Города с уже видимым GSC-pull. Ship = **city-pack** (oficinas внутри pack — ок без proof).

#### Cerdanyola del Vallès (pack ×4)

| # | URL | SEMrush (ориент.) | GSC (ориент.) | Заметка |
|---|-----|-------------------|---------------|---------|
| 1 | `/zonas/cerdanyola-del-valles/reformas-banos/` | ~110–180 | ~50@77 | Residential |
| 2 | `/zonas/cerdanyola-del-valles/reformas-cocinas/` | ~140–230 | ~35@81 | Sibling |
| 3 | `/zonas/cerdanyola-del-valles/reformas-integrales-pisos/` | — | ~48@61 | Закрывает residential |
| 4 | `/zonas/cerdanyola-del-valles/reformas-oficinas/` | — | **~235@37** | Сильнейшая ячейка города; **в pack**, proof ≠ gate |

#### Sant Cugat del Vallès (pack ×2)

| # | URL | SEMrush (ориент.) | GSC (ориент.) | Заметка |
|---|-----|-------------------|---------------|---------|
| 5 | `/zonas/sant-cugat-del-valles/reformas-integrales-pisos/` | 480+320, KD17–18 | ~96@59 | Не alone |
| 6 | `/zonas/sant-cugat-del-valles/reformas-banos/` | — | ~52@65 | Пара; cocinas ~0 → не форсить 3-й |

**Out Wave 3:** Esplugues × integrales only — одинокий → hub-only.

---

### B3. Не предлагаются

| Идея | Почему нет |
|------|------------|
| **Одинокий** geo (1 URL на город) | Нет pack |
| Esplugues × integrales only | Одинокий → hub-only |
| Badia / El Prat / Sant Just **oficinas-only** | Одинокий oficinas-город (нет residential pack) |
| Full geo × 28 leaf | Selective; thin risk |
| Montaje × город (кроме BCN) | Geo слаб; mudanzas |
| Granollers / Mataró / … | Вне Áreas |
| Comarca Vallès hub | ADR отдельно |
| Naves industriales | Оффер не подтверждён |
| URL «baratas / low cost» | Нет цен + бренд |
| `/montaje-ikea` | Brand SERP; не угол без usable proof на pillar |
| Farmacias / hamburgueserías leaf | Niche; угол на pillar **не делать** без proof |

---

## C. Порядок работ

```
1) Proof bank: 2× oficinas + 2× locales  →  затем HORECA/hoteles
   (unlock teaser / рерайт A2–A4; НЕ gate на geo ship)
2) ✅ Wave 2 scope (B1) утверждён 2026-12-06 → registry + content
   (параллельно с 1; proof не блокер; city-pack обязателен)
3) P2 без proof: SAB hub «empresa»; опц. CTR title oficinas/locales
4) ✅ Wave 3 scope (B2) утверждён 2026-12-06 → после ship Wave 2
   (Cerdanyola×4 + Sant Cugat×2; ретро GSC желателен, не блокер старта планирования)
—) Вне очереди: A1 · A4 niche · A5 pillar-copy · A6 · A7 baratas · Matadepera
   · одинокие geo · Esplugues×1 · oficinas-only города (Badia/El Prat)
—) После proof: teaser на pillar/geo; тонкая перелинковка, не «новые кластерные секции»
```

---

## D. Критерии утверждения Wave 2 / Wave 3

1. [x] Список URL из B1: **8 ячеек** = Terrassa×4 (incl. pladur) + Badalona×4 (incl. oficinas) — ✅ 2026-12-06
2. [x] City-pack: нет одиноких URL; Esplugues / Badia oficinas-only — out
3. [x] Montaje geo out; oficinas **в pack** — in (proof ≠ gate)
4. [x] Сигналы: SEMrush = потенциал; слабый GSC ≠ veto; сильный GSC leaf → в pack
5. [x] Proof желателен для teaser, **не** блокер ship; commercial bank — отдельный трек (pillars)
6. [ ] Pack-файлы по образцу `geo-content-montcada.ts` *(исполнение)*
7. [x] На новых geo **не** обещаем цены и **не** инвентим proyectos
8. [x] Wave 3 scope (B2): Cerdanyola×4 + Sant Cugat×2 — ✅ 2026-12-06

Трекеры: [`wave2-g5-terrassa-badalona.md`](./wave2-g5-terrassa-badalona.md) · [`wave3-g5-cerdanyola-sant-cugat.md`](./wave3-g5-cerdanyola-sant-cugat.md) · строка в [`PLAN.md`](./PLAN.md) §G5 / журнал.

---

## E. Связь с GAP-ANALYSIS

| GAP 2026-11-29 | Исполнение |
|----------------|------------|
| P0 oficinas/hoteles/restaurantes | Pillar → **proof bank** (рерайт); geo oficinas **в pack** — Wave 2/3 |
| P0 pladur falsos techos | Pillar **закрыто**; Terrassa×pladur → Wave 2 pack |
| P1 geo Montcada/Barberà | Wave 1 done |
| Следующие geo | Wave 2 = Terrassa×4 + Badalona×4; Wave 3 = Cerdanyola×4 + Sant Cugat×2 |
| Terrassa×pladur | **In** Wave 2 (sibling residential, не alone) |
| Cerdanyola/Badalona oficinas | **In** packs Wave 3 / Wave 2; proof ≠ gate |
| Badia/El Prat oficinas-only | Out (lonely) |
| SATE orphan | Контент есть; proof/product отдельно |
| Naves | B3 |

Ограничения: **цены не публикуем**; **не инвентим proyectos**; **одинокие geo не плодим**; **proof не блокер geo ship**.
