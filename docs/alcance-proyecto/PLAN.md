# Alcance proyecto — план работ

Трекер опросников уточнения объёма после заявки (до presupuesto).  
Индекс: [`README.md`](./README.md).  
Канон решений: [`notes.md`](./notes.md).  
Качество вопросов: [`question-quality.md`](./question-quality.md).  
Ops Irina: [`ops-irina.md`](./ops-irina.md).  
Шаблон спеки: [`_spec-template.md`](./_spec-template.md).

**Статус:** 28 leaf · **все `live`** (страницы + CTA «siguiente paso» из заявки) · Questions: approved  
**Обновлено:** 2026-12-06

---

## 0. Зафиксированные решения

| # | Решение | Статус |
|---|---------|--------|
| 1 | Опросник = шаг после заявки, не SEO-лендинг (`noindex`, вне меню/sitemap) | ✅ |
| 1b | Индекс-хаб `/alcance-proyecto/` — ops/discovery (live+draft), тоже `noindex`; футер «Cuestionarios de obra» | ✅ |
| 1c | Публичное имя: hub/футер **Cuestionarios de obra**; leaf `Cuestionario · …` / `Cuestionario de obra · …`. «Alcance» — внутренний/body | ✅ |
| 2 | URL: `/alcance-proyecto/{service-slug}/` | ✅ |
| 3 | Доставка: Telegram (резюме + Maps + `.vcf` + файлы) + Gmail admin; клиенту confirmation mail не шлём | ✅ |
| 4 | Ответ клиенту — в исходном треде заявки / WhatsApp, не Reply на mail alcance | ✅ |
| 5 | Документация и обсуждения — только в `docs/alcance-proyecto/` | ✅ |
| 6 | Один файл спеки/ops на leaf-slug: `{slug}.md` | ✅ |
| 7 | Опросники только для **leaf-услуг**; не для category hubs и не для `otro` | ✅ |
| 8 | Общий каркас (draft, Documentos, Contacto, API, notify) + вопросы per-service | ✅ |
| 9 | Один `POST /api/alcance` с полем `service`; волны по спросу; hub/`otro` без авто-CTA опросника; ES only; без CRM id в v1 | ✅ см. [`notes.md`](./notes.md) |
| 10 | Body-вопросы: контракт качества + **Questions: approved** после R1; feedback Irina на сайте (не blocking R2) | ✅ [`question-quality.md`](./question-quality.md) |

### Статусы опросника

| Статус | Значение |
|--------|----------|
| `none` | Нет спеки и нет URL |
| `spec` | Есть `{slug}.md` (вопросы + ops), кода ещё нет |
| `draft` | Форма/страница в коде, не подключена к заявке / не в проде |
| `live` | URL в проде + ссылка из заявки (mail/Telegram «siguiente paso») |

---

## 1. Матрица leaf × опросник

Канон slug: [`../local-landings/leaf-services.md`](../local-landings/leaf-services.md).

| Группа | Slug | Статус | Файл |
|--------|------|--------|------|
| Montaje | `montaje-muebles-cocinas` | `live` | [`montaje-muebles-cocinas.md`](./montaje-muebles-cocinas.md) |
| Integrales | `reformas-integrales-pisos` | `live` | [`reformas-integrales-pisos.md`](./reformas-integrales-pisos.md) |
| Integrales | `rehabilitacion-casas` | `live` | [`rehabilitacion-casas.md`](./rehabilitacion-casas.md) |
| Integrales | `interiorismo-colaboracion` | `live` | [`interiorismo-colaboracion.md`](./interiorismo-colaboracion.md) |
| Por estancia | `reformas-cocinas` | `live` | [`reformas-cocinas.md`](./reformas-cocinas.md) |
| Por estancia | `reformas-banos` | `live` | [`reformas-banos.md`](./reformas-banos.md) |
| Por estancia | `reformas-salones` | `live` | [`reformas-salones.md`](./reformas-salones.md) |
| Por estancia | `reformas-habitaciones` | `live` | [`reformas-habitaciones.md`](./reformas-habitaciones.md) |
| Por estancia | `reformas-terrazas-balcones` | `live` | [`reformas-terrazas-balcones.md`](./reformas-terrazas-balcones.md) |
| Por estancia | `reformas-recibidores` | `live` | [`reformas-recibidores.md`](./reformas-recibidores.md) |
| Técnicos | `alicatado` | `live` | [`alicatado.md`](./alicatado.md) |
| Técnicos | `pladur` | `live` | [`pladur.md`](./pladur.md) |
| Técnicos | `ventanas` | `live` | [`ventanas.md`](./ventanas.md) |
| Técnicos | `pintura-interior` | `live` | [`pintura-interior.md`](./pintura-interior.md) |
| Técnicos | `instalacion-papel-pintado` | `live` | [`instalacion-papel-pintado.md`](./instalacion-papel-pintado.md) |
| Técnicos | `aislamiento-termico-acustico` | `live` | [`aislamiento-termico-acustico.md`](./aislamiento-termico-acustico.md) |
| Técnicos | `fontaneria` | `live` | [`fontaneria.md`](./fontaneria.md) |
| Técnicos | `electricidad` | `live` | [`electricidad.md`](./electricidad.md) |
| Técnicos | `calefaccion-climatizacion` | `live` | [`calefaccion-climatizacion.md`](./calefaccion-climatizacion.md) |
| Técnicos | `carpinteria` | `live` | [`carpinteria.md`](./carpinteria.md) |
| Técnicos | `albanileria` | `live` | [`albanileria.md`](./albanileria.md) |
| Técnicos | `impermeabilizaciones` | `live` | [`impermeabilizaciones.md`](./impermeabilizaciones.md) |
| Comerciales | `reformas-oficinas` | `live` | [`reformas-oficinas.md`](./reformas-oficinas.md) |
| Comerciales | `locales-comerciales-retail` | `live` | [`locales-comerciales-retail.md`](./locales-comerciales-retail.md) |
| Comerciales | `restaurantes-bares` | `live` | [`restaurantes-bares.md`](./restaurantes-bares.md) |
| Comerciales | `clinicas-centros-sanitarios` | `live` | [`clinicas-centros-sanitarios.md`](./clinicas-centros-sanitarios.md) |
| Comerciales | `gimnasios-centros-deportivos` | `live` | [`gimnasios-centros-deportivos.md`](./gimnasios-centros-deportivos.md) |
| Comerciales | `hoteles-alojamientos` | `live` | [`hoteles-alojamientos.md`](./hoteles-alojamientos.md) |

**Shipment:** 2026-12-06 — все 28 leaf → `live` (CTA из заявки по `service`).

---

## 2. Архитектура (целевая)

| Слой | Роль |
|------|------|
| Shared shell | Documentos + Contacto, draft localStorage, Maps, vCard, Telegram/Gmail, GA4 |
| Per-service body | вопросы объёма |
| Registry | slug → label, URL, live?, CTA из заявки (`lib/alcance-registry.ts`) |
| Hub index | `/alcance-proyecto/` — live+draft, группы как в шапке; футер |
| Spec doc | `docs/alcance-proyecto/{slug}.md` |

Детали контракта: [`notes.md`](./notes.md).

---

## 3. Фазы и чеклист

### Фаза A — Канон проекта

- [x] A1. Утвердить этот план как рабочий трекер
- [x] A2. Зафиксировать решения §0 (п. 7–9) и закрыть открытые в [`notes.md`](./notes.md)
- [x] A3. Утвердить приоритет волны 1
- [x] A4. Шаблон спеки → [`_spec-template.md`](./_spec-template.md)
- [x] A5. Критерии DoD опросника (§4)

### Фаза B — Общий каркас (на базе montaje)

- [x] B1. Shared lib: draft(slug), файлы, контакт/obra validate, Maps/tel/vCard helpers, notify (`alcance-shared` / `alcance-notify`) — UI Documentos/Contacto ещё внутри `AlcanceMontajeForm` до D1
- [x] B2. Per-service registry (slug → label / path / live) — `lib/alcance-registry.ts`
- [x] B3. API `/api/alcance` принимает `service` (default montaje); неизвестный slug → 400; body кроме montaje → 400 «aún no disponible»
- [x] B4. Тесты: `alcance-summary` + `alcance-shared` (resolve service, validate montaje)
- [x] B5. Документировать каркас в README (+ notes)

### Фаза C — Спеки волны 1

- [x] C0. Контракт качества вопросов → [`question-quality.md`](./question-quality.md)
- [x] C1. Черновики спек `reformas-cocinas`, `reformas-banos`
- [x] C1a. R1 §3a: cocinas + baños переписаны (драйверы leaf; без multi-свалки / si·no oficio)
- [x] C1b. **Questions: approved** (cocinas + baños) — R1 закрыт; feedback Irina на сайте
- [x] C2. Черновики R1 §3a: `pintura-interior`, `instalacion-papel-pintado`
- [x] C3. Черновики R1 §3a: `pladur`, `alicatado`
- [x] C4. Черновик R1 §3a: `reformas-integrales-pisos`
- [x] C5. R1b audit всех leaf: релевантность / anti-banal / anti-si·no oficio (2026-11-17)
- [x] C5b. R1c follow-up по блокерам wave1 из аудита (papel `tipoPapel`, pladur `objetivo`, alicatado derribo, integrales `estanciasTocadas`, electricidad CIE)
- [x] C2b–C4b. **Questions: approved** по всем leaf после R1 (отдельного R2-gate нет)

### Фаза D — Реализация волны 1

- [x] D1. Пилот `reformas-cocinas`: page + form + API body + registry `draft` (Questions approved; `live`/CTA отдельно)
- [x] D2. `reformas-banos` → `draft` (shared UI `alcance-form-ui`; Questions approved; `live`/CTA отдельно)
- [x] D3. `pintura-interior` → `draft`
- [x] D4. `instalacion-papel-pintado` → `draft`
- [x] D5. `pladur` → `draft`
- [x] D6. `alicatado` → `draft`
- [x] D7. `reformas-integrales-pisos` → `draft`
- [x] D — волна 1 код закрыта (все 8 leaf: montaje live + 7 draft)

### Фаза E — Ops и качество

- [x] E1. Чеклист для Irina → [`ops-irina.md`](./ops-irina.md)
- [ ] E2. Smoke: draft, файлы, Maps, vCard, Telegram, Gmail
- [ ] E3. GA4 / visit-trail согласованы с contact form
- [ ] E4. Ретро после первых live-лидов по новым leaf

### Фаза F — Масштаб (остальные leaf)

- [x] F1. Спеки всех leaf (R1 §3a) — матрица §1 без `none`
- [x] F2. Код всех 28 leaf → `draft` (2026-11-17); **все → `live` + CTA** (2026-12-06)
- [x] F3. Матрица §1, registry (28) и README синхронны

---

## 4. DoD опросника

**Содержание (до `live`):** **Questions: approved** по [`question-quality.md`](./question-quality.md) §5–6 (после R1). Feedback Irina на сайте — непрерывный, не gate.

**Shipment — slug не считается `live`, пока:**

1. Есть `docs/alcance-proyecto/{slug}.md` (вопросы + ops) и Questions: approved
2. Страница `/alcance-proyecto/{slug}/` работает (`noindex`)
3. Submit → Telegram + Gmail admin (резюме + Maps + `.vcf` при наличии адреса/телефона)
4. Из заявки с этим `service` уходит блок «siguiente paso» (текст + ссылка + WA ask)
5. Клиенту нет лишнего confirmation mail
6. Строка в матрице §1 = `live`; строка в [`README.md`](./README.md); запись в registry `live: true`

---

## 5. Журнал прогресса

| Дата | Что сделано |
|------|-------------|
| 2026-12-06 | **Все 28 leaf → `live`:** registry + contact CTA (email/Telegram/WA) по `service`; generic `buildAlcanceContact*`; docs/README/матрица sync |
| 2026-11-17 | Папка `docs/alcance-proyecto/`; montaje ops из `docs/comercial/` |
| 2026-11-17 | Создан план; montaje `live` |
| 2026-11-17 | A закрыта; notes + template; спеки cocinas/baños; старт registry |
| 2026-11-17 | Контракт качества вопросов (`question-quality.md`); DoD §4 = approved + shipment |
| 2026-11-17 | Фаза B: `alcance-shared` + `alcance-notify`; draft по slug; API `service`; тесты без регрессии montaje |
| 2026-11-17 | R1 quality: переписан body `reformas-cocinas` (layout/encimera/tomas/gas; убраны banal si·no и multi×11); ждёт R2 Irina |
| 2026-11-17 | В `question-quality.md` §3a + шаблон: «сначала драйверы leaf», анти-generic / анти-si·no oficio |
| 2026-11-17 | Перепроверка non-montaje: cocinas OK; `reformas-banos` R1 rewrite (plato/bañera, impermeab., tomas, único baño). Остальные leaf — ещё `none` |
| 2026-11-17 | Волна 1 спеки R1: pintura, papel, pladur, alicatado, integrales pisos → `spec` + registry; ждут R2/approved |
| 2026-11-17 | F1: остальные 20 leaf → `spec` R1 §3a; registry = 28 (только montaje `live`) |
| 2026-11-17 | **R1b quality audit** всех body: wave1 polish (pintura/papel/pladur/alicatado); F1 por-estancia / técnicos / comerciales / rehab / interiorismo — убраны bare si·no oficio, generic `integral/parcial` без якоря, пустые «зачем»; драйверы leaf + опции-действия. Ждут R2 / **Questions: approved** |
| 2026-11-17 | **R1c:** follow-up по отчётам аудита wave1 — papel `tipoPapel` → опц.; pladur `objetivo` → `detalleVarios`; alicatado derribo в `soporte`; integrales `estanciasTocadas`; electricidad CIE без дубля. Deeper 3-step comerciales — на R2 / спрос |
| 2026-11-17 | **Процесс:** R2 Irina на сайте → код `draft` до approved. **D1:** `reformas-cocinas` page/form/API (`lib/alcance-cocinas.ts`, `AlcanceCocinasForm`); shared ops summary; registry `draft` (без CTA из заявки) |
| 2026-11-17 | **D2:** `reformas-banos` page/form/API (`lib/alcance-banos.ts`, `AlcanceBanosForm`); shared UI `alcance-form-ui.tsx`; registry `draft` |
| 2026-11-17 | **D3:** `pintura-interior` page/form/API (`lib/alcance-pintura.ts`, `AlcancePinturaForm`); 2 body steps; registry `draft` |
| 2026-11-17 | **D4:** `instalacion-papel-pintado` page/form/API (`lib/alcance-papel.ts`, `AlcancePapelForm`); 2 body steps; registry `draft` |
| 2026-11-17 | **D5:** `pladur` page/form/API (`lib/alcance-pladur.ts`, `AlcancePladurForm`); 2 body steps; registry `draft` |
| 2026-11-17 | **D6+D7:** `alicatado` + `reformas-integrales-pisos` → `draft`; волна 1 код закрыта |
| 2026-11-17 | **E1:** [`ops-irina.md`](./ops-irina.md) — когда ссылка vs WA |
| 2026-11-17 | **Hub:** `/alcance-proyecto/` (live+draft) + ссылка в футере «Cuestionarios de obra» |
| 2026-11-17 | **F2:** все 28 leaf в коде (`draft`/`live`); API `alcance-body-dispatch`; smoke выборки 200 |
| 2026-11-17 | **Copy:** hub/футер «Cuestionarios de obra»; leaf «Cuestionario · …»; `noindex` без изменений |
| 2026-11-17 | **Copy:** hub H1/title/футер → plural «Cuestionarios de obra» (каталог); leaf singular |
| 2026-11-17 | **Процесс:** убран blocking «R2 Irina»; Questions: approved = после R1; Irina смотрит на сайте, правки в рабочем порядке. Все 27 non-montaje → Questions approved; registry пока `draft` (`live`/CTA по спросу) |

---

## 6. Открытые вопросы

| Вопрос | Статус |
|--------|--------|
| Волны vs все leaf сразу | ✅ волны; матрица полная |
| Shared API vs per-slug | ✅ один `/api/alcance` + `service` |
| Shared Contacto/Documentos | ✅ да |
| Hub → какой опросник | ✅ нет авто-CTA; Irina уточняет leaf |
| Язык | ✅ ES only v1 |
| CRM id | ✅ нет в v1 |
| Cocinas «solo muebles» → montaje? | ⏳ см. спеку cocinas; v1 отдельные URL |

Когда закрываете фазу — обновите чеклист, матрицу §1 и строку в §5.
