# Alcance — Rehabilitación de casas

**Slug:** `rehabilitacion-casas`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/rehabilitacion-casas`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Triage de **casa unifamiliar**: m², envolvente (SATE/fachada/cubierta), interior, estructura — para visita (no brief de 40 campos).

### Драйверы (§3a)

1. m² / plantas  
2. Envolvente: SATE / fachada / cubierta / ventanas  
3. Interior: integral vs parcial vs no  
4. Humedades / sospecha estructural  
5. Habitar durante obra  

**Frontera:** piso → `reformas-integrales-pisos`; solo terraza → `reformas-terrazas-balcones` / `impermeabilizaciones`.

## Качество

- [x] Triage (не полный proyecto) · [x] interior/humedades con acción · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Rehabilitación de casas**. CTA: `/alcance-proyecto/rehabilitacion-casas`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Alcance | Envolvente + interior + riesgos |
| 2 | Obra | m², plantas, habitar |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `alcanceTipo` | ¿Qué rehabilitación? | single **req** | `integral` · `envolvente` (fachada/SATE/cubierta) · `interior` · `parcial` · `no-lo-se` | Tir |
| `envolvente` | Partes de envolvente | multi ≤4 | `sate` · `fachada` · `cubierta` · `ventanas` · `ninguno` | FAQ SATE |
| `interior` | Obra interior | single **req** | `no` · `acabados` · `parcial-estancias` · `integral` · `no-lo-se` | Escala interior |
| `humedades` | Humedades / filtraciones | single **req** | `no` · `cubierta` · `fachada` · `interior` · `varios` · `no-lo-se` | Riesgo |
| `estructura` | Estructura / carga | single **req** | `sin-sospecha` · `dudas` · `informe-tecnico` · `no-lo-se` | Visita / técnico |
| `materiales` | ¿Quién aporta materiales? | single **req** | `reformix` · `mixto` · `no-lo-se` | Modelo oferta |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `metrosCasa` | m² aprox. | single **req** | `hasta-100` · `100-150` · `150-200` · `mas-200` · `no-lo-se` | Escala |
| `plantas` | Plantas | single **req** | `1` · `2` · `3+` · `no-lo-se` | Acceso / andamio |
| `habitar` | ¿Habitar durante obra? | single **req** | `no` · `si` · `parcial` · `no-lo-se` | Expectativa |
| `plano` | Plano / croquis | single **req** | `si-adjunto` · `fotos` · `visita` · `no-lo-se` | Prep visita |
| `notas` | Crítico (estructura, plazos, licencia) | text опц. ≤400 | | Sorpresas |

## Documentos

Fotos fachada, cubierta, interior clave, humedades; plano si hay.

## Pendiente summary

- `estructura` ∈ {dudas, informe-tecnico} → visita / técnico  
- `humedades` ≠ no → no cerrar a ciegas  
- `envolvente` con sate → FAQ eficiencia  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
