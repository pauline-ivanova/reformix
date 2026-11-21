# Alcance — Aislamiento térmico y acústico

**Slug:** `aislamiento-termico-acustico`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/aislamiento-termico-acustico`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Separar **térmico / acústico / ambos**, interior vs SATE, y si hay **condensación** — visita / presupuesto.

### Драйверы (§3a)

1. Objetivo: frío/calor vs ruido vecinos vs ambos  
2. Interior (trasdosado) vs exterior (SATE)  
3. Condensación / humedades  
4. Zonas (fachada / medianera / techo…)  
5. Pérdida de espacio interior aceptable  

**Frontera:** SATE casa completa → `rehabilitacion-casas`; solo ventanas → `ventanas`; pladur sin aislamiento → `pladur`.

## Качество

- [x] Драйверы · [x] condensación con estado · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Aislamiento térmico y acústico**. CTA: `/alcance-proyecto/aislamiento-termico-acustico`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Objetivo | Qué aislar + método |
| 2 | Medidas | m², habitada |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `objetivo` | ¿Qué buscáis mejorar? | single **req** | `termico` · `acustico` · `ambos` · `no-lo-se` | Sistema |
| `metodo` | Método preferido | single **req** | `trasdosado-interior` · `sate-exterior` · `asesorar` · `no-lo-se` | FAQ |
| `condensacion` | Condensación / moho | single **req** | `no` · `manchas-actuales` · `dudas` · `ya-tratado` · `no-lo-se` | Riesgo; visita si manchas |
| `zonas` | Zonas a tratar | multi ≤5 | `fachada` · `medianera` · `techo` · `suelo` · `estancias` | Alcance |
| `perdidaEspacio` | ¿Aceptáis perder cm al interior? | single **req** | `si` · `poco` · `no` · `no-lo-se` | Trasdosado viable |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `tamanoModo` | ¿Cómo estimáis la superficie? | single **req** | `m2-aprox` · `num-estancias` · `adjunto` · `medir-visita` | Escala |
| `tamanoValor` | Valor (m² o nº estancias) | text опц. | | Triage |
| `viviendaHabitada` | ¿Se vive en casa? | single **req** | `si` · `no` · `parcial` · `no-lo-se` | Fases |
| `tipoInmueble` | Inmueble | single **req** | `piso` · `casa` · `local` · `no-lo-se` | SATE viable |
| `notas` | ¿Algo crítico (comunidad fachada, plazos)? | text опц. ≤400 | | Sorpresas |

## Documentos

Fotos fachada/medianera, moho si hay; plano si SATE.

## Pendiente summary

- `condensacion=manchas-actuales` → visita / no cerrar a ciegas  
- `metodo=sate-exterior` + `tipoInmueble=casa` → sync rehabilitación  
- `perdidaEspacio=no` + `metodo=trasdosado-interior` → alinear expectativa  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
