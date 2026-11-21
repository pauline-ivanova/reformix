# Geo-service audit — Barcelona + Sabadell (56 leafs)

**Date:** 2026-11-21  
**Canon:** [`geo-editorial-standard.md`](./geo-editorial-standard.md) §8 · [`playbook-geo.md`](./playbook-geo.md) §1–§3  
**Logic reference:** `/zonas/barcelona/pladur` (~8/10)  
**UI funnel reference:** `/zonas/barcelona/reformas-integrales-pisos`  
**Scope:** 28 BCN + 28 SAB geo-service pages (city hubs out of scope)

Canvas: `geo-audit-bcn-sab-2026-11-21.canvas.tsx` (Ctrl+Alt+C).

---

## Verdict

| City | Structure / QA | Editorial mean | P0 | Gap to pladur |
|------|----------------|----------------|----|---------------|
| Barcelona | Green (tracker pass ×28 + pladur `reference`) | **~7.0/10** | None | Evidence density + anti-template intros/cues |
| Sabadell | Green (not a city-swap; Jaccard max ~0.40 ≪ 0.55) | **~8.0/10** | None | Thin entity strip + template FAQ/horario |

Tracker `pass` is fair for **roles/QA DoD**, overstated for **editorial depth** (proof deferred, shared intros, thin KB). No ship-blockers.

---

## Already green (matrix ×56)

- Funnel: hero → trust → about → workAreas×3 → price-factors → districts(opt) → proyectos(≥2) → cues → FAQ×4 → one final CTA
- No ProcessSection on geo
- Price intro «El coste…» + 3–4 «Influyen…»; no fake €/m²
- BCN districts: scenario 3–5, `includeBarrios: false` on all 28
- SAB districts: omit ×26; scenario tipologías ×2 (`integrales`, `casas`); no invented ×10 grid
- Entity leaf-angles present (QA)
- Banned / AI stamps / false «documentamos» / ZBE leaks on SAB: 0
- Proyectos teaser correctly hidden (`MIN_PROYECTOS_SECTION=2`)

---

## Barcelona scores (vs pladur 8.0)

| Score | Slug | Note |
|------:|------|------|
| 8.0 | `pladur` | Reference |
| 7.7 | `pintura-interior` | Strong finca notes; honesty rewrite |
| 7.6 | `montaje-muebles-cocinas` | Best entity diversity (retail+ZBE+waste) |
| 7.5 | `fontaneria`, `alicatado`, `reformas-banos` | Solid factors + scenario |
| 7.4 | `reformas-integrales-pisos`, `calefaccion-climatizacion` | UI funnel / outdoor-unit notes |
| 7.3 | `impermeabilizaciones`, `albanileria` | Diagnóstico / cata discipline |
| 7.2 | `reformas-oficinas`, `clinicas-centros-sanitarios` | Commercial intent; thin cues on clínicas |
| 7.1 | `locales-comerciales-retail` | Retail≠hostelería; recycled municipal bank |
| 7.0 | `carpinteria`, `ventanas` | FAQ encargo affinity pair |
| 6.9 | `reformas-cocinas`*, `aislamiento-termico-acustico`*, `reformas-terrazas-balcones`*, `interiorismo-colaboracion` | *FAQ city tag (pre-fix) |
| 6.8 | `electricidad`, `instalacion-papel-pintado`, `rehabilitacion-casas`, `reformas-salones` | Competent; quieter differentiation |
| 6.7 | `reformas-recibidores`, `reformas-habitaciones` | Meta soft floor / template intro |
| 6.6–6.5 | `restaurantes-bares`, `gimnasios-centros-deportivos`, `hoteles-alojamientos` | Roles OK; entity strip thin |

**Mean ≈ 7.0**

**Packs:** `geo-content-barcelona.ts` · `geo-content-barcelona-tecnicos.ts` · `geo-content-barcelona-comerciales.ts` · `geo-districts-barcelona.ts`

### BCN findings

**P0:** none

**P1 (audit → remediation this wave)**

1. FAQ city-spam (3): `reformas-cocinas`, `reformas-terrazas-balcones`, `aislamiento-termico-acustico` — «…en Barcelona?»
2. `geoLocalCuesSubtitle()` housing-biased («vivienda») on comerciales
3. District intro near-clone ~21/28 («Trabajamos en los 10 distritos…»)
4. Proof bank deferred (max 1 exact case; teaser hidden everywhere)
5. Entity recycling (`bcn-housing-eixample`, `bcn-ajuntament-eobres`); FP rare
6. FAQ near-clone `ventanas`↔`carpinteria` encargo (~0.41 Jaccard)

**P2:** commercial H2 one verb family; dual H1+WA exact-match; meta 47 chars on `casas`/`recibidores`

---

## Sabadell scores

| Score | Slugs |
|------:|-------|
| 9 | `pladur`, `montaje-muebles-cocinas`, `reformas-integrales-pisos`, `rehabilitacion-casas` |
| 8.5 | `reformas-cocinas`, `reformas-banos`, `restaurantes-bares`, `locales-comerciales-retail` |
| 8 | Most técnicos / estancia / oficinas / clínicas |
| 7.5 | `gimnasios-centros-deportivos`, `interiorismo-colaboracion`, `calefaccion-climatizacion` |
| 7 | `impermeabilizaciones`, `instalacion-papel-pintado`, `aislamiento-termico-acustico`, `electricidad`, `hoteles-alojamientos` |

**Mean ≈ 8.0**

**Packs:** `geo-content-sabadell.ts` · `geo-content-sabadell-tecnicos.ts` · `geo-content-sabadell-comerciales.ts` · `entities-angles-sabadell.ts`

### SAB findings

**P0:** none

**P1**

1. Thin entity strip (=2): `electricidad`, `calefaccion-climatizacion`, `gimnasios-centros-deportivos`, `hoteles-alojamientos`, `interiorismo-colaboracion`
2. Body L3 thin: `papel`, `aislamiento`, `electricidad`, `impermeabilizaciones`
3. FAQ Q1/Q2 shape template ~20/28 (answers unique → auto pass)
4. WA body parallelism pladur SAB↔BCN ~0.518
5. Proof: 0 tagged `sabadell` — deferred
6. Horario formula verbatim in ≥7 leaves

**P2:** `interiorismo` FAQ city in question; `cocinas` retail-first strip (intentional)

---

## Cross-city

BCN and SAB share **roles**, not paragraphs. Differentiation works (e.g. BCN montaje → ZBE; SAB → Punts Blaus / Via). Full-text Jaccard gate green.

---

## Auto QA vs human judgment

| Caught by `content-qa` / `zonas.test` | Residual (human / new gate) |
|--------------------------------------|-----------------------------|
| Banned, stamps, length balance | Voice / buyer hook |
| Scenario 3–5, commercial H2 city | BCN FAQ city-spam (fixed this wave) |
| FAQ answer Jaccard ≥0.48 | Question-shape templates |
| District note clones ≥0.72 | Shared intro sentence |
| Entity ≥2 + angles | ≥3 + type diversity |
| Full-page BCN↔SAB &lt;0.55 | Block-level WA Jaccard |
| Proyectos hide &lt;2 | Evidence debt strategy |

---

## Remediation wave A (with audit)

1. Strip/rephrase 3 BCN FAQ city tags + BCN FAQ city-spam assert
2. Group-aware `geoLocalCuesSubtitle(serviceSlug)`
3. Diversify BCN district intros
4. Thicken SAB thin entity strips (≥3) + L3 body cues on thin técnicos

## Remediation wave B (residual close — 2026-11-21)

1. **Proof:** hub BCN teaser unlockable (2 tagged); leaf teaser still needs ≥2 exact matches — honest retag `reformas-salones` on papel project; FP `fp-montaje-cocina-horta` + FP salones angle. **No invented SAB/BCN cases.**
2. **FAQ shape:** ~60 Q1/Q2 rewrites across BCN+SAB (budget/encargo → compare / habitada / trámite / frontera / imprevisto)
3. **BCN entities:** trim housing recycling; thicken clínicas/gimnasios (ZBE + puntos verdes + horarios); FP montaje
4. **SAB polish:** horario paraphrases; pladur workAreas diverged from BCN twin
5. **H2/meta:** commercial H2 verb variety; BCN/SAB geo meta soft floor ≥50 in tests

### Still blocked on assets

- Leaf Proyectos teaser (`MIN_PROYECTOS_SECTION=2`) until new real cases exist (esp. Sabadell = 0)
- Second BCN case per priority leaf beyond current singles
