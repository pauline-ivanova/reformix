# Alcance — Reformas de recibidores

**Slug:** `reformas-recibidores`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/reformas-recibidores`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Cerrar si es **mobiliario / nicho pladur en pasillo estrecho**, suelo de tránsito, luz sin ventana y qué hacer con el **cuadro eléctrico** — presupuesto compacto.

### Драйверы (§3a)

1. Armario / banco / nicho pladur en pasillo estrecho  
2. Suelo de alto tránsito  
3. Iluminación (sin ventana natural)  
4. Cuadro eléctrico: ocultar / rematar / dejar  
5. ml pasillo / m² recibidor  

**Frontera:** pladur genérico sin recibidor → `pladur`; solo cuadro eléctrico → `electricidad`.

## Качество

- [x] Драйверы · [x] sin «qué reforma» genérico vacío · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Reformas de recibidores**. CTA: `/alcance-proyecto/reformas-recibidores`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Alcance | Almacenaje + suelo + luz + cuadro |
| 2 | Medidas | ml/m², ancho, acceso |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `zona` | ¿Qué zona? | single **req** | `recibidor` · `pasillo` · `ambos` · `no-lo-se` | Escala |
| `alcanceTipo` | ¿Qué tipo de obra? | single **req** | `acabados` · `almacenaje-foco` · `acabados-y-almacenaje` · `solo-suelo` · `solo-luz` · `no-lo-se` | Tir |
| `almacenaje` | Almacenaje | single **req** | `no` · `armario-estrecho` · `pladur-nicho` · `banco-zapatero` · `no-lo-se` | Pladur / carpintería |
| `suelo` | Suelo (alto tránsito) | single **req** | `mantener` · `cambiar` · `nivelar-y-cambiar` · `no-lo-se` | Desgaste entrada |
| `ilum` | Iluminación | single **req** | `mantener` · `nueva-general` · `espejo-con-luz` · `nueva-y-espejo` · `no-lo-se` | Sin ventana |
| `cuadro` | Cuadro eléctrico a la vista | single **req** | `no-hay` · `dejar` · `ocultar-pladur` · `rematar-puerta` · `no-lo-se` | Remate / elec |
| `materiales` | ¿Quién aporta materiales? | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs MO |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `tamanoModo` | ¿Cómo conocéis el tamaño? | single **req** | `m2-aprox` · `metros-lineales` · `adjunto` · `medir-visita` | Escala pasillo |
| `tamanoValor` | Valor (m² o ml) | text опц. | | Triage |
| `anchoPasillo` | Ancho del pasillo | single **req** | `menos-90` · `90-110` · `mas-110` · `no-lo-se` | Armario viable |
| `ascensor` | ¿Ascensor? | single **req** | `si` · `no` · `no-lo-se` | Logística |
| `notas` | ¿Algo crítico (comunidad, plazos)? | text опц. ≤400 | | Sorpresas |

## Documentos

Fotos entrada + pasillo + cuadro si visible; foto ancho con cinta si posible.

## Pendiente summary

- `anchoPasillo=menos-90` + `almacenaje=armario-estrecho` → validar viabilidad  
- `cuadro=ocultar-pladur` → sync pladur/elec  
- `almacenaje=pladur-nicho` → leaf pladur si solo eso  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
