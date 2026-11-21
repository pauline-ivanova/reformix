# Alcance proyecto — опросники после заявки

Рабочая папка для обсуждений, спеки и ops-нот по опросникам уточнения объёма (alcance) перед presupuesto.

**Трекер:** [`PLAN.md`](./PLAN.md) · **Канон:** [`notes.md`](./notes.md) · **Качество вопросов:** [`question-quality.md`](./question-quality.md) · **Ops Irina:** [`ops-irina.md`](./ops-irina.md) · **Шаблон:** [`_spec-template.md`](./_spec-template.md)

Публичные URL: `/alcance-proyecto/{service-slug}/` · индекс `/alcance-proyecto/` · `noindex`, вне sitemap.  
Публичное имя: hub/футер **Cuestionarios de obra**; leaf H1 `Cuestionario · {servicio}`. Внутри кода/docs «alcance» остаётся техническим термином.

## Документы

| Документ | Содержание |
|----------|------------|
| [`PLAN.md`](./PLAN.md) | Решения, матрица статусов, фазы, DoD, журнал |
| [`notes.md`](./notes.md) | Утверждённые решения A + контракт shared/registry |
| [`question-quality.md`](./question-quality.md) | Контракт разработки и приёмки body-вопросов |
| [`ops-irina.md`](./ops-irina.md) | Когда слать ссылку vs WhatsApp |
| [`_spec-template.md`](./_spec-template.md) | Шаблон `{slug}.md` |

### Live

| Файл | Статус |
|------|--------|
| [`montaje-muebles-cocinas.md`](./montaje-muebles-cocinas.md) | `live` |

### Draft (код на сайте; Questions: approved; CTA ещё не из заявки)

Все остальные **27** leaf: forms + pages + API. См. матрицу [`PLAN.md`](./PLAN.md) §1.  
Irina смотрит на сайте; правки — в рабочем порядке.

Индекс: [`/alcance-proyecto/`](https://www.reformix.barcelona/alcance-proyecto/).

## Код

| Слой | Где |
|------|-----|
| Registry (28, groups, hub) | `lib/alcance-registry.ts` |
| Body dispatch (validate + summary) | `lib/alcance-body-dispatch.ts` |
| Shared shell / notify / draft | `lib/alcance-shared.ts`, `alcance-notify.ts`, `alcance-draft.ts` |
| Form shell | `use-alcance-form-shell`, `alcance-obra-core-fields`, docs/contact steps |
| Pages | `app/alcance-proyecto/{slug}/` + hub |
| SEO / OG | `lib/alcance-metadata.ts` · copy `alcance-seo-copy.ts` · OG = montaje jpg |
| API | `POST /api/alcance` (`payload.service`) |
| CTA из заявки | только registry `live` |

## Как вести

1. R1 → **Questions: approved** → `live` + DoD PLAN §4 (по спросу). Feedback Irina — на сайте, не gate.
2. Ops — [`ops-irina.md`](./ops-irina.md).
