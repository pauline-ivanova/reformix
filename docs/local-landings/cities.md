# Канон городов (Áreas de Servicio)

Источник правды: `lib/zonas/cities.ts`.  
Этот файл — человекочитаемое зеркало для фазы A2.

Усиление / новый hub: [`playbook-geo.md`](./playbook-geo.md) §2 (эталон: `/zonas/barcelona/`).

**32 муниципалитета** · две группы отображения (как на homepage).
## Barcelona y Área Metropolitana

| Display name | Slug |
|--------------|------|
| Barcelona | `barcelona` |
| L'Hospitalet de Llobregat | `hospitalet-de-llobregat` |
| Badalona | `badalona` |
| Santa Coloma de Gramenet | `santa-coloma-de-gramenet` |
| Cornellà de Llobregat | `cornella-de-llobregat` |
| Esplugues de Llobregat | `esplugues-de-llobregat` |
| Sant Just Desvern | `sant-just-desvern` |
| Sant Joan Despí | `sant-joan-despi` |
| Sant Boi de Llobregat | `sant-boi-de-llobregat` |
| El Prat de Llobregat | `el-prat-de-llobregat` |
| Viladecans | `viladecans` |
| Castelldefels | `castelldefels` |
| Gavà | `gava` |
| Sant Adrià de Besòs | `sant-adria-de-besos` |
| Montcada i Reixac | `montcada-i-reixac` |

## Vallès Occidental

| Display name | Slug |
|--------------|------|
| Sabadell | `sabadell` |
| Terrassa | `terrassa` |
| Sant Cugat del Vallès | `sant-cugat-del-valles` |
| Cerdanyola del Vallès | `cerdanyola-del-valles` |
| Ripollet | `ripollet` |
| Barberà del Vallès | `barbera-del-valles` |
| Sant Quirze del Vallès | `sant-quirze-del-valles` |
| Badia del Vallès | `badia-del-valles` |
| Castellar del Vallès | `castellar-del-valles` |
| Sentmenat | `sentmenat` |
| Santa Perpètua de Mogoda | `santa-perpetua-de-mogoda` |
| Polinyà | `polinya` |
| Palau-solità i Plegamans | `palau-solita-i-plegamans` |
| Rellinars | `rellinars` |
| Ullastrell | `ullastrell` |
| Matadepera | `matadepera` |
| Gallifa | `gallifa` |

## URL хаба

`/zonas/{slug}/`

Полные geo-service (`landing`) в фазе 1 — только **Barcelona** и **Sabadell**. Остальные: хаб + статус `covered`.
