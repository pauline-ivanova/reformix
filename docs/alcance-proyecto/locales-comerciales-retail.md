# Alcance — Locales comerciales y retail

**Slug:** `locales-comerciales-retail`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/locales-comerciales-retail`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Triage retail: **días de cierre**, imagen (escaparate/mobiliario) vs instalaciones, horario noche/fds.

### Драйверы (§3a)

1. Días/semanas de cierre aceptables  
2. Imagen (escaparate / mobiliario / acabados) vs instalaciones  
3. Horario obra (noche/fds)  
4. m² sala / escaparate  
5. Proyecto diseño externo  

## Качество

- [x] Retail drivers · [x] alcance con anclas retail · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Locales comerciales y retail**. CTA: `/alcance-proyecto/locales-comerciales-retail`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Alcance | Cierre + tipo obra retail |
| 2 | Escala | m², horario, acceso |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `alcanceTipo` | ¿Qué reforma de local? | single **req** | `integral` · `imagen` (escaparate/mobiliario/acabados) · `instalaciones` · `solo-acabados` · `no-lo-se` | Tir |
| `cierre` | ¿Cuánto puede estar cerrado? | single **req** | `pocos-dias` · `1-2-semanas` · `mas` · `por-fases` · `no-lo-se` | FAQ retail |
| `focoImagen` | Foco de imagen (si aplica) | single **req** | `no-aplica` · `escaparate` · `mobiliario` · `acabados-sala` · `varios` · `no-lo-se` | Oficios retail |
| `horario` | Horario obra | single **req** | `dia` · `noche-fds` · `mixto` · `no-lo-se` | Coste |
| `diseno` | Diseño | single **req** | `externo` · `reformix` · `sin` · `no-lo-se` | Coordinación |
| `materiales` | Materiales | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs MO |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `metros` | m² aprox. | single **req** | `hasta-50` · `50-100` · `100-200` · `mas-200` · `no-lo-se` | Escala |
| `plano` | Plano | single **req** | `si-adjunto` · `visita` · `no-lo-se` | Prep |
| `acceso` | Acceso carga | single **req** | `facil` · `dificil` · `horario-restringido` · `no-lo-se` | Logística calle |
| `notas` | Licencias / plazos campaña | text опц. ≤400 | | Sorpresas |

## Documentos

Plano local, fotos sala/escaparate.

## Pendiente summary

- `cierre=pocos-dias` → obra intensiva / noche  
- `focoImagen=escaparate` → carpintería / vidrio  
- `alcanceTipo=instalaciones` → oficios  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
