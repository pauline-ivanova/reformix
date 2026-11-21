# Local landings (геолендинги Reformix)

Рабочий канон фазы 1: [`PLAN.md`](./PLAN.md).  
Правила контента: [`content-rules.md`](./content-rules.md).  
Редакционный стандарт geo (после pladur): [`geo-editorial-standard.md`](./geo-editorial-standard.md).  
Операционный чеклист (сборка hub / geo): [`playbook-geo.md`](./playbook-geo.md).  
Методология Local Entities (история решений): [`local-landings-notes.md`](./local-landings-notes.md).

| Документ | Содержание |
|----------|------------|
| [`PLAN.md`](./PLAN.md) | Решения, фазы, DoD синхронизации, журнал |
| [`content-rules.md`](./content-rules.md) | Интенты и контент: hub / geo-service / pillar |
| [`geo-editorial-standard.md`](./geo-editorial-standard.md) | Планка качества geo: districts, цена, entities, proof, голос |
| [`playbook-geo.md`](./playbook-geo.md) | Чеклист новой geo / усиления hub; уроки эталонов |
| [`cities.md`](./cities.md) | Канон городов (зеркало registry) |
| [`leaf-services.md`](./leaf-services.md) | Канон leaf-услуг (зеркало registry) |
| [`entities.md`](./entities.md) | Шаблон Local Entity + индекс research |
| [`bcn-geo-tracker.md`](./bcn-geo-tracker.md) | Трекер выпуска / аудита 28 geo BCN vs эталон |
| [`sab-geo-tracker.md`](./sab-geo-tracker.md) | Трекер выпуска 28 geo Sabadell (E3) |
| [`quality-gate-2026-11-21.md`](./quality-gate-2026-11-21.md) | Live quality gate: 56 geo + 32 hubs (tests + full smoke) |

**Эталоны:** hub `/zonas/barcelona/` · UI-воронка `/zonas/barcelona/reformas-integrales-pisos/` · editorial logic `/zonas/barcelona/pladur/` · SAB packs `geo-content-sabadell*.ts`

**Источник правды в коде:** `lib/zonas/` (города, матрица `city × service`, entities, derived).

Документы в этой папке описывают правила; списки slug синхронизируются с registry и покрыты тестами `lib/zonas/zonas.test.ts`.
