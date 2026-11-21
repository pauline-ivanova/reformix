# Alcance — заметки и канон решений

Дополняет [`PLAN.md`](./PLAN.md). Здесь — уточнения после фазы A.

## Решения A (2026-11-17)

| # | Решение |
|---|---------|
| 7 | Опросники только для **leaf**; category hubs и `otro` — без URL alcance |
| 8 | Shared shell (Documentos, Contacto/адрес, draft, Maps, vCard, notify, GA4) + body per-service |
| API | Один route `POST /api/alcance` с полем `service` (slug); без `/api/alcance/{slug}` в v1 |
| Волны | Не все leaf сразу; матрица полная, реализация по приоритету |
| Hub в заявке | Category hub / `otro` → **нет** авто-блока «siguiente paso» опросника; Irina уточняет leaf или ведёт в WA |
| Hub индекс | `/alcance-proyecto/` — список live+draft для ops/Irina; `noindex`; футер/H1 «Cuestionarios de obra». Не SEO-хаб услуг |
| Язык | Только ES в v1 |
| CRM | Без lead id в v1; матч по имени/телефону + `.vcf` |

## Качество вопросов

Контракт: [`question-quality.md`](./question-quality.md).  
Техничка стандартна (montaje); **узкое место** — body-вопросы.

**Процесс (обновлено 2026-11-17):** R1 §3a → **Questions: approved** → код на сайте → `live` + CTA (по спросу / DoD PLAN §4).  
Feedback Irina — на сайте, правки в рабочем порядке; отдельного blocking «R2» нет.

## Shared vs per-service (контракт для фазы B)

**Shared payload (минимум):**

- Contacto: `nombre`, `apellidos`, `phone`, `email`, `privacyConsent`
- Obra: `direccion`, `codigoPostal`, `municipio`, `urgencia`, `horario`, `habitada`
- Meta: `service` (slug), visit-trail, turnstile, files[]

**Per-service:** остальные поля body + labels шагов 1…N + review sections + summary builders.

**Registry:** slug → `{ label, path, url, status }` в `lib/alcance-registry.ts`.  
**Shared код (фаза B):** `lib/alcance-shared.ts` (контакт/obra/files/Maps), `lib/alcance-notify.ts` (Telegram/Gmail), draft keyed by slug.  
**API:** `POST /api/alcance` + `payload.service` (omit → montaje). Body: все 28 leaf через `alcance-body-dispatch.ts`.  
**UI shell:** `use-alcance-form-shell` + obra/docs/contact; montaje/cocinas ещё со своим UI.  
**Ops:** [`ops-irina.md`](./ops-irina.md).  
**Hub:** `/alcance-proyecto/` (browsable = live+draft).

## Статус кода (2026-11-17)

1. `montaje-muebles-cocinas` — `live`  
2–28. остальные leaf — `draft` (forms + pages; CTA после approved)  

**Shell:** `ascensor` / `descarga` и leaf-specific `usoDuranteObra` в body; Contacto `habitada` — факт «se vive». Не дублировать голым `si/no` `viviendaHabitada`.
