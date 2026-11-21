# Alcance — Interiorismo en colaboración

**Slug:** `interiorismo-colaboracion`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/interiorismo-colaboracion`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Para **diseñadores / estudios**: tipo de colaboración, fase de obra, marca blanca, docs — no un moodboard del cliente final.

### Драйверы (§3a)

1. Rol: ejecución fiel vs coordinación vs llave en mano  
2. Fase: integral / parcial / solo acabados / solo oficios  
3. Marca blanca / confidencialidad  
4. Quién define materiales  
5. m² + docs de proyecto + plazo cerrado  

**Frontera:** cliente particular sin estudio → leaf de estancia o integral; no sustituir contratos B2B.

## Качество

- [x] B2B drivers · [x] sin estética · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Interiorismo en colaboración**. CTA: `/alcance-proyecto/interiorismo-colaboracion`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Colaboración | Rol + alcance + marca |
| 2 | Proyecto | m², docs, plazos |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `rol` | ¿Cómo queréis colaborar? | single **req** | `ejecucion-fiel` · `coordinacion-obra` · `llave-en-mano` · `otro` · `no-lo-se` | Modelo comercial |
| `alcanceObra` | Alcance de obra | single **req** | `integral` · `parcial` · `solo-acabados` · `solo-oficios` · `no-lo-se` | Tir |
| `marcaBlanca` | Marca blanca / confidencialidad | single **req** | `si-total` · `parcial` · `no` · `no-lo-se` | FAQ |
| `materiales` | Materiales | single **req** | `estudio-define` · `reformix-propone` · `mixto` · `no-lo-se` | Compras |
| `comunidad` | Comunidad / permisos | single **req** | `gestiona-reformix` · `gestiona-estudio` · `gestiona-cliente` · `no-lo-se` | FAQ |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `metros` | m² aprox. | single **req** | `hasta-80` · `80-120` · `120-200` · `mas-200` · `no-lo-se` | Escala |
| `docs` | Proyecto / mediciones | single **req** | `si-adjunto` · `en-curso` · `no` · `no-lo-se` | Prep |
| `plazo` | Plazo | single **req** | `cerrado-con-penalizacion` · `cerrado-flexible` · `abierto` · `no-lo-se` | FAQ plazos |
| `tipoLocal` | Tipo de espacio | single **req** | `vivienda` · `oficina` · `comercial` · `otro` · `no-lo-se` | Oficios |
| `notas` | Brief operativo (no estética) | text опц. ≤400 | | Riesgos / NDA fuera form |

## Documentos

Proyecto PDF, mediciones, contactos obra; NDA si aplica (fuera form).

## Pendiente summary

- `docs=no` → no cerrar precio fino  
- `marcaBlanca=si-total` → proceso comercial  
- `plazo=cerrado-con-penalizacion` → revisar contrato  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
