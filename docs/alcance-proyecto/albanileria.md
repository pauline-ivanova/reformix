# Alcance — Albañilería

**Slug:** `albanileria`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/albanileria`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Qué obra de albañilería (tabiques, huecos, nivelación, derribo), si afecta **estructura**, y residuos — no sustituir alicatado/baño/pladur ligero.

### Драйверы (§3a)

1. Tipo: tabique · abrir hueco · derribo · nivelar · revestir  
2. Desescombro sí/no  
3. Coordinación fontanería/elec (qué oficios)  
4. Sospecha estructural  
5. m² / ml + habitada  

**Frontera:** alicatado fino → `alicatado`; pladur ligero → `pladur`; baño integral → `reformas-banos`.

## Качество

- [x] Драйверы · [x] oficios/estructura con acción · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Albañilería**. CTA: `/alcance-proyecto/albanileria`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Trabajo | Tipo + residuos + oficios |
| 2 | Escala | m², habitada, acceso |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `trabajoTipo` | ¿Qué albañilería? | single **req** | `tabiques` · `abrir-hueco` · `derribo` · `nivelacion` · `revestir` · `varios` · `no-lo-se` | Tir |
| `residuos` | Residuos / desescombro | single **req** | `con-desescombro` · `cliente-gestiona` · `ya-retirado` · `no-aplica` · `no-lo-se` | Contenedor / plazo |
| `oficios` | Coordinación con otros oficios | single **req** | `ninguno` · `fontaneria` · `electricidad` · `ambos` · `no-lo-se` | FAQ; no si·no vacío |
| `estructura` | ¿Afecta muro de carga / estructura? | single **req** | `no` · `posible` · `si-confirmado` · `no-lo-se` | Visita / técnico |
| `materiales` | ¿Quién aporta materiales? | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs MO |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `tamanoModo` | ¿Cómo conocéis el tamaño? | single **req** | `m2-aprox` · `metros-lineales` · `adjunto` · `medir-visita` | Escala |
| `tamanoValor` | Valor aprox. | text опц. | | Triage |
| `viviendaHabitada` | ¿Se vive en casa? | single **req** | `si` · `no` · `parcial` · `no-lo-se` | Polvo / fases |
| `ascensor` | ¿Ascensor para escombros? | single **req** | `si` · `no` · `no-lo-se` | Logística |
| `notas` | ¿Algo crítico (vecinos, plazos, obra abierta)? | text опц. ≤400 | | Sorpresas |

## Documentos

Fotos zona, croquis tabique/hueco.

## Pendiente summary

- `estructura` ∈ {posible, si-confirmado} → visita / técnico  
- `trabajoTipo=abrir-hueco` → casi siempre visita  
- `oficios` ≠ ninguno → sync fontanería/elec  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
