# Alcance — Reformas de terrazas y balcones

**Slug:** `reformas-terrazas-balcones`  
**Статус:** `spec`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/reformas-terrazas-balcones`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback на сайте в рабочем порядке

## Цель

Separar **impermeabilización / suelo / cerramiento / instalaciones** (agua, luz) y m² — visita / presupuesto. Permiso de comunidad → nota, no tratado legal.

### Драйверы (§3a)

1. Impermeabilización: necesaria / dudas filtraciones / no  
2. Suelo exterior (cerámica, composite, césped…)  
3. Cerramiento / barandilla / toldo  
4. Nuevo punto de agua o electricidad  
5. Terraza vs balcón + m²  

**Frontera:** solo impermeabilizar sin suelo/extras → `impermeabilizaciones`; SATE/fachada casa → `rehabilitacion-casas`.

## Качество

- [x] Драйверы · [x] impermeab. con acción · [x] §4 · [x] feedback на сайте (не gate)

## Uso ops

Label: **Reformas de terrazas y balcones**. CTA: `/alcance-proyecto/reformas-terrazas-balcones`.

## Шаги

| # | Paso | Фокус |
|---|------|--------|
| 1 | Alcance | Impermeab. + suelo + extras |
| 2 | Medidas | m², acceso |

### Paso 1

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `tipoEspacio` | ¿Terraza o balcón? | single **req** | `terraza` · `balcon` · `ambos` · `no-lo-se` | Escala / acceso |
| `alcanceTipo` | ¿Qué reforma? | single **req** | `integral` (impermeab. + suelo ± extras) · `solo-impermeab` · `solo-suelo` · `cerramiento-foco` · `no-lo-se` | Tir |
| `impermeab` | Impermeabilización | single **req** | `necesaria` · `dudas-filtraciones` (manchas / goteras) · `ya-hecha` · `no-necesaria` · `no-lo-se` | Riesgo; visita si dudas |
| `suelo` | Suelo exterior | single **req** | `ceramica` · `composite` · `cesped` · `mantener` · `no-lo-se` | Material / pendiente |
| `extras` | Extras de obra | multi ≤4 | `barandilla` · `cerramiento` · `punto-agua` · `punto-luz` · `toldo` · `ninguno` | Oficios |
| `materiales` | ¿Quién aporta materiales? | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs MO |

### Paso 2

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `tamanoModo` | ¿Cómo conocéis el tamaño? | single **req** | `m2-aprox` · `adjunto` · `medir-visita` | Escala |
| `tamanoValor` | m² aprox. | text опц. | | Triage |
| `acceso` | Acceso de material | single **req** | `ascensor` · `solo-escalera` · `grua-fachada` · `no-lo-se` | Exterior / peso |
| `notas` | Comunidad / plazos / filtraciones a vecinos | text опц. ≤400 | | Sorpresas |

## Documentos

Fotos suelo y encuentros con fachada; detalle humedad si hay.

## Pendiente summary

- `impermeab=dudas-filtraciones` → visita / no cerrar a ciegas  
- `alcanceTipo=solo-impermeab` → posible handoff leaf impermeabilizaciones  
- `extras` con punto-agua/luz → oficios  

## DoD

Questions: approved (2026-11-17). Feedback Irina — на сайте.
