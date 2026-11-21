# Alcance — {Label услуги}

<!-- Скопировать в `{slug}.md`. Удалить комментарии HTML перед `live`. -->

**Slug:** `{slug}`  
**Статус:** `spec` | `draft` | `live`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/{slug}`

## Цель опросника

Что Irina должна получить, чтобы дать presupuesto cerrado (1–2 предложения).

### Драйверы цены этой leaf (до таблицы вопросов)

3–6 пунктов — что реально двигает тир / oficios / риск **именно здесь** (не копипаст соседней спеки).  
Канон порядка: [`question-quality.md`](./question-quality.md) §3a.

1. …
2. …

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

**Questions:** `draft` | `approved` (дата, кто: Anatoly)  
`live` + CTA — после approved + DoD PLAN §4. Feedback Irina на сайте — непрерывный, не gate.

### Чеклист gate (скопировать галочки при приёмке)

- [ ] Цель ясна (presupuesto / visita)
- [ ] Драйверы leaf §3a заполнены *до* детализации полей
- [ ] У каждого body-поля есть «зачем Irina»
- [ ] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [ ] Нет антипаттернов §3; нет дубля shared; нет multi-свалки «qué incluye»
- [ ] Бюджет §4 ок (или обоснование)

## Uso ops

1. Клиент пишет (web / WA / email) с `service={slug}` (или donor с лендинга).
2. В mail/Telegram заявки — блок «siguiente paso»: текст ES `Hola {primerNombre}` + ссылка + кнопка WA.
3. Irina отвечает в **том же** треде; если нужен alcance — шлёт/напоминает ссылку.
4. Submit опросника → Telegram + Gmail admin (`Alcance proyecto — {Label} — {Nombre}`).
5. Maps + `.vcf` при наличии адреса/телефона.
6. Клиенту confirmation mail **не** слать.
7. **Не** отвечать на mail alcance — только в исходном треде / WA.

## Шаги формы

Shared shell (одинаково для всех, см. [`PLAN.md`](./PLAN.md) §0 п.8):

| Шаг | Содержание |
|-----|------------|
| Documentos | Фото / PDF / presupuesto (опц., лимиты как montaje) |
| Contacto | Nombre, apellidos, phone, email, privacy; адрес obra (calle, CP, municipio); urgencia / horario / habitada |

Per-service body (заполнить ниже):

| # | Шаг (ES UI) | Вопросы | Обязательность |
|---|-------------|---------|----------------|
| 1 | … | … | required / optional |
| 2 | … | … | … |

### Детали вопросов

Для каждого поля body:

- **id** (ключ payload)
- **label** (ES)
- **тип:** single / multi / text / number / yes-no / conditional
- **опции** (если есть)
- **зачем Irina** (одна строка)

## Каналы / код

| Канал | Helper / место |
|--------|----------------|
| Resumen texto / HTML / Telegram | per-service builders или shared + config |
| Subject admin | `Alcance proyecto — {Label} — {Nombre}` |
| Maps / vCard | shared |
| CTA из заявки | registry: reply text + WA prefill + URL |

## DoD

- [ ] Этот файл заполнен (вопросы + ops)
- [ ] Страница `noindex` жива
- [ ] Submit → Telegram + Gmail (+ Maps/vCard)
- [ ] «Siguiente paso» из заявки при этом `service`
- [ ] Нет confirmation mail клиенту
- [ ] Матрица в [`PLAN.md`](./PLAN.md) = `live`; строка в [`README.md`](./README.md)

## Открытые по этой услуге

| Вопрос | Заметка |
|--------|---------|
| | |
