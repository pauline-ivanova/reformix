# Alcance — Reformas de cocinas

**Slug:** `reformas-cocinas`  
**Статус:** `draft` (форма на сайте; без CTA из заявки)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/reformas-cocinas`  
**Questions:** `approved` (2026-11-17, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

## Цель опросника

Отличить **integral / parcial / muebles+encimera / solo instalaciones**, понять смену распределения (mover agua / abrir al salón) и кто aporta muebles/encimera — чтобы Irina решить visita vs presupuesto cerrado и не путать с leaf montaje.

### Драйверы цены этой leaf (§3a)

1. Layout: igual vs mover agua vs abrir al salón / redistribuir  
2. Encimera (laminada vs piedra/mármol)  
3. Fontanería / electricidad: mismas tomas vs mover vs rehacer  
4. Gas vs inducción + extracción/conducto  
5. Quién aporta muebles (Reformix vs cliente → frontera montaje)  
6. Uso de cocina durante la obra  

**Перепроверка §3a (2026-11-17):** ок — драйверы в полях; нет multi-свалки / si·no oficio; 1 free text. Questions approved.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate §6

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы leaf §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared Contacto (имя/адрес/urgencia)
- [x] Бюджет §4 ок (~14 body, 3 шага; 1 free text)
- [x] Conditional: `marcaMuebles` / `tamanoValor` только если нужны
- [x] Documentos: понятно, что помогает
- [x] Граница с montaje: см. «Открытые» + `mueblesPlan`

### R1 — что убрали / заменили (2026-11-17)

| Было | Проблема | Стало |
|------|----------|--------|
| Multi `incluye` (11 опций) | >8 опций; дублирует тип reforma | Тип + layout + acabados (≤5) + технические singles |
| `fontaneria` / `electricidad` si·no | Банально; 80% `no-lo-se` без next step | Опции про **mover tomas / mismas tomas / rehacer** |
| `estadoActual` + `notas` (2 free text) | Бюджет §4 | Один optional `notas` |
| `comunidad` | Слабый сигнал до visita | Убрали; при необходимости — WA |
| `metrosAprox` alone | Кухня часто в **ml** модулей | `tamanoModo` + valor (m² **или** ml) |
| Generic «qué incluye» | Не специфика объекта | `cambioLayout`, `encimera`, `cocinaGas`, `extraccion`, `cocinaDuranteObra` |

## Uso ops

Как в [`_spec-template.md`](./_spec-template.md). Label в subject: **Reformas de cocinas**.

CTA из заявки (черновик ES):

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar un presupuesto de reforma de cocina necesitamos unos datos del proyecto.  
> Cuestionario: `…/alcance-proyecto/reformas-cocinas`

## Шаги формы

Shared: Documentos + Contacto (nombre, phone, email, dirección obra, urgencia, horario, habitada) — **не** дублировать в body.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | Alcance | Тир + layout + muebles | required core |
| 2 | Técnica de cocina | Encimera, agua, luz, gas, extracción, acabados | required core |
| 3 | Medidas y obra | Tamaño, uso durante obra, acceso escombros | required core |
| 4 | Documentos | shared | optional files |
| 5 | Contacto | shared | required |

### Paso 1 — Alcance

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `alcanceTipo` | ¿Qué tipo de reforma de cocina buscas? | single **req** | `integral` (vaciar + instalaciones + muebles/acabados) · `parcial-acabados` (alicatado/suelo/pintura; muebles se quedan) · `muebles-encimera` (cambio de muebles ± encimera; instalaciones mínimas) · `solo-instalaciones` (fontanería/electricidad/extracción, sin muebles nuevos) · `no-lo-se` | Тир цены, сроки, oficios |
| `cambioLayout` | ¿Se mantiene la distribución actual? | single **req** | `igual` · `mover-agua` (fregadero / lavavajillas / tomas) · `abrir-salon` (derribo / abrir al salón-comedor) · `redistribuir` (cambia layout completo) · `no-lo-se` | Главный драйвер obra / licencia / plazo |
| `mueblesPlan` | ¿Qué pasa con los muebles de cocina? | single **req** | `nuevos-reformix` · `nuevos-cliente` (cliente compra / ya compró) · `reutilizar` · `no-aplica` · `no-lo-se` | Carpintería vs leaf **montaje**; compra vs MO |
| `marcaMuebles` | Marca / tienda de los muebles | text опц. | Показывать если `mueblesPlan=nuevos-cliente` (IKEA, Santos, etc.) | Familiaridad sistema / handoff montaje |
| `materialesCliente` | ¿Quién aporta encimera, electrodomésticos y acabados? | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs solo mano de obra |

### Paso 2 — Técnica de cocina

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `encimera` | Encimera | single **req** | `no-cambia` · `laminada` (montaje con muebles) · `piedra-cuarzo` (suele ir marmolista) · `porcelanico` · `no-lo-se` · `no-aplica` | Oficios / plazo / pendiente marmolistas |
| `fontaneriaAlcance` | Fontanería en la cocina | single **req** | `no-tocar` · `mismas-tomas` (solo conectar fregadero/lavavajillas) · `mover-tomas` · `rehacer` · `no-lo-se` | Oficios + si layout «igual» но tomas no cuadran |
| `electricidadAlcance` | Electricidad en la cocina | single **req** | `no-tocar` · `mas-tomas` · `adaptar-placa-horno` · `rehacer-zona` · `no-lo-se` | Placa inducción / horno / nevera — potencia |
| `cocinaGas` | ¿Cocinas con gas o vitro/inducción? | single **req** | `gas` · `induccion-vitro` · `mixto` · `no-lo-se` · `no-aplica` | Oficio gas / normativa / extracciones |
| `extraccion` | Campana / extracción | single **req** | `conducto-ok` · `nuevo-conducto` · `recirculacion` · `sin-campana` · `no-lo-se` | Obra sucia / pladur / fachada |
| `acabados` | Acabados que entran (pared / suelo) | multi ≤5 | `alicatado` · `suelo` · `pintura` · `pladur` · `ninguno` | Состав albañilería без «включает всё подряд» |

### Paso 3 — Medidas y obra

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `tamanoModo` | ¿Cómo conoces el tamaño? | single **req** | `m2-aprox` · `metros-lineales` (frente de muebles) · `adjunto` (plano/croquis) · `medir-visita` | Escala oferta; ml часто точнее m² для cocina |
| `tamanoValor` | Valor aproximado | text/number опц. | Req. si `m2-aprox` o `metros-lineales` (ej. `9 m²` / `3,5 ml`) | Цифра для triage |
| `cocinaDuranteObra` | Durante la obra, ¿cómo cocináis? | single **req** | `sin-cocina-ok` · `provisional` (placa/micro en otro sitio) · `otra-vivienda` · `no-lo-se` | Calendario / fases / expectativa cliente |
| `ascensor` | ¿Hay ascensor para escombros y material? | single **req** | `si` · `no` · `no-lo-se` | Логистика (как montaje; пока не в shared Contacto) |
| `descarga` | ¿Se puede descargar cerca (parking / entrada)? | single **req** | `si` · `no` · `no-lo-se` | Idem |
| `notas` | ¿Algo crítico que debamos saber? | text опц. ≤400 | Не «cuéntanos tu proyecto» — только риск/ограничение | Сюрпризы (comunidad estricta, obra ya empezada…) |

**Required body ≈ 12** (с учётом conditional `marcaMuebles`/`tamanoValor` не всегда). В лимите §4.

## Documentos (ожидаемые)

- **Fotos estado actual** (recomendado): ángulo general + zona fregadero + toma campana si se ve
- Plano / croquis / captura diseño tienda (si `tamanoModo=adjunto` o muebles cliente)
- Presupuesto / packing list muebles o encimera (si aporta cliente)
- Foto del rellano / ascensor si el acceso es dudoso (opcional)

## Pendiente en summary (логика для builders, D1)

Примеры флагов для Irina (не вопросы формы):

- `cambioLayout` ∈ {abrir-salon, redistribuir, mover-agua} → visita casi segura
- `encimera=piedra-cuarzo` → pendiente marmolistas
- `mueblesPlan=nuevos-cliente` + marca IKEA/Leroy → sugerir cruzar con montaje / WA
- `extraccion=nuevo-conducto` + `cocinaGas=gas` → riesgo oficios
- `tamanoModo=medir-visita` + sin fotos → pedir fotos en Documentos / WA
- `alcanceTipo=muebles-encimera` + `fontaneriaAlcance=no-tocar` + `electricidadAlcance=no-tocar` → возможный handoff montaje

## Каналы / код

- Page: `app/alcance-proyecto/reformas-cocinas/page.tsx` (`noindex`)
- Form: `AlcanceCocinasForm`
- Body/summary: `lib/alcance-cocinas.ts`
- API: `POST /api/alcance` + `service=reformas-cocinas`
- Registry: `draft` (Questions approved; CTA/`live` — по спросу)

## DoD

- [x] Вопросы утверждены (**Questions: approved**)
- [x] Страница `noindex`
- [x] Submit → Telegram + Gmail (+ Maps/vCard)
- [ ] «Siguiente paso» из заявки при `service=reformas-cocinas`
- [x] Нет confirmation mail клиенту
- [ ] Матрица PLAN = `live`; README

## Открытые по этой услуге

| Вопрос | Заметка |
|--------|---------|
| `muebles-encimera` + sin instalaciones → ¿CTA a montaje? | v1: один URL cocinas; в summary flag + Irina decide (WA / montaje link). Не редиректить форму автоматом. |
| ¿Subir `ascensor`/`descarga` al shared shell? | Да, когда вынесем UI shell в D1; пока в body как montaje |
| Feedback Irina | На сайте, в рабочем порядке |\r\n