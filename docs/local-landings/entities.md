# Local Entities — шаблон и база

Источник правды в коде: `lib/zonas/entities-data.ts` + `entities-data-d6.ts` (+ helpers `entities.ts`, типы в `types.ts`).  
Этот файл — карточка-шаблон, правила публикации и человекочитаемый индекс (фаза D).

Связано: [`PLAN.md`](./PLAN.md) §2 · [`content-rules.md`](./content-rules.md) · отбор на страницу: [`playbook-geo.md`](./playbook-geo.md) §1–2.

## Шаблон карточки (D1)

Каждая сущность в registry:

| Поле | Обязательно | Описание |
|------|-------------|----------|
| `id` | да | Стабильный kebab-id, уникальный (`bcn-ikea-gran-via`) |
| `name` | да | Публичное имя для UI |
| `type` | да | Один из 13 типов (см. ниже) |
| `citySlug` | почти всегда | Slug из `cities.ts`; опускать только для region-wide |
| `relatedServices` | да | Leaf-slug[] — иначе в контент не идёт |
| `relationship` | да | Канон / hub: зачем заказчику Reformix (city-wide), не реклама точки |
| `relationshipByService` | для geo | Leaf-angle: `Record<leafSlug, blurb>` — **обязателен** для каждого leaf, где entity реально показывается на geo с unique copy |
| `source` | да | URL или ссылка на проверяемый источник |
| `verifiedAt` | да | `YYYY-MM-DD` последней проверки факта |
| `surfaces` | нет | `hub` / `geo` (D5). Omit = только `geo` |
| `url` | нет | Публичный URL сущности (магазин, trámit, proyecto) |
| `notes` | нет | Редакционные пометки (не для UI по умолчанию) |

### Типы (`LocalEntityType`)

| # | type | Примеры |
|---|------|---------|
| 1 | `furniture-retail` | IKEA, JYSK, Conforama |
| 2 | `diy-hypermarket` | Leroy Merlin, BAUHAUS, Obramat |
| 3 | `specialty-supplier` | cerámica, parquet, pladur, cristalería |
| 4 | `showroom` | cocinas, baños, armarios |
| 5 | `workshop` | carpinterías, marmolistas |
| 6 | `municipal` | ayuntamiento, urbanismo, eObres |
| 7 | `permits-rules` | obras, ruido, contenedores |
| 8 | `housing-stock` | типы жилья, ограничения community |
| 9 | `neighborhood` | barrios, urbanizaciones |
| 10 | `logistics` | parking obra, C&C, ZBE |
| 11 | `waste-reuse` | puntos verdes, deixalleries |
| 12 | `pro-ecosystem` | arquitectos, interioristas, adm. fincas |
| 13 | `first-party` | proyectos / отзывы Reformix |

### Правила публикации

- Без полного набора обязательных полей → `isPublishableEntity` = false → на страницы не попадает.
- На hub / geo-service — **2–4** релевантных (derived уже режет лимит).
- **Type diversity:** не 4× одного типа (напр. только trámite); helpers диверсифицируют municipal → housing → permits/ruido → waste…
- **Hub:** текст = `relationship` (city-wide).  
- **Geo:** текст = `relationshipByService[leaf]` (обязательный angle) → иначе canonical fallback, но QG падает на BCN pages с copy (`missingEntityAngleIssues` / `hasEntityAngleForService`).  
- Кейсы `/proyectos` — ок.  
- BCN angles: `lib/zonas/entities-angles-barcelona.ts` (merge в `entities-data.ts`).
- Hub ≠ справочник магазинов; geo-service ≠ копия хаба.
- Физический адрес может быть в соседнем municipio (напр. IKEA Gran Via в L'Hospitalet) — тогда `citySlug` = город **страницы**, в `notes`/`relationship` указать фактическую локацию.
- Не утверждать «магазин не делает монтаж» без проверки.
- Нет подходящих entities → не выдумывать; uniqueness через finca / логистику / first-party (см. playbook).

### Редакционный отбор (D5)

Не всё из базы обязано на URL. Механика в коде:

- `surfaces: ['hub', 'geo']` — может на хаб и на geo (municipal, rules, housing, logistics, first-party…)
- `surfaces: ['geo']` или omit — только geo-service (retail / diy catalogs)
- Hub: `getEntitiesForCity` → только `hub`, лимит 4
- Geo: `getEntitiesForCityService` → `geo` + `relatedServices`, лимит 4
- **Montaje:** приоритет **2× furniture-retail** + logistics/waste (не 1× IKEA + 3 city facts)

Критерии при проставлении `surfaces`:

1. Связь с primary intent страницы  
2. Практическая польза до/во время/после заказа  
3. Подтверждённый `source`  
4. Не дублирует соседнюю сущность того же типа без новой пользы  
5. Hub ≠ справочник магазинов  

---

## Индекс research (зеркало registry)

Статусы: `in-code` = в `LOCAL_ENTITIES` · `candidate` = найдено, ещё не в коде · `skip` = отвергнуто.

### Barcelona (`barcelona`) — core

| id | type | relatedServices (кратко) | Status |
|----|------|--------------------------|--------|
| `bcn-ajuntament-eobres` | municipal | integrales, cocinas, baños, casas, interiorismo, terrazas | in-code |
| `bcn-regimen-obras` | permits-rules | integrales, estancias, casas, interiorismo | in-code |
| `bcn-horarios-ruido-obras` | permits-rules | integrales, albañilería, baños, salones, recibidores | in-code |
| `bcn-zbe-rondas` | logistics | montaje, integrales, albañilería | in-code |
| `bcn-puntos-verdes-zona` | waste-reuse | montaje, integrales, pladur, albañilería | in-code |
| `bcn-housing-eixample` | housing-stock | integrales, estancias, fontanería, interiorismo, casas | in-code |
| `bcn-barrio-sant-gervasi` | neighborhood | papel pintado, habitaciones, pladur | in-code |
| `bcn-ikea-gran-via` | furniture-retail | montaje, cocinas | in-code |
| `bcn-conforama-badalona` | furniture-retail | montaje, cocinas | in-code |
| `bcn-conforama-sant-boi` | furniture-retail | montaje, cocinas | in-code |
| `bcn-leroy-merlin-urban` | diy-hypermarket | pintura, alicatado, baños, pladur, salones, recibidores | in-code |
| `bcn-bauhaus-zona-franca` | diy-hypermarket | pintura, alicatado, albañilería, carpintería | in-code |
| `fp-papel-pintado-sant-gervasi` | first-party | papel pintado, pladur, habitaciones | in-code |
| `bcn-pro-interioristas` | pro-ecosystem | interiorismo, integrales | in-code |
| `bcn-eactivitats` | municipal | 6 comerciales | in-code · geo (2026-11-21) |
| `bcn-housing-unifamiliar` | housing-stock | casas, terrazas, impermeabilizaciones, ventanas, clima, aislamiento | in-code · geo (2026-11-21) |
| `bcn-porcelanosa-diagonal` | showroom | alicatado, baños, cocinas | in-code · geo (2026-11-21) |

### Sabadell (`sabadell`) — core (E3 Wave 0)

| id | type | relatedServices (кратко) | Status |
|----|------|--------------------------|--------|
| `sab-ajuntament-comunicacio-obres` | municipal | casi todos leaf obra (no montaje) | in-code + angles |
| `sab-horarios-ruido-obras` | permits-rules | integrales, estancia ruidosa, técnicos, comerciales | in-code + angles |
| `sab-punts-blaus` | waste-reuse | montaje, integrales, baños/cocinas, pladur*, técnicos | in-code + angles |
| `sab-sede-logistics` | logistics | montaje, integrales, técnicos clave, oficinas/retail | in-code + angles |
| `sab-ikea` | furniture-retail | montaje, cocinas | in-code + angles |
| `sab-conforama` | furniture-retail | montaje, cocinas | in-code + angles · URL Via |
| `sab-leroy-merlin` | diy-hypermarket | montaje, cocinas/baños, pintura, alicatado, pladur… | in-code + angles |
| `sab-housing-valles` | housing-stock | integrales, estancia, técnicos clave, papel… | in-code + angles |
| `sab-comunicacio-activitat` | municipal | 6 comerciales | in-code · geo (2026-11-21) |

Angles: [`lib/zonas/entities-angles-sabadell.ts`](../../lib/zonas/entities-angles-sabadell.ts).  
\* Punts Blaus **no** admiten pladur — angle lo dice explícitamente.  
Strip raise 2026-11-21: comerciales → actividad municipal (no obras); técnicos → housing/DIY rotation; BCN showroom + unifamiliar + eActivitats.

### D4 — облегчённые хабы (до D6) + hub Condiciones raise 2026-11-21

| Город | Entities | Status |
|-------|----------|--------|
| Badalona | IKEA Montigalà (**geo**) + assabentat (hub+geo) + **housing trama** (hub+geo) | in-code · hub ≥2 |
| L'Hospitalet | IKEA Gran Via (**geo**) + comunicación previa (hub+geo) + **housing trama densa** (hub+geo) | in-code · hub ≥2 |
| Terrassa | CMOB comunicació prèvia (hub+geo) + **housing Vallès** (hub+geo) | in-code · hub ≥2 |
| Castelldefels | first-party fachada + **comunicació prèvia** (hub+geo) | in-code |

### D6 — light municipal для всех остальных (in-code)

Файл: `lib/zonas/entities-data-d6.ts`. Минимум **1 municipal** на municipio; housing только где tipología отличима и проверяема.

#### AMB

| id | citySlug | type | Status |
|----|----------|------|--------|
| `scg-comunicacio-obres-interior` | `santa-coloma-de-gramenet` | municipal | in-code |
| `cor-comunicacio-obres-menors` | `cornella-de-llobregat` | municipal | in-code |
| `esp-comunicacio-obres-minimes` | `esplugues-de-llobregat` | municipal | in-code |
| `sjd-comunicacio-previa-obres` | `sant-just-desvern` | municipal | in-code |
| `sjdespi-comunicacio-obres` | `sant-joan-despi` | municipal | in-code |
| `sboi-llicencies-obres` | `sant-boi-de-llobregat` | municipal | in-code |
| `prat-assabentat-obres` | `el-prat-de-llobregat` | municipal | in-code |
| `prat-housing-trama` | `el-prat-de-llobregat` | housing-stock | in-code |
| `vil-comunicacio-obres-exemptes` | `viladecans` | municipal | in-code |
| `gava-assabentat-obres` | `gava` | municipal | in-code |
| `cas-comunicacio-previa-obres` | `castelldefels` | municipal | in-code |
| `sabesos-comunicacio-obres` | `sant-adria-de-besos` | municipal | in-code |
| `mir-comunicacio-obres-usos` | `montcada-i-reixac` | municipal | in-code |

#### Vallès Occidental

| id | citySlug | type | Status |
|----|----------|------|--------|
| `scv-assessor-tramits-obres` | `sant-cugat-del-valles` | municipal | in-code |
| `scv-housing-urbanitzacions` | `sant-cugat-del-valles` | housing-stock | in-code |
| `scv-deixalleria-can-calopa` | `sant-cugat-del-valles` | waste-reuse | in-code |
| `cer-comunicacio-simplificada` | `cerdanyola-del-valles` | municipal | in-code |
| `cer-housing-mixto` | `cerdanyola-del-valles` | housing-stock | in-code |
| `cer-deixalleria-municipal` | `cerdanyola-del-valles` | waste-reuse | in-code (Wave 3) |
| `rip-comunicacio-obres-model-a` | `ripollet` | municipal | in-code |
| `bdv-comunicacio-previa-obres` | `barbera-del-valles` | municipal | in-code |
| `sqv-comunicacio-manteniment-interior` | `sant-quirze-del-valles` | municipal | in-code |
| `badia-assabentat-obres` | `badia-del-valles` | municipal | in-code |
| `badia-housing-poligono` | `badia-del-valles` | housing-stock | in-code |
| `cdv-comunicacio-previa-obres` | `castellar-del-valles` | municipal | in-code |
| `sent-comunicacions-previes` | `sentmenat` | municipal | in-code |
| `spm-comunicacio-previa-obres` | `santa-perpetua-de-mogoda` | municipal | in-code |
| `pol-ordenanca-comunicacio-obres` | `polinya` | municipal | in-code |
| `psp-comunicacio-sense-tecnic` | `palau-solita-i-plegamans` | municipal | in-code |
| `rel-comunicat-obres` | `rellinars` | municipal | in-code |
| `ull-comunicacio-previa-obres` | `ullastrell` | municipal | in-code |
| `mat-comunicacio-previa-obres` | `matadepera` | municipal | in-code |
| `mat-housing-casas` | `matadepera` | housing-stock | in-code |
| `gal-llicencia-obra-menor` | `gallifa` | municipal | in-code |

### Покрытие по городам (D6)

| Покрытие | Города (slug) | Entities in-code | Hub surfaces |
|----------|---------------|------------------|--------------|
| Полный / базовый | `barcelona` | ~12 | 4 на хабе (diverse) |
| Базовый+ | `sabadell` | 8 (hub: municipal/ruido/waste/logistics/housing + geo retail/DIY) | ≥4 на хабе |
| Raised AMB/Vallès | `badalona`, `hospitalet-de-llobregat`, `terrassa` | municipal + housing (+ retail geo-only) | **≥2 на хабе** |
| Light + FP | `castelldefels` | municipal + first-party | ≥2 на хабе |
| Light municipal + housing | **все остальные MVP** из `cities.ts` | municipal + housing tipología | **≥2 на хабе** (2026-11-21) |
| **Пусто** | — | **0** | — |

Hub Condiciones: **≥2 плашки на каждом** `/zonas/{city}` (type diversity). Light housing = tipología проверяемая + `source` ayuntamiento, не barrio vignette. Добор specialty/showroom/waste — по мере E2–E4 / first-party.

---

## Как добавить entity

1. Проверить факт по официальному / первичному источнику.  
2. Заполнить карточку по шаблону выше (`surfaces` явно).  
3. Добавить в `LOCAL_ENTITIES` (`entities-data.ts` или `entities-data-d6.ts`).  
4. Строка в таблице этого файла (`in-code`).  
5. `node --experimental-strip-types lib/zonas/zonas.test.ts`.  
6. На geo/hub проверить, что блок условий/подготовки осмыслен (не справочник).
