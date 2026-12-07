# Где на сайте не хватает примеров объектов (proof)

**Правило:** блок Proyectos показывается только при **≥ 2** подходящих tagged proyectos (`MIN_PROYECTOS_SECTION`).  
**Банк сейчас:** **13** proyectos (Castelldefels×6, BCN×3, Sabadell×1, Terrassa×1, Cornellà×1, Vilanova×1).  
**Обновлено:** 2026-12-06 · после пачки `docs/proyectos-drafts/20261206/` · скрипт `_proof-gap-sitewide.py`  
**Product:** usable commercial proof пока нет; цены не публикуем. Редакция oficinas/locales/HORECA **не заменяет** этот банк — см. [`proposals-semrush-gsc-2026-11-30.md`](./proposals-semrush-gsc-2026-11-30.md).

Смысл списка: не «все URL сайта», а места, где teaser **скрыт**, хотя страница уже (или скоро) индексируется.

---

## 0. Уже открыт teaser (для ориентира)

| Где | Count | URL |
|-----|------:|-----|
| Hub | 6 | `/zonas/castelldefels/` |
| Hub | 3 | `/zonas/barcelona/` |
| Geo | 2 | `/zonas/barcelona/pladur/` *(единственный unlocked geo teaser)* |
| Pillar ≥2 | | `/reformas-banos/`, `/fontaneria/`, `/albanileria/`, `/reformas-cocinas/`, `/rehabilitacion-casas/`, `/alicatado/`, `/pladur/`, `/pintura-interior/`, `/electricidad/`, `/carpinteria/`, `/montaje-muebles-cocinas/` *(NEW ≥2)*, `/reformas-integrales-pisos/` *(NEW ≥2)* |

**Что дала пачка 2026-12-06:** +3 Castelldefels (alicatado×2 + fachada), +1 Cornellà (cocina/montaje/…), +1 Vilanova (integral + baño/cocina/…). Открыли pillar teaser для **montaje** и **integrales pisos**. Commercial / Montcada / Barberà / Sabadell — без изменений.

---

## 1. Service pillars — teaser скрыт (приоритет по бизнесу / GSC)

Нужно **≥2 proyectos с этим `serviceSlug`** (город любой).

### P0 — коммерческие + сильный GSC, сейчас 0

| Pillar | Сейчас | Нужно минимум |
|--------|-------:|---------------|
| `/reformas-oficinas/` | 0 | 2 офисных объекта |
| `/locales-comerciales-retail/` | 0 | 2 local/tienda/retail |
| `/restaurantes-bares/` | 0 | 2 HORECA |
| `/hoteles-alojamientos/` | 0 | 2 hotel/alojamiento |
| `/clinicas-centros-sanitarios/` | 0 | 2 clínica/centro |
| `/gimnasios-centros-deportivos/` | 0 | 2 gimnasio *(страница уже лучше ранжируется)* |
| `/aislamiento-termico-acustico/` | 0 | 2 |
| `/impermeabilizaciones/` | 0 | 2 |
| `/calefaccion-climatizacion/` | 0 | 2 |
| `/interiorismo-colaboracion/` | 0 | 2 |
| `/reformas-recibidores/` | 0 | 2 |

### P1 — есть 1, нужен +1 чтобы открыть pillar teaser

| Pillar | Сейчас | Что уже есть |
|--------|-------:|--------------|
| `/reformas-salones/` | 1 | papel Sant Gervasi |
| `/reformas-habitaciones/` | 1 | papel Sant Gervasi |
| `/reformas-terrazas-balcones/` | 1 | Terrassa (в tags) |
| `/ventanas/` | 1 | Terrassa |
| `/instalacion-papel-pintado/` | 1 | Sant Gervasi |

---

## 2. Geo BCN — teaser скрыт (BCN 27/28 hidden)

Нужно **≥2** с `municipioSlug=barcelona` **и** leaf в `serviceSlugs`.

### Почти открыты (есть 1 → нужен ещё 1 такой же leaf в BCN)

| Geo | Сейчас |
|-----|-------:|
| `/zonas/barcelona/reformas-banos/` | 1 (Vallcarca) |
| `/zonas/barcelona/reformas-cocinas/` | 1 (IKEA Horta) |
| `/zonas/barcelona/montaje-muebles-cocinas/` | 1 |
| `/zonas/barcelona/alicatado/` | 1 |
| `/zonas/barcelona/fontaneria/` | 1 |
| `/zonas/barcelona/carpinteria/` | 1 |
| `/zonas/barcelona/reformas-salones/` | 1 |
| `/zonas/barcelona/reformas-habitaciones/` | 1 |
| `/zonas/barcelona/instalacion-papel-pintado/` | 1 |

### Ноль в BCN (нужно ≥2 с нуля)

Все commercial + большинство técnicos/estancia без кейса в городе, в т.ч.:

`reformas-integrales-pisos`, `rehabilitacion-casas`, `interiorismo-colaboracion`, `reformas-terrazas-balcones`, `reformas-recibidores`, `ventanas`, `pintura-interior`, `aislamiento-termico-acustico`, `electricidad`, `calefaccion-climatizacion`, `albanileria`, `impermeabilizaciones`, **`reformas-oficinas`**, **`locales-comerciales-retail`**, **`restaurantes-bares`**, **`clinicas-centros-sanitarios`**, **`gimnasios-centros-deportivos`**, **`hoteles-alojamientos`**

---

## 3. Geo Sabadell — все 28 teaser скрыты

Банк: **1** proyecto (baño Creu de Barberà).

| Ситуация | Leaves |
|----------|--------|
| Есть 1 (нужен +1 в Sabadell) | `reformas-banos`, `alicatado`, `pintura-interior`, `fontaneria`, `electricidad` |
| Ноль | остальные 23, включая все comerciales |

**Hub** `/zonas/sabadell/`: 1 proyecto → нужен **+1 любой** Sabadell, чтобы открыть hub teaser.

---

## 4. City hubs — teaser скрыт / почти

| Hub | Сейчас | Действие |
|-----|-------:|----------|
| `/zonas/sabadell/` | 1 | +1 Sabadell |
| `/zonas/terrassa/` | 1 | +1 Terrassa |
| `/zonas/cornella-de-llobregat/` | 1 | +1 Cornellà *(NEW)* |
| `/zonas/vilanova-i-la-geltru/` | 1 | +1 Vilanova *(NEW)* |
| Остальные hubs (Montcada, Barberà, Badalona, Cerdanyola, Sant Cugat, …) | 0 | нужны ≥2 на город для hub teaser |

Для Wave 1 см. также Montcada / Barberà в [`wave1-g5-montcada-barbera.md`](./wave1-g5-montcada-barbera.md) — tagged proof всё ещё **0**.

---

## 5. Практичный порядок сбора (сайт целиком)

Не пытаться закрыть все 56 geo сразу. Очередь с учётом GSC + отсутствия commercial proof:

1. **Commercial bank (P0):** 2× oficinas + 2× locales → unlock pillar teasers A2/A3 (GSC oficinas ~9k@62). Затем HORECA/hoteles.  
2. **Wave 1 Montcada/Barberà** — tagged под 6 geo (teaser всё ещё 0).  
3. **+1 Sabadell** (любой) → unlock hub SAB.  
4. **+1 Terrassa** → unlock hub Terrassa (и задел Wave 2).  
5. **+1 BCN** под почти-открытые leaf (baño / cocina / montaje / …).  
6. Остальные hubs/geo — по мере first-party, без инвента.

Один объект с несколькими `serviceSlugs` закрывает несколько pillar ячеек, но **geo teaser** считает только exact `city × service`.  
**Не делать вместо сбора:** рерайт commercial pillars, блоки precio, niche angles «ради orphan».
