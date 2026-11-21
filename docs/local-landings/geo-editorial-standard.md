# Geo-service: редакционный стандарт

Канон качества для `/zonas/{city}/{service}/` после итерации **pladur × Barcelona** (аудит ~7→8/10).  
Операционный чеклист сборки: [`playbook-geo.md`](./playbook-geo.md).  
Интенты hub / geo / pillar: [`content-rules.md`](./content-rules.md).

**Копировать логику блоков, не текст pladur.** Набор entities / districts / proof **разный по leaf**; едины архитектура и планка качества.

Эталон логики (editorial): `/zonas/barcelona/pladur`  
Эталон воронки UI (composición): `/zonas/barcelona/reformas-integrales-pisos` (см. playbook)

---

## 1. Роль страницы

| Делает geo | Не делает geo |
|------------|---------------|
| Услуга × город × **как выполняем здесь** | Укороченный pillar с районами |
| Факторы сметы, tipologías, trámite, logística | Полный каталог систем / материалов |
| 2–4 local entities уровня «проверяемо» | Одинаковый набор entities на все 28 leaf |
| Короткий bridge + CTA на pillar | Объяснение клиенту «как устроен сайт» |

- `workAreas` = мост (qué hacemos aquí) + `Ver página del servicio`.
- Process (visita→obra) — на pillar; на geo допустим FAQ «encargo puntual», не полный ProcessSection.
- Intro / H2: голос покупателя, не SEO-архитектора.

---

## 2. Exact-match и голос

- **Один** strong `Servicio en {ciudad}` — обычно workAreas H2 (`geoWorkAreasTitle`).
- Commercial / local-cues / FAQ — **leaf-tint** (+ city в конце), без exact-match spam.
- FAQ: без «…en Barcelona?» в каждом вопросе.
- Избегать: AI-штампы («cuello de botella», «tres ejes…»), телеграф-афоризмы без клиентского смысла, meta в UI.

---

## 3. Districts: два режима

| Режим | Когда | Как |
|-------|--------|-----|
| **Full ×10** | Notes реально различны и атрибутируемы | Каркас 10 districtes + barrios + note |
| **Scenario 3–5** | Иначе (чаще для técnicos) | Intro «покрываем город» + 3–5 tipologías; `includeBarrios: false` |

Правила notes:

- Опора: тип фонда / logistics / first-party proof — не «правдоподобная vignette».
- Не приписывать району проблему, верную везде (áticos, humedad, portal).
- Без универсальных решений «для всего района» без оговорки (состояние muro, humedad…).
- Hub notes ≠ geo notes (поверхности разные).

Код: `barcelonaGeoDistricts(slug, { title, intro, includeBarrios? })` · `withBarcelonaDistrictNotes`.

---

## 4. Три уровня локализации

1. **Упоминание зоны** — «trabajamos en Gràcia…» → мало ценности.  
2. **Локальный контекст** — тип finca / ops → ок, с оговорками.  
3. **Проверяемая сущность** — trámite oficial, residuos, норма, проект с URL → цель.

Не раздувать уровень 2 ради «уникальности». Уникальность растёт из уровня 3 + честного proof, не из 10 районных историй.

---

## 5. Коммерческий интент (цена)

- Блок **факторов сметы** (что двигает precio) по типам работ leaf.
- Intro: «El coste depende de… presupuestos desglosados…» — **не** начинать с «No publicamos precio por m²».
- Числовые € / m² — только правдивые данные; иначе только факторы + desglose после visita.
- FAQ: как считаете бюджет; как проходит encargo puntual.

---

## 6. Local Entities

- На geo: `relationshipByService[leaf]` обязателен и **тематичен** leaf (не тавтология имени entity).
- Régimen / residuos / municipal: формулировки проверяемые + `source` / `url` oficial; «contrastamos / planificamos en el alcance», не ложная уверенность.
- First-party: угол **услуги страницы** (pladur-first на pladur, не «Empapelado…» как главная карточка).
- Diversity типов; leaf сам выбирает полезный набор (montaje ≠ pladur ≠ baños).

См. [`entities.md`](./entities.md).

---

## 7. Proof / proyectos

- Exact `city × service`; секция UI только при **≥ 2** (`MIN_PROYECTOS_SECTION`); один кейс → скрыть teaser, усилить first-party entity + ссылка.
- Связка: объект → локальные условия → решение → результат (фото/описание), не слоган «obra documentada» без якоря.

---

## 8. Чеклист перед «готово» (editorial)

Короткий прогон поверх playbook §3:

- [ ] Один exact-match service×city; commercial/cues без spam
- [ ] Geo ≠ pillar (workAreas короткие; systems на pillar)
- [ ] Факторы цены без фейковых €; intro без отказа-первой-фразы
- [ ] Districts: full×10 **или** scenario 3–5 (+ barrios только если усиливают)
- [ ] Notes атрибутируемы; нет универсальных «для всего района»
- [ ] Entities уровня 3 где возможно; leaf-angles честные
- [ ] Proof по теме leaf (или честно скрыт)
- [ ] Голос: без телеграфа / meta / AI-штампов
- [ ] `zonas.test.ts` + smoke URL

---

## 9. Масштабирование на остальные leaf

1. Не копировать абзацы pladur — копировать **роли** (цена / scenario / entities / proof).  
2. Сначала intent leaf: какие факторы цены и какие entities уровня 3 реально есть.  
3. Districts: scenario по умолчанию, если нет 10 сильных tips.  
4. После 2–3 leaf в том же режиме — обновить tracker / эталон в playbook; pladur остаётся **логическим** эталоном, не единственным UI-эталоном.

Журнал: выводы зафиксированы после редактуры `/zonas/barcelona/pladur` (2026-11-18).
