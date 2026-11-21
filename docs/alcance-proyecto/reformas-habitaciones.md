# Alcance — Reformas de habitaciones

**Slug:** `reformas-habitaciones`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/reformas-habitaciones`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Saber **nº habitaciones**, si entra **armario empotrado** (a medida / pladur / kit), suelo e iluminación, y si hace falta **trasdosado acústico** — presupuesto / visita.

### Драйверы (§3a)

1. Nº de dormitorios  
2. Armario: a medida · nicho pladur · kit montaje · no  
3. Suelo e iluminación nueva  
4. Aislamiento: trasdosado vs no (sin cambiar ventanas)  
5. Materiales cliente vs Reformix  

**Frontera:** ventanas → `ventanas`; papel → `instalacion-papel-pintado`; solo kit IKEA sin obra → `montaje-muebles-cocinas`.

## Качество

- [x] Драйверы · [x] armario/aislamiento con acción · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Reformas de habitaciones**. CTA: `/alcance-proyecto/reformas-habitaciones`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Alcance | Nº + armario + acabados |
| 2 | Medidas | m², luz, habitada |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `numHab` | ¿Cuántas habitaciones entran? | single **req** | `1` · `2` · `3+` · `no-lo-se` | Escala |
| `alcanceTipo` | ¿Qué tipo de reforma? | single **req** | `acabados` (pintura/suelo/luz) · `armario-foco` · `acabados-y-armario` · `solo-suelo` · `no-lo-se` | Tir |
| `armario` | Armario empotrado | single **req** | `no` · `a-medida` · `pladur-nicho` · `kit-cliente` (montar kit) · `no-lo-se` | Carpintería / montaje / pladur |
| `suelo` | Suelo | single **req** | `mantener` · `cambiar` · `nivelar-y-cambiar` · `no-lo-se` | Oficio |
| `aislamiento` | ¿Mejorar aislamiento sin cambiar ventanas? | single **req** | `no` · `trasdosado-acustico` · `trasdosado-termico` · `solo-juntas-ventana` · `no-lo-se` | Trasdosado; no si·no vacío |
| `materiales` | ¿Quién aporta materiales? | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs MO |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `tamanoModo` | ¿Cómo conocéis el tamaño? | single **req** | `m2-aprox` · `adjunto` · `medir-visita` | Escala |
| `tamanoValor` | m² aprox. | text опц. | | Triage |
| `ilum` | Iluminación | single **req** | `mantener` · `mas-puntos` · `cambiar-completo` · `no-lo-se` | Electricidad |
| `viviendaHabitada` | ¿Se vive en casa? | single **req** | `si` · `no` · `por-habitaciones` · `no-lo-se` | Fases |
| `ascensor` | ¿Ascensor? | single **req** | `si` · `no` · `no-lo-se` | Logística |
| `notas` | ¿Algo crítico (techos, humedad, plazos)? | text опц. ≤400 | | Sorpresas |

## Documentos

Fotos habitación(es), hueco armario si hay, croquis.

## Pendiente summary

- `armario=kit-cliente` → posible handoff montaje  
- `aislamiento=trasdosado-*` → sync pladur / aislamiento leaf  
- `armario=a-medida` → carpintería  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
