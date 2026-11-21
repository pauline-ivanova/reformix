# Alcance — Instalación de papel pintado

**Slug:** `instalacion-papel-pintado`  
**Статус:** `draft`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/instalacion-papel-pintado`  
**Questions:** `approved` (2026-11-17, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

## Цель опросника

Cerrar si es **colocación nueva / retirada / tras pladur**, estado de la **base**, quién aporta el papel y metros/estancias — para no dar €/m² a ciegas (FAQ landing).

### Драйверы цены этой leaf (§3a)

1. Colocación nueva vs retirada de papel viejo vs ambos  
2. Base: pladur listo / pared pintada / irregular → corrección  
3. Quién aporta el papel (cliente vs Reformix)  
4. Ancho / tipo (53 cm vs 1 m, vinílico, muchos encuentros)  
5. m² o habitaciones  
6. Zona húmeda (baño/cocina salpicadura) — a menudo no conviene  

**Frontera:** tras pladur → coordinación leaf `pladur`; si solo pintura → `pintura-interior`.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate §6

- [x] Цель + драйверы §3a  
- [x] «зачем Irina» / sin banal si·no oficio  
- [x] Бюджет §4 (~12 body, 2 pasos)  
- [x] Frontera pladur / pintura / baño-cocina  

## Uso ops

Label: **Instalación de papel pintado**.

CTA: cuestionario `/alcance-proyecto/instalacion-papel-pintado`.

## Шаги формы

| # | Шаг | Фокус |
|---|-----|--------|
| 1 | Alcance y base | Tipo trabajo + soporte + papel |
| 2 | Medidas y obra | m², estancias, habitada |
| 3–4 | Documentos + Contacto | shared |

### Paso 1 — Alcance y base

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `alcanceTipo` | ¿Qué trabajo necesitáis? | single **req** | `colocacion-nueva` · `retirada-y-colocacion` · `solo-retirada` · `reparacion-parcial` · `no-lo-se` | Tir + residuos |
| `estadoBase` | ¿Cómo está la pared ahora? | single **req** | `pladur-listo` · `pintura-lisa` · `papel-antiguo` · `irregular` (gotelé, grietas, parches) · `no-lo-se` | Corrección base = coste oculto |
| `correccionBase` | Preparación de la base | single **req** | `no-necesaria` · `imprimacion` · `alisar-parcial` · `alisar-completo` · `no-lo-se` | Cambia €/m²; distinto a solo colocar |
| `aportePapel` | ¿Quién aporta el papel? | single **req** | `cliente-ya-tiene` · `cliente-por-elegir` · `reformix` · `no-lo-se` | Logística rollos / plazos |
| `tipoPapel` | Formato / tipo (si ya lo sabéis) | single **опц.** | `rollo-53cm` · `rollo-1m` · `vinilico` · `textil-fibra` · `no-lo-se` | Visible si no `solo-retirada`; tiempo / encuentros |
| `zonaHumeda` | ¿Incluye baño o cocina (zona salpicadura)? | single **req** | `no` · `si-aviso` · `solo-aseo-seco` · `no-lo-se` | Riesgo; a menudo vinílico o pintar |

### Paso 2 — Medidas y obra

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `tamanoModo` | ¿Cómo conocéis la superficie? | single **req** | `m2-aprox` · `num-estancias` · `adjunto` · `medir-visita` | Escala |
| `tamanoValor` | m² o nº estancias | text опц. | Si m2 o num-estancias | Triage |
| `estancias` | Estancias a empapelar | multi ≤6 опц. | `dormitorios` · `salon` · `pasillo` · `recibidor` · `otro` | Ritmo habitación a habitación |
| `usoDuranteObra` | Durante el trabajo | single **req** | `vacio` · `viviendo-por-estancias` · `proteccion-muebles` · `no-lo-se` | Fases (más específico que Contacto `habitada`) |
| `ascensor` | ¿Ascensor para material? | single **req** | `si` · `no` · `no-lo-se` | Logística rollos |
| `notas` | ¿Encuentros difíciles, techos altos, plazos? | text опц. ≤400 | | Sorpresas |

## Documentos

- Fotos de la pared (esquinas, tomas, estado gotelé/papel viejo)  
- Foto / link del papel elegido (si cliente aporta)  
- Plano o croquis si varias habitaciones  

## Pendiente summary

- `estadoBase=irregular` o `correccionBase` ∈ {alisar-parcial, alisar-completo} → visita / no €/m² ciego  
- `zonaHumeda=si-aviso` → validar ficha / alternativa pintura  
- `aportePapel=cliente-por-elegir` → no cerrar fecha hasta material  
- `estadoBase=pladur-listo` → sync con obra pladur  

## DoD

- [x] Questions: approved  
- [x] Página + submit (draft; sin CTA desde solicitud)  
- [ ] PLAN `live`  

## Открытые

| Вопрос | Заметка |
|--------|---------|
| ¿Pedir nº de rollos? | No v1 — se calcula en medida |
| Feedback Irina | На сайте, в рабочем порядке |\r\n