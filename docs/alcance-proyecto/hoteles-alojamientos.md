# Alcance — Hoteles y alojamientos

**Slug:** `hoteles-alojamientos`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/hoteles-alojamientos`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Triage hotel: habitaciones vs comunes, **reforma por fases sin cierre total**, nº habitaciones y alcance de baños — visita.

### Драйверы (§3a)

1. Habitaciones / comunes / integral  
2. Operar sin cierre completo (por plantas/fases)  
3. Nº habitaciones  
4. Baños de habitación: qué se toca  
5. Ventana de temporada + horario con huéspedes  

## Качество

- [x] Hotel drivers · [x] baños con acción · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Hoteles y alojamientos**. CTA: `/alcance-proyecto/hoteles-alojamientos`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Alcance | Zonas + operación + baños |
| 2 | Escala | Nº hab., plazos, horario |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `zonas` | Zonas de obra | single **req** | `habitaciones` · `comunes` · `habitaciones-y-comunes` · `integral` · `parcial` · `no-lo-se` | Tipología |
| `operacion` | Operación durante obra | single **req** | `por-plantas` · `cierre-parcial` · `cierre-total` · `no-lo-se` | FAQ hotel |
| `numHab` | Nº habitaciones a tocar | single **req** | `1-10` · `11-30` · `31-80` · `mas-80` · `no-aplica` · `no-lo-se` | Escala |
| `banosHab` | Baños de habitación | single **req** | `no-tocar` · `solo-acabados` · `sanitarios` · `integral-bano` · `no-aplica` · `no-lo-se` | Oficios; no si·no vacío |
| `materiales` | Materiales hospitality | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | FAQ |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `plazo` | Ventana de temporada | single **req** | `si-cerrada` · `flexible` · `no-lo-se` | Planificación |
| `plano` | Plano | single **req** | `si-adjunto` · `visita` · `no-lo-se` | Prep |
| `horario` | Horario obra con huéspedes | single **req** | `dia` · `noche` · `mixto` · `sin-huespedes` · `no-lo-se` | Ruido / ops |
| `notas` | Normativa / marcas / plazos | text опц. ≤400 | | Sorpresas |

## Documentos

Plano planta tipo, fotos habitación/baño/comunes.

## Pendiente summary

- `banosHab=integral-bano` → oficios húmedos / visita  
- `operacion=por-plantas` → logística hotel  
- `plazo=si-cerrada` → criticidad calendario  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
