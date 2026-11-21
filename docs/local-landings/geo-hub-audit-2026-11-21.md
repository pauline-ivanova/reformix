# Independent audit — Geo-service + City hubs

> **Superseded for in-scope scores (2026-11-21 evening re-verify).**  
> This pass captured the mid-wave state (~7.3 / ~7.9 geo means) **before** Waves 1–4 copy/entity/hub raise.  
> **Canonical ≥9 verdict:** [`geo-hub-audit-full-2026-11-21.md`](./geo-hub-audit-full-2026-11-21.md).  
> Live re-check same day: `zonas.test` PASS; Influyen=0; FAQ city-spam=0; entities ≥3; BCN districts scenario×4; WA BCN↔SAB twins cleared; peer hubs about/FAQ city-distinct; MVP hubs still ~6 (PLAN §6 — not in 9+ scope).

**Date:** 2026-11-21 (re-pass, independent of prior geo-only scores)  
**Canon:** [`geo-editorial-standard.md`](./geo-editorial-standard.md) §8 · [`playbook-geo.md`](./playbook-geo.md) §1–§3  
**Logic bar:** `/zonas/barcelona/pladur` = **8.0/10** (not a soft ceiling — leaves above need clear surplus)  
**UI funnel bar:** `/zonas/barcelona/reformas-integrales-pisos`  
**Hub bar:** `/zonas/barcelona/` (full) · MVP hubs vs honesty floor (PLAN §6)

**Scope:** 28 BCN geo + 28 SAB geo + 32 city hubs (88 surfaces).  
**Out of scope:** remediation, inventing proyectos, pillar/homepage rewrite.

Canvas: `geo-hub-audit-2026-11-21.canvas.tsx` (Ctrl+Alt+C).

---

## Verdict (historical — mid-wave)

| Surface | Structure / auto QA | Editorial mean | P0 | Cap vs bar |
|---------|---------------------|----------------|----|------------|
| Barcelona geo ×28 | Green (`zonas.test` PASS) | **~7.3/10** | None | Evidence density + entity recycling |
| Sabadell geo ×28 | Green; not city-swap (max page Jaccard ~0.44 ≪ 0.55) | **~7.9/10** | None | Thin entity strip ×6; WA twin on 2 leaves |
| Barcelona hub | Green; **proyectos teaser unlocked (2)** | **8.2/10** | None | Still not homepage-parity content depth |
| Sabadell hub | Green; city-distinct about/FAQ | **7.6/10** | None | 0 tagged proyectos |
| MVP hubs ×30 | Honesty green (no false ZBE / 10 distritos / origin GPS) | **~6.2/10** | None | Generic about template; depth not required |

No ship-blockers at mid-wave. Post–Waves 1–4 + live re-verify: in-scope BCN/SAB geo + peer hubs **≥9** (see full audit); proof bank still honestly hidden on leaves.

---

## Method

1. **Auto QA** — full `lib/zonas/zonas.test.ts` + extractor over `getGeoServicePageModel` / `getHubPageModel` (banned, stamps, angles, FAQ/cross-city Jaccard, district clones, commercial H2 city-spam, origin leaks, meta length, entity counts, district modes).
2. **Editorial** — human re-score vs pladur 8.0 and playbook roles (not inheriting prior audit numbers; delta section only).
3. **Smoke** — stratified HTTP 200 on 14 URLs (refs + commercial + thin leaf + 6 MVP hubs). CTA present; Process absent on geo samples.

---

## Auto QA snapshot (matrix ×56 + hubs ×32)

| Gate | Result |
|------|--------|
| Banned / AI stamps / `documentamos` | 0 |
| Origin leak / hub «¿Desde dónde venís?» | 0 |
| FAQ city-spam (`…en Barcelona/Sabadell?`) | 0 |
| Commercial H2 city spam | 0 |
| Awkward workAreas H2 | 0 |
| WA↔sections overlap | 0 |
| Cross-leaf FAQ answer Jaccard | 0 |
| BCN↔SAB full-page Jaccard ≥0.55 | 0 |
| District note clones ≥0.72 | 0 |
| Entity angles missing | 0 |
| Entities &lt;2 on geo with copy | 0 |
| Price intro «El coste…» | 56/56 |
| BCN districts | scenario 3–5 ×28; `includeBarrios: false` |
| SAB districts | omit ×26; scenario ×2 (`integrales`, `casas`) |
| Geo proyectos teaser shown | 0 (honest; no leaf has ≥2 exact matches) |
| Hub honesty (ZBE / 10 distritos / teaser jargon) | 0 issues |
| Hub entities &lt;1 | 0 (all ≥2) |

**False-positive note:** district *title* length skew (e.g. Gràcia vs Sarrià-Sant Gervasi) trips a naive balance helper; not an editorial defect — official names.

---

## Barcelona geo scores (vs pladur 8.0)

| Score | Slug | Note |
|------:|------|------|
| 8.0 | `pladur` | Logic reference |
| 7.8 | `pintura-interior` | Strong finca / residuos strip |
| 7.7 | `montaje-muebles-cocinas` | Best entity mix; WA body twin SAB ~0.82 (ding) |
| 7.6 | `reformas-integrales-pisos`, `fontaneria`, `alicatado` | Funnel / factors solid |
| 7.5 | `reformas-banos`, `calefaccion-climatizacion` | Scenario tips hold |
| 7.4 | `impermeabilizaciones`, `albanileria`, `reformas-oficinas` | Roles OK |
| 7.3 | `clinicas-centros-sanitarios` | Commercial intent clear |
| 7.2 | `locales-comerciales-retail`, `carpinteria`, `ventanas`, `reformas-cocinas`, `interiorismo-colaboracion`, `instalacion-papel-pintado`, `reformas-salones` | Competent; locales WA twin |
| 7.1 | `aislamiento-termico-acustico`, `reformas-terrazas-balcones`, `electricidad`, `rehabilitacion-casas`, `gimnasios-centros-deportivos`, `hoteles-alojamientos` | Post-wave cleanup; still quieter |
| 7.0 | `reformas-recibidores`, `reformas-habitaciones`, `restaurantes-bares` | Softest differentiation |

**Mean ≈ 7.3**

**Packs:** `geo-content-barcelona.ts` · `geo-content-barcelona-tecnicos.ts` · `geo-content-barcelona-comerciales.ts` · `geo-districts-barcelona.ts`

### BCN geo findings

**P0:** none

**P1**

1. **Proof debt** — leaf teaser still hidden everywhere; hub unlocked, leaves need ≥2 exact `city×service` tags.
2. **Entity recycling** — top reuse: `bcn-horarios-ruido-obras` (14), `bcn-regimen-obras` (13), `bcn-zbe-rondas` (12), `bcn-housing-eixample` (10). Angles exist; bank still thin for comerciales.
3. **WA body parallelism** — `montaje` max Jaccard ~0.82 and `locales-comerciales-retail` ~0.71 vs SAB twin (page-level still &lt;0.55).
4. **FAQ question-shape** — residual templates (`cómo se calcula el presupuesto` ×4, `cómo es un encargo puntual` ×4) even after wave B answer diversity.

**P2**

- Commercial H2 verb family still clustered (acceptable leaf-tint, low urgency).
- Dual H1+WA exact-match remains by design (one strong); watch SERP cannibalization later (G4).

---

## Sabadell geo scores

| Score | Slugs |
|------:|-------|
| 8.5 | `pladur`, `reformas-integrales-pisos`, `rehabilitacion-casas` |
| 8.3 | `montaje-muebles-cocinas`, `reformas-cocinas`, `reformas-banos` |
| 8.2 | `restaurantes-bares` |
| 8.0 | Most remaining técnicos / estancia / `locales` / `oficinas` / `clinicas` |
| 7.8 | `gimnasios-centros-deportivos`, `hoteles-alojamientos`, `interiorismo-colaboracion`, `impermeabilizaciones` |
| 7.5 | `electricidad`, `aislamiento-termico-acustico` |
| 7.4–7.3 | Thin strip (=2): `reformas-habitaciones`, `reformas-recibidores`, `pintura-interior`, `instalacion-papel-pintado`, `calefaccion-climatizacion`, `carpinteria` |

**Mean ≈ 7.9**

**Packs:** `geo-content-sabadell.ts` · `geo-content-sabadell-tecnicos.ts` · `geo-content-sabadell-comerciales.ts` · `entities-angles-sabadell.ts`

### SAB geo findings

**P0:** none

**P1**

1. **Thin entity strip (=2)** on 6 leaves (permits + diy only) — below comfort ≥3 for técnicos/estancia.
2. **0 proyectos** tagged `sabadell` — teaser correctly hidden; evidence debt blocks &gt;8.5 mean.
3. **WA twin** with BCN on `montaje` / `locales` (see cross-city).
4. FAQ Q1 shape cluster (`qué debería ver escrito…` ×4) — answers unique, questions still patterned.

**P2:** retail-first strip on `cocinas` (intentional); no inventing specialty entities.

---

## City hubs

### Full tier

| Hub | Score | Notes |
|-----|------:|-------|
| `/zonas/barcelona/` | **8.2** | Intent ≠ homepage; catalog ×28 landing; districts ×10; entities ×4 (municipal+FP+housing+permits); **proyectos teaser ON (2 tagged)**; CTA `/contacto` bare |
| `/zonas/sabadell/` | **7.6** | Distinct about (base aquí / Punts Blaus); entities ×4; FAQ city-aware; **0 proyectos** → teaser hidden; no fake districts grid |

### MVP tier (×30) — honesty bar

| Band | Score | Cities (representative) |
|------|------:|-------------------------|
| FP signal | 6.8 | `castelldefels` (municipal + first-party entity; hub teaser still hidden — only 1 tagged proyecto) |
| Dense AMB / large Vallès | 6.3 | `hospitalet-de-llobregat`, `badalona`, `terrassa`, `sant-cugat-del-valles`, … |
| Small municipalities | 6.0 | `gallifa`, `rellinars`, `ullastrell`, … |

**MVP mean ≈ 6.2**

All 30: generic about template (`Reformas de vivienda y local en {City}…`); ≥2 entities; no ZBE/10-distritos lies; no origin-GPS; teasers without city-spam / meta jargon; services = `covered` ×28 (no geo leaf — not a defect).

### Hub findings

**P0:** none

**P1**

1. BCN hub proof unlocked — **extend** with more tagged cases so leaf geos can unlock too.
2. SAB hub still blocked on first-party bank (0).
3. MVP about/FAQ are honest but interchangeable — deepen only when scaling geo beyond BCN+SAB (G5), not by inventing vignettes now.

**P2:** Castelldefels has 1 tagged proyecto → still below `MIN_PROYECTOS_SECTION`; FP entity is the right interim signal.

---

## Cross-city (geo)

Roles shared, paragraphs mostly not. Highest page Jaccard ~0.44 (`montaje`). Residual risk is **block-level** WA body clones on `montaje` and `locales-comerciales-retail`.

---

## Smoke (stratified)

All **200** (follow redirects; trailing slash not required):

- Refs: BCN hub, BCN pladur, BCN integrales, SAB hub, SAB pladur  
- Geo sample: BCN locales, BCN hoteles, SAB carpintería  
- MVP: Hospitalet, Terrassa, Castelldefels, Badalona, Sant Cugat, Gallifa  

CTA present; Process section absent on geo samples.

---

## Auto QA vs human residual

| Caught by gates | Residual (human) |
|-----------------|------------------|
| Banned, stamps, length DoD | Voice / buyer hook quality |
| FAQ answer clones | Question-shape templates |
| Page BCN↔SAB &lt;0.55 | WA body Jaccard on twins |
| Entity ≥2 + angles | ≥3 + type diversity comfort |
| Proyectos hide &lt;2 | Evidence strategy / tagging |
| Hub honesty | MVP depth (intentionally deferred) |

---

## Delta vs geo-only audit earlier 2026-11-21

| Item | Earlier | This pass |
|------|---------|-----------|
| Scope | Geo ×56 only | Geo ×56 + hubs ×32 |
| BCN geo mean | ~7.0 | **~7.3** (FAQ city tags / district intros / cues cleaned) |
| SAB geo mean | ~8.0 | **~7.9** (stricter on thin =2 strips) |
| BCN hub proyectos | Deferred / hidden | **Unlocked (2)** |
| FAQ city-spam | 3 BCN leaves | **0** |
| District intro clones | ~21/28 near-clone | **28 unique intros** |
| Inflated «≥9 without proof» claims | — | **Rejected** — bar stays pladur 8.0 |

---

## Remediation backlog

### Wave A — geo polish ✅ executed 2026-11-21

1. ✅ Thicken SAB thin strips to ≥3 with real L3 (housing + Punts Blaus angles) — 6 leaves now 3–4 entities.
2. ✅ Diverge WA bodies for `montaje` and `locales` BCN↔SAB (WA Jaccard ~0.08 / ~0.24).
3. ✅ Diversify FAQ Q1/Q2 shapes (BCN budget/encargo + SAB «qué debería ver escrito» clusters).

### Wave B — evidence ⏳ blocked (no invent)

1. ⏳ Tag/create **real** proyectos until priority leaves hit ≥2 exact matches (esp. Sabadell = 0 in bank).
2. ✅ Keep honest hide below threshold; prefer FP entity + URL over fake teaser.

### Wave C — hubs (post G5 decision) — deferred

1. Selective MVP about overrides only for cities next in geo expansion.
2. Do not force BCN-parity districts on small municipios.

---

## Files touched by this audit

- Report: this file  
- Canvas: project `canvases/geo-hub-audit-2026-11-21.canvas.tsx`  
- Journal: [`PLAN.md`](./PLAN.md) §5  
