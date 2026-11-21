# Alcance — Reformas integrales de pisos

**Slug:** `reformas-integrales-pisos`  
**Статус:** `draft`  
**URL:** `https://www.reformix.barcelona/alcance-proyecto/reformas-integrales-pisos`  
**Questions:** `approved` (2026-11-17, Anatoly / R1) — feedback Irina на сайте в рабочем порядке ([`question-quality.md`](./question-quality.md))

## Цель опросника

Triage de **escala** (m², redistribución, cocina/baño, vivir durante obra) para decidir visita / fase 0 — **no** un brief de interiorismo completo ni sustituir oпросники cocinas/baños.

### Драйверы цены этой leaf (§3a)

1. m² del piso  
2. Redistribución (tirar tabiques / abrir cocina) vs solo acabados  
3. Alcance: integral completa vs parcial (qué estancias)  
4. Incluye cocina y/o baño(s) — oficios húmedos  
5. ¿Se puede vivir durante la obra? (FAQ: no recomendable en integral)  
6. Estado: vacío / habitado / obra ya empezada  

**Frontera:** detalle técnico cocina/baño → tras triage Irina puede mandar `reformas-cocinas` / `reformas-banos`. No duplicar esos bodies aquí.  
No confundir con `rehabilitacion-casas` (casa unifamiliar).

## Качество вопросов

Канон: [`question-quality.md`](./question-quality.md).

### Чеклист gate §6

- [x] Цель triage (no «diseña mi piso»)  
- [x] Драйверы §3a  
- [x] Sin estética / colores; 1 free text  
- [x] Бюджет §4 (~12 body) — justificado: integral = más campos de escala  
- [x] Frontera cocinas / baños / casas  

## Uso ops

Label: **Reformas integrales de pisos**.

CTA:

> Hola {primerNombre},  
> Gracias por escribirnos. Para preparar la visita / un primer alcance de la reforma integral del piso necesitamos unos datos.  
> Cuestionario: `…/alcance-proyecto/reformas-integrales-pisos`

## Шаги формы

| # | Шаг | Фокус |
|---|-----|--------|
| 1 | Alcance del piso | Escala + redistribución + estancias clave |
| 2 | Obra y convivencia | Vivir durante obra, estado, acceso |
| 3–4 | Documentos + Contacto | shared |

### Paso 1 — Alcance del piso

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `alcanceTipo` | ¿Qué tipo de reforma buscáis? | single **req** | `integral-completa` · `parcial-varias-estancias` · `redistribucion-foco` (tirar/abrir) · `acabados-sin-tirar` · `no-lo-se` | Tir / licencia |
| `metrosPiso` | m² aprox. del piso | single **req** | `hasta-60` · `60-80` · `80-100` · `100-120` · `mas-120` · `no-lo-se` | Escala plazo (FAQ 80 m² ≈ 3–4 meses) |
| `redistribucion` | ¿Se cambia la distribución? | single **req** | `no` · `abrir-cocina` · `tirar-tabiques` · `cambiar-mucho` · `no-lo-se` | Estructura / visita |
| `incluyeHumedas` | ¿Entran cocina y/o baños en esta reforma? | single **req** | `cocina-y-banos` · `solo-cocina` · `solo-banos` · `ninguna` · `no-lo-se` | Oficios; luego link leaf |
| `numBanos` | ¿Cuántos baños / aseos se tocan? | single опц. | `0` · `1` · `2` · `3+` · `no-lo-se` | Visible si incluye baños |
| `estanciasTocadas` | ¿Qué estancias entran? | multi ≤6 опц. | `cocina` · `banos` · `salon` · `dormitorios` · `pasillo` · `otro` | Visible si `parcial-varias-estancias` / `acabados-sin-tirar` / `no-lo-se` |
| `materiales` | ¿Quién aporta materiales principales? | single **req** | `reformix-llave` · `cliente-mixto` · `cliente-casi-todo` · `no-lo-se` | Modelo oferta |

### Paso 2 — Obra y convivencia

| id | label | тип | опции | зачем Irina |
|----|-------|-----|-------|-------------|
| `estadoVivienda` | Estado actual del piso | single **req** | `vacio` · `habitado` · `obra-empezada` · `no-lo-se` | Planificación |
| `vivirDuranteObra` | ¿Pensáis vivir en el piso durante la obra? | single **req** | `no` · `si` · `parcial-fases` · `no-lo-se` | Expectativa (FAQ desaconseja en integral) |
| `plano` | ¿Tenéis plano o croquis? | single **req** | `si-adjunto` · `solo-fotos` · `medir-visita` · `no-lo-se` | Prep visita |
| `ascensor` | ¿Ascensor para escombros? | single **req** | `si` · `no` · `no-lo-se` | Logística |
| `descarga` | ¿Descarga / contenedor cerca? | single **req** | `si` · `no` · `no-lo-se` | Contenedor / parking |
| `notas` | ¿Algo crítico (comunidad estricta, plazos de mudanza, estructura)? | text опц. ≤400 | | Sorpresas |

## Documentos

- Fotos generales (salón, cocina, baño, pasillo)  
- Plano / croquis si hay  
- Nota de comunidad / licencia solo si el cliente ya la tiene (opcional)  

## Pendiente summary

- `redistribucion` ∈ {tirar-tabiques, cambiar-mucho, abrir-cocina} → visita  
- `vivirDuranteObra=si` + `alcanceTipo=integral-completa` → alinear expectativa  
- `incluyeHumedas` ≠ ninguna → sugerir cuestionarios cocinas/baños tras primera respuesta  
- `metrosPiso=no-lo-se` + sin plano → pedir fotos/m² en WA  

## DoD

- [x] Questions: approved  
- [x] Página + submit (draft; sin CTA desde solicitud)  
- [ ] PLAN `live`  

## Открытые

| Вопрос | Заметка |
|--------|---------|
| ¿Campo licencia/comunidad obligatorio? | No v1 — en notas; Irina lo cierra en visita |
| ¿Auto-enviar links cocinas/baños? | v1 solo flag en summary |
| Feedback Irina | На сайте, в рабочем порядке |\r\n