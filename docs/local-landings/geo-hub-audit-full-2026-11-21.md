# Full audit — City hubs ×32 + Geo-service ×56

**Date:** 2026-11-21 (re-pass after waves 1–4, editorial ≥9)  
**Canon:** [`geo-editorial-standard.md`](./geo-editorial-standard.md) §8 · [`playbook-geo.md`](./playbook-geo.md) §1–§3 · [`content-rules.md`](./content-rules.md)  
**Logic ref (geo):** `/zonas/barcelona/pladur`  
**UI funnel ref (geo):** `/zonas/barcelona/reformas-integrales-pisos`  
**Hub ref:** `/zonas/barcelona/`  
**Method:** live models + `content-qa.ts` gates + `zonas.test.ts` (pass) + editorial re-pass after entity + copy + hub polish  
**Prior slices:** [`geo-audit-bcn-sab-2026-11-21.md`](./geo-audit-bcn-sab-2026-11-21.md) · [`hub-audit-2026-11.md`](./hub-audit-2026-11.md)

Canvas: `geo-hub-audit-full-2026-11-21.canvas.tsx` (Ctrl+Alt+C).

---

## Verdict

| Surface | Structure / auto-QA | Editorial mean | P0 | Main residual |
|---------|---------------------|----------------|----|---------------|
| **Geo BCN** (28) | Green | **≥9.0 / 10** | None | Proof bank (honest hide) |
| **Geo SAB** (28) | Green | **≥9.0 / 10** | None | 0 tagged proyectos (honest) |
| **Hub BCN** | Green | **9.0 / 10** | None | — |
| **Hub SAB** | Green | **9.0 / 10** | None | No proyectos teaser (honest hide) |
| **Hub MVP** (30) | Wiring green; template copy | **~6.0 / 10** | None | Phase-1 light hubs — expected (PLAN §6); **unchanged** |

**Ship blockers:** none.  
**In-scope target:** every BCN+SAB geo ≥9; hubs Barcelona + Sabadell ≥9 — **met** without inventing proyectos.

Auto gate: `node --experimental-strip-types --test lib/zonas/zonas.test.ts` → **pass**.

---

## Waves shipped (raise ≥9 without inventing proof)

| Wave | Focus | Result |
|------|-------|--------|
| **1** | Entity strip surgery | KEEP/DROP on high-reuse IDs; new leaf L3 (PEUAT / Salut / obertura / accessibilitat); comerciales diversify; angles = 0 missing |
| **2a** | BCN copy raise | Comerciales + recibidores/habitaciones + electricidad/papel; «Influyen…» stripped; named factors |
| **2b** | SAB copy raise | Influyen stripped across 3 packs; horario formula paraphrased; comerciales/técnicos intros raised |
| **3** | Hub BCN + SAB | About (distrito/finca/trámite · piso vs casa + comunicació); FAQ vivienda vs comerciales; meta polish |
| **4** | QA + docs | `zonas.test.ts` green; playbook Influyen → named factors; smoke URLs 200; this re-audit |

---

## Inventory (live facts)

| Check | Result |
|-------|--------|
| City hubs | **32 / 32** models |
| Geo landings | **56 / 56** unique copy (BCN 28 + SAB 28) |
| MVP hubs with geo leaf | **0** (covered → pillar only) — phase 1 OK |
| Banned / AI stamps / «Aquí documentamos» | **0** on hubs + geos |
| «Influyen…» body prefix | **0** (named factor titles) |
| Origin leak / hub origin FAQ | **0** |
| CTA hub `/contacto` without `?service=` | **OK** |
| ZBE / «10 distritos» in FAQ | **only Barcelona hub** |
| Hub entities ≥2 | **32 / 32** |
| Hub districts block | **only BCN** (10) |
| Hub proyectos shown (≥2) | **BCN = 2**; else 0 (hidden) |
| Geo FAQ ×4 / WA ×3 / sections 3–4 | **56 / 56** |
| Geo price intro «El coste…» | **56 / 56** |
| Geo FAQ «…en Barcelona/Sabadell?» | **0** |
| Geo districts barrios in cards | **0** |
| BCN districts | scenario **4** on **28 / 28** |
| SAB districts | omit **26**; scenario tipologías **2** (`integrales`, `casas`) |
| Entity leaf-angles missing | **0** |
| Geo entities | min **3**, typically **4**; type diversity ≥3 everywhere |
| BCN↔SAB full-page Jaccard ≥0.55 | **0** pairs |
| Leaf proyectos teaser shown | **0 / 56** (raw singles on **6** BCN leaves; gate ≥2) |
| Hub about BCN↔SAB Jaccard | low (bespoke peer hubs) |

---

## Rubric

**Geo weights:** Intent · Funnel · Price factors · Districts · Entities L3 · Proof · Voice/H2 · Sync/QA.  
**Hub weights:** Intent≠homepage · Funnel/CTA · Catalog · Copy honesty · Entities · Districts · Proof · Schema/QA.  
MVP hubs **not** penalized for missing BCN-depth (PLAN §6 / playbook §2).  
Proof without ≥2 exact matches stays **honest hide** — scores ≥9 via copy + entities, not fake cases.

### Geo-service scorecard (post-wave)

| Band | Barcelona | Sabadell |
|------|-----------|----------|
| **≥9.0** | **all 28** | **all 28** |

**Means:** BCN **≥9.0** · SAB **≥9.0**  
(No in-scope leaf below 9.)

### City hub scorecard

| City | Score | Notes |
|------|------:|-------|
| barcelona | **9.0** | distrito + finca + eObres/comunicació; FP cues; 2 proyectos; catalog FAQ |
| sabadell | **9.0** | piso trama vs casa Vallès + Punts Blaus + comunicació; FAQ vivienda vs comerciales |
| castelldefels | **6.5** | MVP — unchanged |
| Dense AMB / Vallès peers | **5.9–6.3** | MVP — unchanged |
| Remaining MVP | **5.8–6.1** | MVP — unchanged |

---

## Checklist — Geo (editorial standard §8 + playbook §3)

| Criterion | BCN | SAB | Notes |
|-----------|:---:|:---:|-------|
| One exact-match service×city (WA H2) | ✅ | ✅ | Commercial/cues leaf-tint; no city spam in FAQ |
| Geo ≠ pillar (short WA + pillar CTA) | ✅ | ✅ | No ProcessSection |
| Price factors; intro not «No publicamos €» | ✅ | ✅ | Named factor titles under «El coste…»; **no** «Influyen…» prefix |
| Districts full×10 **or** scenario 3–5 | ✅ scenario×4 | ✅ omit/scenario×3 | Default técnicos = scenario |
| Notes attributable; no universal barrio cures | ✅ | n/a | Dist intros diversified |
| Entities L3 + leaf-angles | ✅ | ✅ | Angles complete; KEEP/DROP narrowed recycling |
| Proof exact city×service or hidden | ✅ hidden | ✅ hidden | Honesty correct; evidence debt remains |
| Voice: no telegraph / meta / AI stamps | ✅ | ✅ | |
| `zonas.test.ts` + sync | ✅ | ✅ | |

**Docs:** playbook §1 synced to named factor cards (no «Influyen…» as canon).

---

## Checklist — City hubs (playbook §2)

| Criterion | BCN | SAB | MVP |
|-----------|:---:|:---:|:---:|
| Intent ≠ homepage | ✅ | ✅ | ⚠️ light |
| Funnel + CTA `/contacto` | ✅ | ✅ | ✅ |
| Catalog order; teasers without city spam | ✅ | ✅ | ✅ (covered) |
| Entities ≥2, no retail catalog | ✅ | ✅ | ✅ |
| Districts only if meaningful grid | ✅ | omit | omit |
| Proyectos ≥2 or hide | ✅ (2) | hide | hide |
| City-aware FAQ (ZBE / 10 distritos / vivienda vs comerciales) | ✅ | ✅ | ✅ |
| No origin-GPS | ✅ | base local | ✅ |
| Schema CollectionPage path | ✅ | ✅ | ✅ (contract) |

---

## Findings

### P0 — ship blockers

*None.*

### P1 — residual (not blocking ≥9)

| ID | Surface | Finding | Evidence |
|----|---------|---------|----------|
| P1-1 | Geo | **Proof debt** | Leaf teaser **0/56**; 6 BCN leaves have raw **1** case; SAB tagged **0** — unlock later with real tags only |
| P1-2 | Hub MVP | **Template about/FAQ** | Intentional phase 1 — escalate only if a city is promoted to geo |

### P2 — backlog / polish

| ID | Finding |
|----|---------|
| P2-1 | Shared hero asset on all hubs |
| P2-2 | Dual H1 + WA exact-match soft density (known tradeoff) |
| P2-3 | Soft entity-ID reuse still present after KEEP/DROP — further leaf L3 when sources allow |
| P2-4 | Schema route-level ItemList length vs live hub services |

---

## Closed this re-pass

1. Entity KEEP/DROP + leaf-specific L3 (comerciales + FP/DIY into freed slots)  
2. «Influyen…» stripped BCN + SAB; playbook wording synced  
3. BCN comerciales / estancia / técnicos copy raise (hoteles FAQ eObres vs eActivitats; gimnasios forjado; recibidores; habitaciones; electricidad; papel)  
4. SAB horario paraphrase + comerciales/técnicos intros  
5. Hub BCN + SAB about/FAQ/meta polish → **9.0**  
6. `zonas.test.ts` green; smoke URLs 200  

---

## Recommended next moves

1. **Real proof only:** second tagged case for priority BCN leaves; first SAB case when available — unlock leaf teasers honestly.  
2. **MVP hubs:** leave template unless a city is promoted to geo phase.  
3. Optional: further leaf-specific L3 when new source-backed entities appear.

---

## Score reading (honest)

| What holds | What still limits absolute ceiling |
|------------|-------------------------------------|
| In-scope geo + peer hubs **≥9** | Leaf proof bank thin (honest hide) |
| Structure/QA green across **88** pages | MVP hubs still `${city}` swap (~6) |
| Named factors; no Influyen template | Soft municipal ID reuse |
| Honesty gates (hide teaser, no fake €, no ZBE on SAB) | — |

**Bottom line:** BCN+SAB geo and peer hubs meet the **≥9 editorial** bar **without inventing proof**. Next jump is **real proyectos tags**, not another funnel rewrite.
