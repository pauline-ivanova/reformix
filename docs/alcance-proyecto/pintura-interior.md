# Alcance — Pintura interior

**Slug:** `pintura-interior`  
**Статус:** `draft` (форма на сайте; без CTA из заявки)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/pintura-interior`  
**Questions:** `approved` (2026-11-17, Anatoly / R1b) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

## Цель опросника

Отличить **vivienda completa vs estancias**, уровень **preparación de soporte**, si entra **carpintería**, y quién aporta pintura — para presupuesto / visita sin preguntar «¿qué color te gusta?» como brief.

### Драйверы цены этой leaf (§3a)

1. Alcance: piso entero vs N habitaciones / techos  
2. Estado del soporte (listo / grietas / post-obra / humedad)  
3. Preparación: masilla+lijado+imprimación vs solo capas de pintura  
4. Carpintería (puertas, marcos, radiadores) sí/no  
5. Quién aporta pintura / colores ya elegidos  
6. Vivienda habitada (protección muebles/suelos)

**Frontera:** no sustituye leaf `instalacion-papel-pintado` ni pladur; si base es pladur recién hecho → flag coordinación.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate §6

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы leaf §3a
- [x] «зачем Irina» en cada campo
- [x] Sin si/no oficio vacío; sin multi-свалки
- [x] Бюджет §4 (~11 body, 2 pasos + shared)
- [x] Documentos claros
- [x] Frontera papel / pladur — «Открытые»

## Uso ops

Label subject: **Pintura interior**.

CTA ES:

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar un presupuesto de pintura interior necesitamos unos datos del proyecto.  
> Cuestionario: `…/alcance-proyecto/pintura-interior`

## Шаги формы

Shared: Documentos + Contacto.

| # | Шаг (ES UI) | Фокус |
|---|-------------|--------|
| 1 | Alcance y soporte | Qué pintar + estado paredes |
| 2 | Medidas y obra | m² / habitaciones, habitada, acceso |
| 3 | Documentos | shared |
| 4 | Contacto | shared |

### Paso 1 — Alcance y soporte

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `alcanceTipo` | ¿Qué hay que pintar? | single **req** | `vivienda-completa` · `varias-estancias` · `una-estancia` · `solo-techos` · `solo-carpinteria` · `no-lo-se` | Tir / desplazamiento |
| `estancias` | Estancias (si no es vivienda completa) | multi ≤6 опц. | `salon` · `dormitorios` · `pasillo` · `cocina` · `bano` · `otro` | Visible si no `vivienda-completa` |
| `estadoSoporte` | Estado actual de paredes/techos | single **req** | `listo` (lisas, sin obra reciente) · `grietas-masilla` · `post-obra` (pladur/alisado reciente) · `manchas-humedad` · `papel-o-temple` · `no-lo-se` | Prep time / riesgo |
| `preparacion` | ¿Qué preparación necesitáis? | single **req** | `completa` (masilla, lijado, imprimación) · `ligera` · `solo-pintar` · `no-lo-se` | Cambia precio más que el color |
| `carpinteria` | ¿Qué carpintería se pinta? | single **req** | `no` · `puertas-y-marcos` · `solo-puertas` · `radiadores` · `puertas-y-radiadores` · `no-lo-se` | Esmalte / ritmo distinto a pared |
| `materialPintura` | ¿Quién aporta la pintura? | single **req** | `reformix` · `cliente` · `cliente-color-elegido` · `no-lo-se` | Compra vs MO; marca |

### Paso 2 — Medidas y obra

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `tamanoModo` | ¿Cómo estimáis la superficie? | single **req** | `m2-aprox` · `num-estancias` · `adjunto` · `medir-visita` | Escala |
| `tamanoValor` | Valor (m² o nº estancias) | text опц. | Si m2 o num-estancias | Triage |
| `viviendaHabitada` | Durante la pintura, ¿se vive en casa? | single **req** | `si-proteccion` (muebles/suelos a proteger) · `vacio` · `por-estancias` · `no-lo-se` | Protección / turnos |
| `ascensor` | ¿Ascensor para material? | single **req** | `si` · `no` · `no-lo-se` | Logística |
| `notas` | ¿Algo crítico (techos altos, estuco, plazos)? | text опц. ≤400 | | Sorpresas |

## Documentos

- Fotos paredes/techos (recomendado): defecto + vista general  
- Plano o croquis si varias estancias  
- Referencia color / ficha pintura si aporta cliente  

## Pendiente summary

- `estadoSoporte=manchas-humedad` → visita / no pintar a ciegas  
- `estadoSoporte=post-obra` → coordinar pladur/alisado  
- `preparacion=completa` + sin fotos → pedir fotos  
- `alcanceTipo=solo-carpinteria` → otro ritmo / material  

## Каналы / код

- Page: `app/alcance-proyecto/pintura-interior/page.tsx`
- Form: `AlcancePinturaForm`
- Body: `lib/alcance-pintura.ts`
- Registry: `draft`

## DoD

- [x] Questions: approved  
- [x] Página + submit (CTA lead после `live`)  
- [ ] PLAN `live` + README  

## Открытые

| Вопрос | Заметка |
|--------|---------|
| ¿Preguntar nº de manos? | No v1 — lo decide ofertado tras soporte |
| Feedback Irina | На сайте, в рабочем порядке |\r\n