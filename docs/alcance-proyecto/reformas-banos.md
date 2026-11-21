# Alcance — Reformas de baños

**Slug:** `reformas-banos`  
**Статус:** `draft` (форма на сайте; без CTA из заявки)  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/reformas-banos`  
**Questions:** `approved` (2026-11-17, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

## Цель опросника

Понять **cuántos baños**, integral vs parcial, **plato vs bañera**, si hay que **impermeabilizar / mover desagües**, и si es el **único baño** en casa — para decidir visita / presupuesto cerrado sin 5 vueltas por WA.

### Драйверы цены этой leaf (§3a)

1. Plato de ducha vs bañera (sobre todo **bañera → plato**)  
2. Impermeabilización / plato de obra / riesgo filtraciones  
3. Fontanería: mismas tomas vs mover inodoro-lavabo vs rehacer desagües  
4. Nº de baños / aseo vs baño completo  
5. Único baño en la vivienda (calendario / fases)  
6. Quién aporta sanitarios y alicatado (cliente vs Reformix)  

**Frontera leaf:** `solo-alicatado` extremo без sanitarios/fontanería → Irina puede derivar a leaf `alicatado` por WA (v1: un solo URL baños, flag en summary). No auto-redirect.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate §6

- [x] Цель ясна (presupuesto / visita)
- [x] Драйверы leaf §3a заполнены *до* детализации полей
- [x] У каждого body-поля есть «зачем Irina»
- [x] Каждый вопрос ≥1 критерий §2 + не банальный si/no oficio
- [x] Нет антипаттернов §3; нет дубля shared Contacto
- [x] Бюджет §4 ок (~14 body, 3 шага; 1 free text)
- [x] Conditional: `tamanoValor` solo si hace falta
- [x] Documentos: понятно, что помогает
- [x] Frontera `alicatado` / fontanería leaf — см. «Открытые»

### R1 — что убрали / заменили (2026-11-17)

| Было | Проблема | Стало |
|------|----------|--------|
| Multi `incluye` (13 опций) | Свалка >8; дублирует тип | `alcanceTipo` + `zonaDucha` + `sanitarios` ≤5 + `acabados` ≤4 |
| `fontaneria` / `electricidad` si·no·parcial | Банально | Опции con **acción** (mismas tomas / mover / rehacer) |
| `cambioDistribucion` si·no | Абстрактно | `cambioLayout` con mover sanitarios / redistribuir |
| `impermeabilizacion` si·no | Слабый сигнал | Варианты plato obra / dudas filtraciones |
| `estadoActual` + `notas` | 2 free text | Один `notas` |
| `comunidad` | Слабый до visita | Fuera (WA si hace falta) |
| Generic «parcial» | Sin ancla | `parcial-acabados` / `cambio-plato-banera` / `solo-sanitarios` |

## Uso ops

Как в [`_spec-template.md`](./_spec-template.md). Label: **Reformas de baños**.

CTA (черновик ES):

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar un presupuesto de reforma de baño necesitamos unos datos del proyecto.  
> Cuestionario: `…/alcance-proyecto/reformas-banos`

## Шаги формы

Shared: Documentos + Contacto (nombre, phone, email, dirección, urgencia, horario, habitada) — **no** duplicar.

| # | Шаг (ES UI) | Фокус | Обязательность |
|---|-------------|--------|----------------|
| 1 | Alcance | Cuántos, tipo, layout, materiales | required core |
| 2 | Zona húmeda | Ducha/bañera, impermeab., fontanería, sanitarios, acabados | required core |
| 3 | Medidas y obra | m², único baño, acceso escombros | required core |
| 4 | Documentos | shared | optional files |
| 5 | Contacto | shared | required |

### Paso 1 — Alcance

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `tipoEstancia` | ¿Qué espacios reformáis? | single **req** | `bano` · `aseo` · `bano-y-aseo` · `varios-banos` · `no-lo-se` | Escala + tipología (aseo ≠ baño completo) |
| `numEstancias` | ¿Cuántos baños / aseos entran en esta obra? | single **req** | `1` · `2` · `3+` | Multiplica plazo y oficios |
| `alcanceTipo` | ¿Qué tipo de reforma? | single **req** | `integral` (vaciar + instalaciones + acabados + sanitarios) · `parcial-acabados` (alicatado/suelo/pintura; sanitarios se quedan) · `cambio-plato-banera` (foco ducha/bañera ± obra húmeda) · `solo-sanitarios` (cambio aparatos, obra mínima) · `no-lo-se` | Tir precio / duración |
| `cambioLayout` | ¿Se mantiene la distribución? | single **req** | `igual` · `mover-sanitarios` (inodoro / lavabo / desagües) · `redistribuir` · `no-lo-se` | Coste fontanería + visita |
| `materialesCliente` | ¿Quién aporta sanitarios, grifería y azulejos? | single **req** | `reformix` · `cliente` · `mixto` · `no-lo-se` | Compra vs solo mano de obra |

### Paso 2 — Zona húmeda

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `zonaDucha` | Ducha / bañera | single **req** | `plato-se-queda` · `plato-nuevo` · `banera-a-plato` · `banera-se-queda` · `banera-nueva` · `no-aplica` · `no-lo-se` | Driver #1 FAQ; obra y plazo |
| `impermeabilizacion` | Impermeabilización / filtraciones | single **req** | `plato-obra` (plato de obra / extraplano) · `dudas-filtraciones` (humedad / moho actual) · `no-necesario` · `no-lo-se` | Riesgo serio; casi siempre visita si dudas |
| `fontaneriaAlcance` | Fontanería / desagües | single **req** | `no-tocar` · `mismas-tomas` · `mover-tomas` · `rehacer-desagues` · `no-lo-se` | Oficios; no basta si/no |
| `electricidadAlcance` | Electricidad en el baño | single **req** | `no-tocar` · `mas-puntos-luz` · `extractor` · `rehacer-zona` · `no-lo-se` | Extractor / normativa zona húmeda |
| `sanitarios` | Aparatos que se cambian | multi ≤5 | `inodoro` · `lavabo-mueble` · `griferia` · `mampara` · `ninguno` | Состав без свалки de 13 |
| `acabados` | Acabados de obra | multi ≤4 | `alicatado` · `suelo` · `pintura-techo` · `pladur` · `ninguno` | Albañilería zona húmeda |

### Paso 3 — Medidas y obra

| id | label | тип | опции / notes | зачем Irina |
|----|-------|-----|---------------|-------------|
| `tamanoModo` | ¿Cómo conoces el tamaño? | single **req** | `m2-aprox` · `adjunto` · `medir-visita` | Escala |
| `tamanoValor` | m² aproximados | text/number опц. | Si `m2-aprox` | Triage |
| `habitabilidad` | Durante la obra, ¿hay otro baño usable? | single **req** | `otro-bano-ok` · `unico-bano` · `provisional` · `no-lo-se` | Calendario / expectativa (landing: «poco tiempo sin baño») |
| `ascensor` | ¿Ascensor para escombros y material? | single **req** | `si` · `no` · `no-lo-se` | Logística (aún no en shared) |
| `descarga` | ¿Descarga cerca (parking / entrada)? | single **req** | `si` · `no` · `no-lo-se` | Idem |
| `notas` | ¿Algo crítico (humedades, comunidad, obra ya empezada)? | text опц. ≤400 | | Sorpresas |

**Required body ≈ 12–13.** Dentro de §4.

## Documentos (ожидаемые)

- **Fotos estado actual** (recomendado): vista general + plato/bañera + detalle juntas/humedad si hay
- Croquis / medidas a mano (si `tamanoModo=adjunto`)
- Fichas sanitarios / azulejos si ya elegidos (`materialesCliente=cliente|mixto`)
- Foto rellano / ascensor si el acceso es dudoso (opcional)

## Pendiente en summary (builders, D2)

- `zonaDucha=banera-a-plato` → flag obra húmeda típica  
- `impermeabilizacion` ∈ {plato-obra, dudas-filtraciones} → visita / pendiente técnico  
- `cambioLayout=mover-sanitarios|redistribuir` → visita casi segura  
- `habitabilidad=unico-bano` → plazos / fases en reply  
- `alcanceTipo=parcial-acabados` + `sanitarios` solo `ninguno` + `fontaneriaAlcance=no-tocar` → posible handoff leaf `alicatado`  
- Sin fotos + `impermeabilizacion=dudas-filtraciones` → pedir fotos en WA  

## Каналы / код

- Page: `app/alcance-proyecto/reformas-banos/page.tsx` (`noindex`)
- Form: `AlcanceBanosForm` (+ shared `alcance-form-ui`)
- Body/summary: `lib/alcance-banos.ts`
- API: `POST /api/alcance` + `service=reformas-banos`
- Registry: `draft` (Questions approved; CTA/`live` — по спросу)

## DoD

- [x] Вопросы утверждены (**Questions: approved**)
- [x] Страница `noindex`
- [x] Submit → Telegram + Gmail (+ Maps/vCard)
- [ ] «Siguiente paso» из заявки при `service=reformas-banos`
- [x] Нет confirmation mail клиенту
- [ ] Матрица PLAN = `live`; README

## Открытые по этой услуге

| Вопрос | Заметка |
|--------|---------|
| ¿CTA automático a leaf `alicatado`? | v1: no; flag summary + Irina en WA |
| ¿Preguntar calefacción / toallero eléctrico? | Fuera v1 (ruido); si aparece mucho en WA → añadir post-rétro |
| Feedback Irina | На сайте, в рабочем порядке |\r\n