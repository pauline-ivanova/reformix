# Alcance — Restaurantes y bares

**Slug:** `restaurantes-bares`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/restaurantes-bares`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Triage HORECA: cocina / sala / barra, **cierre**, extracción y zona de manipulación — visita / presupuesto.

### Драйверы (§3a)

1. Cocina vs sala vs barra vs integral  
2. Días de cierre  
3. Extracción cocina (tocar / no)  
4. Zona manipulación alimentos (materiales higiénicos)  
5. m² + horario fuera de servicio  

## Качество

- [x] HORECA drivers · [x] extracción/normativa con acción · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Restaurantes y bares**. CTA: `/alcance-proyecto/restaurantes-bares`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Alcance | Zona + cierre + cocina |
| 2 | Escala | m², horario, plano |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `zonas` | Zonas de obra | single **req** | `cocina` · `sala` · `barra` · `cocina-y-sala` · `integral` · `no-lo-se` | Oficios |
| `cierre` | Cierre aceptable | single **req** | `pocos-dias` · `1-2-semanas` · `mas` · `por-fases` · `no-lo-se` | FAQ |
| `horario` | Obra respecto al servicio | single **req** | `solo-fuera-servicio` · `con-cierre` · `mixto` · `no-lo-se` | Planificación |
| `extraccion` | Extracción de cocina | single **req** | `no-tocar` · `revisar` · `nuevo-conducto` · `no-aplica` · `no-lo-se` | Oficio crítico; no si·no vacío |
| `zonaAlimentos` | Zona de manipulación | single **req** | `no` · `acabados-higienicos` · `instalaciones-agua` · `ambos` · `no-lo-se` | Materiales / normativa |
| `materiales` | Materiales | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs MO |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `metros` | m² aprox. | single **req** | `hasta-80` · `80-150` · `150-300` · `mas-300` · `no-lo-se` | Escala |
| `plano` | Plano | single **req** | `si-adjunto` · `visita` · `no-lo-se` | Prep |
| `acceso` | Acceso carga | single **req** | `facil` · `dificil` · `horario-restringido` · `no-lo-se` | Logística |
| `notas` | Licencias / plazos / vecinos | text опц. ≤400 | | Sorpresas |

## Documentos

Plano cocina/sala, fotos extracción si aplica.

## Pendiente summary

- `extraccion=nuevo-conducto` → visita / oficios  
- `zonaAlimentos` ≠ no → materiales específicos  
- `cierre=pocos-dias` → obra intensiva  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
