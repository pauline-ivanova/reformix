# Alcance — Reformas de oficinas

**Slug:** `reformas-oficinas`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/reformas-oficinas`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Triage oficina B2B: m², si se **sigue trabajando**, pladur/distribución, cableado/datos y horario — visita, no brief de diseño.

### Драйверы (§3a)

1. m² / escala  
2. Seguir operando durante obra  
3. Redistribución pladur vs solo acabados  
4. Cableado datos / puestos  
5. Horario (noche/fds) + diseño externo  

## Качество

- [x] B2B drivers · [x] distribución/cableado con acción · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Reformas de oficinas**. CTA: `/alcance-proyecto/reformas-oficinas`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Alcance | Tipo + operar + distribución |
| 2 | Escala | m², horario, plano |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `alcanceTipo` | ¿Qué reforma de oficina? | single **req** | `integral` · `acabados` · `distribucion-pladur` · `solo-instalaciones` · `no-lo-se` | Tir |
| `operar` | Durante la obra | single **req** | `cerrado` · `operar-parcial` · `operar-total` · `no-lo-se` | Fases / polvo |
| `distribucion` | Distribución | single **req** | `igual` · `mover-pladur` · `open-a-despachos` · `despachos-a-open` · `no-lo-se` | Pladur / visita |
| `cableado` | Datos / electricidad puestos | single **req** | `no-tocar` · `mas-puntos` · `rehacer-canalizaciones` · `no-lo-se` | Oficio crítico oficina |
| `diseno` | Proyecto de diseño | single **req** | `estudio-externo` · `reformix` · `sin-proyecto` · `no-lo-se` | Coordinación |
| `materiales` | Materiales | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs MO |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `metros` | m² aprox. | single **req** | `hasta-80` · `80-150` · `150-300` · `mas-300` · `no-lo-se` | Escala |
| `horario` | Horario obra preferido | single **req** | `laboral` · `noche-fds` · `mixto` · `no-lo-se` | Coste / vecinos |
| `plano` | Plano | single **req** | `si-adjunto` · `visita` · `no-lo-se` | Prep |
| `acceso` | Acceso carga | single **req** | `ascensor-carga` · `ascensor-normal` · `solo-escalera` · `no-lo-se` | Logística |
| `notas` | Normativa / plazos / acceso | text опц. ≤400 | | Sorpresas |

## Documentos

Plano oficina, fotos open space / salas.

## Pendiente summary

- `operar=operar-total` → fases estrictas  
- `distribucion` ≠ igual → visita  
- `cableado=rehacer-canalizaciones` → oficios  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
