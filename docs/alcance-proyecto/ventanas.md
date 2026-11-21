# Alcance — Ventanas y aluminio

**Slug:** `ventanas`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/ventanas`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Nº de huecos, material (PVC/aluminio), si cambia **tamaño del hueco**, retirada y extras — presupuesto / visita.

### Драйверы (§3a)

1. Nº de ventanas / balconeras  
2. PVC vs aluminio RPT  
3. Misma medida vs agrandar/reducir hueco (albañilería)  
4. Retirada y desescombro  
5. Persiana / mosquitera / vidrio acústico  

**Frontera:** solo aislamiento sin cambiar ventanas → `aislamiento-termico-acustico`.

## Качество

- [x] Драйверы · [x] hueco/retirada con acción · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Ventanas y aluminio**. CTA: `/alcance-proyecto/ventanas`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Huecos | Nº + material + obra |
| 2 | Obra | Acceso, medidas |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `numHuecos` | ¿Cuántos huecos? | single **req** | `1-2` · `3-5` · `6-10` · `mas-10` · `no-lo-se` | Escala |
| `tipos` | Tipos de hueco | multi ≤4 | `ventana` · `balconera` · `puerta` · `fijo` | Tipología |
| `material` | Material preferido | single **req** | `pvc` · `aluminio-rpt` · `asesorar` · `no-lo-se` | FAQ |
| `huecoObra` | Tamaño del hueco | single **req** | `misma-medida` · `agrandar` · `reducir` · `no-lo-se` | Albañilería |
| `extras` | Extras | multi ≤4 | `persiana` · `mosquitera` · `vidrio-acustico` · `ninguno` | Precio / plazo |
| `retirada` | Ventanas actuales | single **req** | `retirar-y-desescombro` · `retirar-sin-desescombro` · `cliente-gestiona` · `no-lo-se` | Residuos |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `medidasModo` | Medidas de huecos | single **req** | `aprox` · `adjunto` · `medir-visita` | Prep |
| `planta` | Acceso / altura | single **req** | `baja` · `media` · `alta-andamio` · `no-lo-se` | Andamio |
| `ascensor` | ¿Ascensor para material? | single **req** | `si` · `no` · `no-lo-se` | Logística |
| `subvencion` | ¿Interesa info subvenciones? | single опц. | `si` · `no` | FAQ — no bloquea |
| `notas` | ¿Algo crítico (comunidad, plazos)? | text опц. ≤400 | | Sorpresas |

## Documentos

Fotos huecos desde dentro/fuera; croquis medidas si hay.

## Pendiente summary

- `huecoObra` ∈ {agrandar, reducir} → visita / albañilería  
- `planta=alta-andamio` → coste acceso  
- `retirada=retirar-y-desescombro` → contenedor  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
