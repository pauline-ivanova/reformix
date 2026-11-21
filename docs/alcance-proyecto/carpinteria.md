# Alcance — Carpintería

**Slug:** `carpinteria`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/carpinteria`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Separar **puertas / parquet / armarios / a medida**, quién aporta material, y retirada — presupuesto / visita.

### Драйверы (§3a)

1. Tipo: puertas · parquet · armarios · a medida · varios  
2. Material cliente vs Reformix (FAQ: instaláis lo que compro)  
3. Retirada de lo antiguo  
4. Parquet: laminado vs madera + rodapié  
5. Nº puertas / m² suelo  

**Frontera:** montaje cocina IKEA → `montaje-muebles-cocinas`; armario + obra habitación → `reformas-habitaciones`.

## Качество

- [x] Драйверы · [x] retirada con acción · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Carpintería**. CTA: `/alcance-proyecto/carpinteria`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Trabajo | Tipo + aporte + retirada |
| 2 | Escala | Nº/m², habitada |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `trabajoTipo` | ¿Qué carpintería? | single **req** | `puertas` · `parquet` · `armarios` · `a-medida` · `varios` · `no-lo-se` | Tir |
| `aporte` | ¿Quién aporta el material? | single **req** | `cliente` · `reformix` · `mixto` · `no-lo-se` | FAQ |
| `retirada` | Lo antiguo | single **req** | `no-aplica` · `retirar` · `retirar-y-desescombro` · `dejar` · `no-lo-se` | Residuos |
| `parquetDetalle` | Si parquet / suelo | single опц. | `laminado` · `madera` · `con-rodapie` · `no-aplica` · `no-lo-se` | FAQ; visible si parquet |
| `numPuertas` | Si puertas: nº aprox. | single опц. | `1-3` · `4-8` · `mas-8` · `no-aplica` · `no-lo-se` | Escala |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `tamanoModo` | Escala de suelo (si aplica) | single **req** | `m2-aprox` · `no-aplica` · `adjunto` · `medir-visita` | Escala |
| `tamanoValor` | m² | text опц. | | Triage |
| `viviendaHabitada` | ¿Se vive en casa? | single **req** | `si` · `no` · `parcial` · `no-lo-se` | Fases |
| `ascensor` | ¿Ascensor? | single **req** | `si` · `no` · `no-lo-se` | Logística puertas/tarimas |
| `notas` | ¿Algo crítico (marcos especiales, plazos)? | text опц. ≤400 | | Sorpresas |

## Documentos

Fotos puertas/suelo; packing list si material cliente.

## Pendiente summary

- `aporte=cliente` → pedir packing list  
- `trabajoTipo=armarios` + kit → posible montaje  
- `retirada=retirar-y-desescombro` → contenedor  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
