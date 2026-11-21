# Alcance — Clínicas y centros sanitarios

**Slug:** `clinicas-centros-sanitarios`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/clinicas-centros-sanitarios`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Triage sanitario: zonas clínicas vs espera, **cierre**, acabados lavables e instalaciones clínicas — visita.

### Драйверы (§3a)

1. Zona: consultas / espera / aseos / integral  
2. Días de cierre  
3. Acabados lavables / zona húmeda clínica  
4. Fontanería/elec específica de consulta  
5. m² + horario fuera de atención  

## Качество

- [x] Sanitario drivers · [x] instalaciones con acción · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Clínicas y centros sanitarios**. CTA: `/alcance-proyecto/clinicas-centros-sanitarios`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Alcance | Zona + cierre + higiénico |
| 2 | Escala | m², horario, instalaciones |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `zonas` | Zonas de obra | single **req** | `consultas` · `espera` · `aseos` · `consultas-y-espera` · `integral` · `no-lo-se` | Tipología |
| `cierre` | Cierre aceptable | single **req** | `pocos-dias` · `1-2-semanas` · `mas` · `por-fases` · `no-lo-se` | FAQ |
| `horario` | Obra respecto a atención | single **req** | `solo-fuera-atencion` · `con-cierre` · `mixto` · `no-lo-se` | Planificación |
| `acabadosHigienicos` | Acabados zona clínica | single **req** | `estandar` · `lavables` · `humeda-clinica` · `mixto` · `no-lo-se` | FAQ materiales |
| `instalaciones` | Instalaciones clínicas | single **req** | `no-tocar` · `agua-desagues` · `elec-especial` · `ambos` · `no-lo-se` | Oficios; no si·no vacío |
| `materiales` | Aporte materiales | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs MO |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `metros` | m² aprox. | single **req** | `hasta-80` · `80-150` · `150-300` · `mas-300` · `no-lo-se` | Escala |
| `plano` | Plano | single **req** | `si-adjunto` · `visita` · `no-lo-se` | Prep |
| `acceso` | Acceso carga | single **req** | `facil` · `dificil` · `horario-restringido` · `no-lo-se` | Logística |
| `notas` | Normativa / plazos | text опц. ≤400 | | Sorpresas |

## Documentos

Plano centros, fotos zonas clínicas.

## Pendiente summary

- `instalaciones` ≠ no-tocar → visita / oficios  
- `acabadosHigienicos=humeda-clinica` → materiales específicos  
- `cierre=por-fases` → operar por zonas  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
