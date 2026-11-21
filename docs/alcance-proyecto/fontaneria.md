# Alcance — Fontanería

**Slug:** `fontaneria`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/fontaneria`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Separar **avería puntual / renovación parcial / instalación completa**, zona y si hay **fuga activa** — presupuesto / prioridad, sin confundir con reforma de baño integral.

### Драйверы (§3a)

1. Avería vs reforma de instalación  
2. Alcance: un punto / desagües / agua fría-caliente / vivienda  
3. Zona baño / cocina / vivienda  
4. Fuga activa / sin agua  
5. Relación con calefacción (handoff)  

**Frontera:** reforma baño completa → `reformas-banos`; radiadores/clima → `calefaccion-climatizacion`.

## Качество

- [x] Драйверы · [x] acciones no si·no vacío · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Fontanería**. CTA: `/alcance-proyecto/fontaneria`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Alcance | Tipo + zona + urgencia |
| 2 | Obra | Habitada, acceso |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `trabajoTipo` | ¿Qué necesitáis? | single **req** | `averia` · `renovar-parcial` · `renovar-completa` · `nueva-instalacion` · `no-lo-se` | Tir |
| `zona` | Zona principal | single **req** | `bano` · `cocina` · `vivienda` · `varios` · `no-lo-se` | Oficios / handoff |
| `alcanceDetalle` | Alcance técnico | single **req** | `un-punto` · `desagues` · `agua-fria-caliente` · `todo-circuito` · `no-lo-se` | Escala obra |
| `urgenciaAgua` | Estado del agua ahora | single **req** | `fuga-activa` · `sin-agua` · `baja-presion` · `ok-sin-urgencia` · `no-lo-se` | Prioridad |
| `calefaccion` | ¿Entra circuito de calefacción? | single **req** | `no` · `radiadores` · `suelo-radiante` · `solo-caldera` · `no-lo-se` | Handoff clima |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `viviendaHabitada` | ¿Se vive en casa? | single **req** | `si` · `no` · `parcial` · `no-lo-se` | Cortes de agua |
| `tipoInmueble` | Tipo de inmueble | single **req** | `piso` · `casa` · `local` · `no-lo-se` | Acceso bajantes |
| `acceso` | Acceso a bajantes / registro | single **req** | `facil` · `dificil` · `desconocido` · `no-lo-se` | Riesgo obra |
| `ascensor` | ¿Ascensor? | single **req** | `si` · `no` · `no-lo-se` | Logística |
| `notas` | ¿Algo crítico (comunidad, obra ya abierta)? | text опц. ≤400 | | Sorpresas |

## Documentos

Fotos fuga/punto, cuadro/registro si visible.

## Pendiente summary

- `urgenciaAgua` ∈ {fuga-activa, sin-agua} → prioridad WA  
- `zona=bano` + `trabajoTipo=renovar-completa` → posible handoff baños  
- `calefaccion` ≠ no → sync leaf clima  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
