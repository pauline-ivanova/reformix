# Alcance — Reformas de salones

**Slug:** `reformas-salones`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/reformas-salones`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Отличить **solo acabados** vs **abrir a cocina / redistribuir**, qué pasa con suelo/techo/luz, y m² — para visita / presupuesto sin brief de decoración.

### Драйверы (§3a)

1. Abrir salón-cocina / tirar tabique vs solo renovar  
2. Suelo: cambiar / nivelar / mantener  
3. Techo: pintura vs falso techo + nueva iluminación  
4. m² / altura especial  
5. Quién aporta materiales  

**Frontera:** obra integral piso → `reformas-integrales-pisos`; detalle cocina abierta (agua/gas) → luego `reformas-cocinas`.

## Качество

- [x] Цель + драйверы · [x] acciones (no si·no tabique vacío) · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Reformas de salones**. CTA: `/alcance-proyecto/reformas-salones`.

## Шаги

Shared Documentos + Contacto.

| # | Paso | Фокус |
|---|------|--------|
| 1 | Alcance | Tipo obra + suelo/techo |
| 2 | Medidas | m², habitada, acceso |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `alcanceTipo` | ¿Qué reforma de salón? | single **req** | `acabados` (pintura/suelo/luz; tabiques quedan) · `abrir-cocina` (derribo hacia cocina) · `redistribuir` (cambiar layout del salón) · `solo-suelo` · `solo-iluminacion` · `no-lo-se` | Tir / oficios |
| `tabiques` | Tabiques / aberturas | single **req** | `igual` · `abrir-parcial` (pasillo/arco) · `tirar-a-cocina` · `nuevos-pladur` · `no-lo-se` | Obra sucia / visita; alinear con `abrir-cocina` |
| `suelo` | Suelo del salón | single **req** | `mantener` · `cambiar` · `nivelar-y-cambiar` · `no-lo-se` | Oficio + residuos |
| `techoIlum` | Techo / iluminación | single **req** | `solo-pintura` · `falso-techo` · `nueva-ilum-sin-techo` · `falso-techo-y-ilum` · `no-tocar` · `no-lo-se` | Pladur / electricidad |
| `paredes` | Paredes | single **req** | `pintura` · `papel` · `pladur-alinear` · `mantener` · `no-lo-se` | Acabados; handoff papel |
| `materiales` | ¿Quién aporta materiales? | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs MO |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `tamanoModo` | ¿Cómo conocéis el tamaño? | single **req** | `m2-aprox` · `adjunto` · `medir-visita` | Escala |
| `tamanoValor` | m² aproximados | text опц. | Si `m2-aprox` | Triage |
| `viviendaHabitada` | ¿Se vive en casa durante la obra? | single **req** | `si` · `no` · `parcial` · `no-lo-se` | Fases / polvo |
| `ascensor` | ¿Ascensor para escombros y material? | single **req** | `si` · `no` · `no-lo-se` | Logística |
| `notas` | ¿Algo crítico (chimenea, techos altos, plazos)? | text опц. ≤400 | | Sorpresas |

## Documentos

Fotos salón (+ cocina si se abre), croquis si redistribución.

## Pendiente summary

- `alcanceTipo=abrir-cocina` o `tabiques=tirar-a-cocina` → visita + sugerir leaf cocinas tras triage  
- `techoIlum` ∈ {falso-techo, falso-techo-y-ilum} → sync pladur/elec  
- `paredes=papel` → handoff posible `instalacion-papel-pintado`  

## DoD / Открытые

Questions Questions: approved (2026-11-17). Feedback Irina — на сайте.
