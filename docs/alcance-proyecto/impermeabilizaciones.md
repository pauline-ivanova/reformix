# Alcance — Impermeabilizaciones

**Slug:** `impermeabilizaciones`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/impermeabilizaciones`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Dónde (terraza / cubierta / muro), si hay **filtración activa**, y si se trabaja **sobre sistema antiguo** — visita / presupuesto.

### Драйверы (§3a)

1. Zona: terraza · cubierta · muro · interior  
2. Filtración activa vs prevención  
3. Sobre impermeabilización antigua: dejar / retirar  
4. Acabado final (pavimento sí/no)  
5. m² + acceso  

**Frontera:** reforma terraza completa → `reformas-terrazas-balcones`; baño plato obra → `reformas-banos`.

## Качество

- [x] Драйверы · [x] sobreAntigua/acabado con acción · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Impermeabilizaciones**. CTA: `/alcance-proyecto/impermeabilizaciones`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Zona | Dónde + estado + sistema |
| 2 | Escala | m², acceso |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `zona` | ¿Dónde impermeabilizar? | single **req** | `terraza` · `cubierta` · `muro` · `interior` · `varios` · `no-lo-se` | Sistema |
| `motivo` | Motivo | single **req** | `filtracion-activa` · `prevencion` · `antes-de-suelo` · `no-lo-se` | Urgencia |
| `sobreAntigua` | Sistema antiguo | single **req** | `no-hay` · `dejar-sobre` · `retirar` · `parcial` · `no-lo-se` | FAQ crítico |
| `acabado` | Acabado después | single **req** | `sin-pavimento` · `con-pavimento` · `solo-proteccion` · `no-lo-se` | Oficios / handoff terraza |
| `sistema` | Sistema (si lo sabéis) | single опц. | `lamina` · `liquida` · `asesorar` · `no-lo-se` | Preferencia material |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `tamanoModo` | ¿Cómo conocéis los m²? | single **req** | `m2-aprox` · `adjunto` · `medir-visita` | Escala |
| `tamanoValor` | m² aprox. | text опц. | | Triage |
| `acceso` | Acceso a la zona | single **req** | `facil` · `dificil` · `altura-andamio` · `no-lo-se` | Logística |
| `tipoInmueble` | Inmueble | single **req** | `piso` · `casa` · `comunidad` · `no-lo-se` | Quién decide |
| `notas` | Vecinos abajo / plazos / comunidad | text опц. ≤400 | | Sorpresas |

## Documentos

Fotos zona húmeda / manchas techo inferior; croquis m².

## Pendiente summary

- `motivo=filtracion-activa` → visita prioritaria  
- `acabado=con-pavimento` → sync terrazas si hay suelo nuevo  
- `sobreAntigua=retirar` → más obra / residuos  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
