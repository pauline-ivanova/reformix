# Alcance — Calefacción y climatización

**Slug:** `calefaccion-climatizacion`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/calefaccion-climatizacion`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Qué sistema (radiadores / suelo / aerotermia / splits), calor vs frío, y si hay instalación previa — visita / presupuesto.

### Драйверы (§3a)

1. Sistema deseado o «asesorar»  
2. Solo calor vs calor+frío vs solo frío  
3. Vivienda completa vs zonas  
4. Instalación previa (retirada)  
5. m² / tipo inmueble + UE en fachada  

**Frontera:** solo fontanería radiadores sin clima → puede solaparse `fontaneria`; cuadro/potencia → `electricidad`.

## Качество

- [x] Драйверы · [x] instalación previa con acción · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Calefacción y climatización**. CTA: `/alcance-proyecto/calefaccion-climatizacion`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Sistema | Tipo + alcance + previa |
| 2 | Escala | m², habitada, acceso UE |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `sistema` | Sistema | single **req** | `radiadores` · `suelo-radiante` · `aerotermia` · `splits` · `combinado` · `asesorar` · `no-lo-se` | FAQ eficiencia |
| `uso` | Uso | single **req** | `solo-calor` · `calor-frio` · `solo-frio` · `no-lo-se` | Equipos |
| `instalacionPrevia` | Instalación actual | single **req** | `no` · `radiadores` · `splits` · `mixta` · `no-lo-se` | Retirada |
| `retiradaPrevia` | ¿Qué hacer con lo actual? | single **req** | `no-aplica` · `dejar` · `retirar` · `reutilizar-parcial` · `no-lo-se` | Residuos / coste |
| `alcance` | Alcance | single **req** | `vivienda` · `varias-estancias` · `una-zona` · `no-lo-se` | Escala |
| `materiales` | ¿Quién aporta equipos? | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs MO |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `metros` | m² aprox. | single **req** | `hasta-70` · `70-100` · `100-140` · `mas-140` · `no-lo-se` | Dimensionado |
| `viviendaHabitada` | ¿Se vive en casa? | single **req** | `si` · `no` · `parcial` · `no-lo-se` | Fases |
| `tipoInmueble` | Inmueble | single **req** | `piso` · `casa` · `local` · `no-lo-se` | UE / normativa |
| `ueFachada` | Unidad exterior en fachada/terrado | single **req** | `ya-hay` · `nueva-ok` · `dudas-comunidad` · `no-aplica` · `no-lo-se` | Comunidad / visita |
| `notas` | ¿Algo crítico (comunidad, plazos)? | text опц. ≤400 | | Sorpresas |

## Documentos

Fotos caldera/UE exterior, radiadores; croquis estancias.

## Pendiente summary

- `ueFachada=dudas-comunidad` → visita / WA  
- `sistema=aerotermia` → casi siempre visita  
- `retiradaPrevia=retirar` → residuos  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
