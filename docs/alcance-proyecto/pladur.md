# Alcance — Pladur y falsos techos

**Slug:** `pladur`  
**Статус:** `draft`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/pladur`  
**Questions:** `approved` (2026-11-17, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

## Цель опросника

Separar **tabique / falso techo / trasdosado**, si lleva **aislamiento** o placa **húmeda**, y si el acabado queda listo para pintura — para presupuesto / visita sin brief de diseño.

### Драйверы цены этой leaf (§3a)

1. Tipo de trabajo: tabique nuevo · falso techo continuo · desmontable · trasdosado  
2. Aislamiento (lana) sí/no  
3. Zona húmeda → placa hidrófuga  
4. m² / ml / altura especial  
5. Paso de instalaciones (electricidad embebida)  
6. Acabado: solo montaje vs listo para pintar (juntas/alisado)

**Frontera:** pintura / papel después → otros leaf; no sustituye albañilería de carga.

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate §6

- [x] Цель + драйверы §3a  
- [x] Campos con acción (no si·no vacío)  
- [x] Бюджет §4 (~12 body)  
- [x] Frontera pintura / papel / electricidad  

## Uso ops

Label: **Pladur y falsos techos**.

CTA: `/alcance-proyecto/pladur`.

## Шаги формы

| # | Шаг | Фокус |
|---|-----|--------|
| 1 | Tipo de pladur | Qué construir + aislamiento + zona |
| 2 | Medidas y acabado | Tamaño, instalaciones, listo pintura |
| 3–4 | Documentos + Contacto | shared |

### Paso 1 — Tipo de pladur

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `trabajoTipo` | ¿Qué necesitáis? | single **req** | `tabique` · `falso-techo-continuo` · `falso-techo-desmontable` · `trasdosado` · `varios` · `no-lo-se` | Tir y oficios |
| `detalleVarios` | ¿Qué combináis? | multi ≤4 опц. | `tabique` · `falso-techo` · `trasdosado` · `no-lo-se` | Visible si `trabajoTipo=varios`; evita abstracto «objetivo» |
| `aislamiento` | ¿Aislamiento (lana) en el pladur? | single **req** | `si-acustico` · `si-termico` · `ambos` · `no` · `no-lo-se` | Coste material + grosor |
| `zonaHumeda` | ¿Zona húmeda? | single **req** | `seca` · `bano` · `cocina` · `ambas` · `no-lo-se` | Placa hidrófuga |
| `huecos` | Huecos en el tabique | single **req** | `ninguno` · `puerta` · `ventana` · `cristal` · `varios` · `no-aplica` · `no-lo-se` | Remates / herrajes |

### Paso 2 — Medidas y acabado

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `tamanoModo` | ¿Cómo conocéis el tamaño? | single **req** | `m2-aprox` · `metros-lineales` · `adjunto` · `medir-visita` | Escala |
| `tamanoValor` | Valor aprox. | text опц. | Si m2 o ml | Triage |
| `alturaEspecial` | ¿Altura especial / techos muy altos? | single **req** | `estandar` · `alta` · `doble-altura` · `no-lo-se` | Andamio / plazo |
| `instalaciones` | Instalaciones en el pladur | single **req** | `ya-pasadas` · `pasar-electricidad` · `pasar-otras` · `sin-instalaciones` · `no-lo-se` | Coordinación oficios |
| `acabado` | ¿Hasta dónde llega el trabajo? | single **req** | `solo-montaje` · `juntas-y-alisado` · `listo-pintura` · `no-lo-se` | Frontera pintura |
| `ascensor` | ¿Ascensor para placas? | single **req** | `si` · `no` · `no-lo-se` | Placas son voluminosas |
| `notas` | ¿Algo crítico (registro, local comercial, plazos)? | text опц. ≤400 | | Sorpresas |

## Documentos

- Fotos del espacio / techo actual  
- Croquis de tabique o distribución deseada  
- Foto rellano si sin ascensor  

## Pendiente summary

- `zonaHumeda` ∈ {bano, cocina, ambas} → placa especial  
- `acabado=listo-pintura` → sync pintura  
- `instalaciones=pasar-electricidad` → aviso electricista  
- `trabajoTipo=falso-techo-desmontable` → otro sistema (local)  
- `trabajoTipo=varios` + sin `detalleVarios` → pedir en WA  

## DoD

- [x] Questions: approved  
- [x] Página + submit (draft; sin CTA desde solicitud)  
- [ ] PLAN `live`  

## Открытые

| Вопрос | Заметка |
|--------|---------|
| ¿Preguntar tipo de local vs vivienda? | Cubierto en notas; añadir single si hay demanda comercial |
| Feedback Irina | На сайте, в рабочем порядке |\r\n