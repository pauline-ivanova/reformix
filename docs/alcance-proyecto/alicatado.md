# Alcance — Alicatado y solados

**Slug:** `alicatado`  
**Статус:** `draft`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/alicatado`  
**Questions:** `approved` (2026-11-17, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

## Цель опросника

Saber **paredes / suelo / ambos**, zona (baño/cocina), si hay **derribo o alicatar sobre existente**, formato y quién aporta material — para presupuesto / visita (FAQ: sobre azulejo antiguo, gran formato).

### Драйверы цены этой leaf (§3a)

1. Paredes vs suelo vs ambos  
2. Zona húmeda (baño / cocina) vs seca  
3. Soporte: derribo vs sobre azulejo antiguo vs soporte nuevo  
4. Formato (estándar vs gran formato / rectificado)  
5. Quién aporta cerámica  
6. Impermeabilización / pendientes en ducha  

**Frontera:** reforma baño/cocina integral → leaf `reformas-banos` / `reformas-cocinas` si hay fontanería+sanitarios; aquí solo revestimiento/pavimento.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate §6

- [x] Цель + драйверы §3a  
- [x] Sin multi «qué incluye» de 12 ítems  
- [x] Бюджет §4 (~12 body; derribo unificado en `soporte`)  
- [x] Frontera baños / cocinas  

## Uso ops

Label: **Alicatado y solados**.

CTA: `/alcance-proyecto/alicatado`.

## Шаги формы

| # | Шаг | Фокус |
|---|-----|--------|
| 1 | Alcance y soporte | Qué alicatar + base |
| 2 | Material y medidas | Formato, m², acceso |
| 3–4 | Documentos + Contacto | shared |

### Paso 1 — Alcance y soporte

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `superficie` | ¿Qué hay que alicatar? | single **req** | `paredes` · `suelo` · `paredes-y-suelo` · `no-lo-se` | Tir |
| `zona` | ¿En qué zona? | single **req** | `bano` · `cocina` · `ambas` · `otra-seca` · `no-lo-se` | Humedad / pendiente |
| `soporte` | ¿Qué pasa con el revestimiento / suelo actual? | single **req** | `derribo-reformix` (quitamos + escombros) · `derribo-cliente` · `sobre-antiguo` · `soporte-nuevo` (obra reciente) · `ya-retirado` · `no-lo-se` | FAQ crítico; unifica derribo/desescombro |
| `impermeabilizacion` | Impermeabilización / pendientes | single **req** | `plato-ducha` · `dudas-humedad` · `no-necesaria` · `no-aplica` · `no-lo-se` | Riesgo filtraciones |

### Paso 2 — Material y medidas

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `formato` | Formato del material | single **req** | `estandar` · `gran-formato` · `rectificado` · `mosaico` · `no-lo-se` | Tiempo / nivelación |
| `aporteMaterial` | ¿Quién aporta azulejos / suelo? | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs MO |
| `tamanoModo` | ¿Cómo conocéis los m²? | single **req** | `m2-aprox` · `adjunto` · `medir-visita` | Escala |
| `tamanoValor` | m² aprox. | text опц. | Si `m2-aprox` | Triage |
| `ascensor` | ¿Ascensor para material y escombros? | single **req** | `si` · `no` · `no-lo-se` | Logística |
| `descarga` | ¿Descarga cerca? | single **req** | `si` · `no` · `no-lo-se` | Contenedor / parking |
| `notas` | ¿Cortes especiales, desnivel, plazos? | text опц. ≤400 | | Sorpresas |

## Documentos

- Fotos estado actual (juntas, desniveles, humedad)  
- Ficha / foto del material elegido si aporta cliente  
- Croquis con medidas  

## Pendiente summary

- `soporte=sobre-antiguo` → validar adherencia / visita  
- `formato=gran-formato|rectificado` → más horas / nivel  
- `zona=bano` + `impermeabilizacion=plato-ducha` → sync baños si hay plato obra  
- Sin m² + sin fotos → pedir Documentos  

## DoD

- [x] Questions: approved  
- [x] Página + submit (draft; sin CTA desde solicitud)  
- [ ] PLAN `live`  

## Открытые

| Вопрос | Заметка |
|--------|---------|
| ¿Separar solado exterior/terraza? | No v1 — leaf terrazas si aparece demanda |
| Feedback Irina | На сайте, в рабочем порядке |\r\n