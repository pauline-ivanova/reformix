# Alcance — Gimnasios y centros deportivos

**Slug:** `gimnasios-centros-deportivos`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/gimnasios-centros-deportivos`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Triage gym: suelos técnicos, ventilación/clima, zonas (sala/vestuarios), cierre y horario fuera de apertura.

### Драйверы (§3a)

1. Zona: sala / vestuarios / integral  
2. Suelo técnico / absorción impacto  
3. Ventilación / climatización (qué hacer)  
4. Cierre vs por fases  
5. m²  

## Качество

- [x] Gym drivers · [x] ventilación con acción · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Gimnasios y centros deportivos**. CTA: `/alcance-proyecto/gimnasios-centros-deportivos`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Alcance | Zona + suelo + clima |
| 2 | Escala | m², cierre, plano |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `zonas` | Zonas de obra | single **req** | `sala` · `vestuarios` · `sala-y-vestuarios` · `integral` · `parcial` · `no-lo-se` | Tipología |
| `suelo` | Suelo | single **req** | `mantener` · `tecnico-impacto` · `ceramica` · `mixto` · `no-lo-se` | FAQ materiales gym |
| `ventilacion` | Ventilación / clima | single **req** | `no-tocar` · `revisar` · `nuevo-sistema` · `solo-extraccion` · `no-lo-se` | Oficio; no si·no vacío |
| `cierre` | Cierre | single **req** | `pocos-dias` · `1-2-semanas` · `mas` · `por-fases` · `no-lo-se` | Operación |
| `horario` | Obra respecto a apertura | single **req** | `solo-fuera-apertura` · `con-cierre` · `mixto` · `no-lo-se` | Planificación |
| `materiales` | Materiales | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs MO |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `metros` | m² aprox. | single **req** | `hasta-150` · `150-400` · `mas-400` · `no-lo-se` | Escala |
| `plano` | Plano | single **req** | `si-adjunto` · `visita` · `no-lo-se` | Prep |
| `acceso` | Acceso carga | single **req** | `facil` · `dificil` · `horario-restringido` · `no-lo-se` | Logística |
| `notas` | Crítico (ruido vecinos, plazos) | text опц. ≤400 | | Sorpresas |

## Documentos

Plano sala/vestuarios, fotos suelo actual.

## Pendiente summary

- `suelo=tecnico-impacto` → material específico  
- `ventilacion=nuevo-sistema` → visita clima  
- `cierre=por-fases` → operar por zonas  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
