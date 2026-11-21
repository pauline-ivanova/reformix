# Quality gate — Geo-service ×56 + City hubs ×32

**Date:** 2026-11-21 (evening live re-verify)  
**Canon:** [`playbook-geo.md`](./playbook-geo.md) §3 · [`geo-editorial-standard.md`](./geo-editorial-standard.md) §8 · [`content-rules.md`](./content-rules.md)  
**Prior full audit:** [`geo-hub-audit-full-2026-11-21.md`](./geo-hub-audit-full-2026-11-21.md)

**Scope:** 28 BCN geo + 28 SAB geo + 32 city hubs = **88** surfaces.

---

## Verdict

| Slice | Result |
|-------|--------|
| Auto QA `lib/zonas/zonas.test.ts` | **PASS** |
| Schema `lib/schema/zonas.test.ts` | **PASS** |
| Live model inventory (56 + 32) | **Green** |
| HTTP smoke 88/88 | **200** · CTA present · Process absent on all geo |
| Ship blockers | **None** |

In-scope BCN/SAB geo + peer hubs remain at the post–Waves 1–4 bar (≥9 editorial in full audit). MVP hubs stay phase-1 light (PLAN §6) — wiring/honesty green, depth not required.

---

## Auto QA snapshot

| Gate | Result |
|------|--------|
| Unique geo copy packs | **56 / 56** |
| City hub models | **32 / 32** |
| Banned / AI stamps / `documentamos` | **0** |
| Origin leak / hub «¿Desde dónde venís?» | **0** |
| FAQ city-spam (`…en Barcelona/Sabadell?`) | **0** |
| «Influyen…» body prefix | **0** |
| Commercial H2 city spam | **0** |
| WA↔sections overlap | **0** |
| Cross-leaf FAQ (within BCN / within SAB) | **0** |
| BCN↔SAB full-page Jaccard ≥0.55 | **0** |
| District note clones | **0** |
| Entity angles missing | **0** |
| Entities &lt;2 on geo / hub | **0** (geo min 3; hubs ≥2 ×32) |
| Meta title length | **0** issues |
| Price intro (`coste` / `precio` / `presupuesto`) | **56 / 56** |
| Geo FAQ ×4 / WA ×3 / sections 3–4 | **56 / 56** |
| Hub FAQ ×4 | **32 / 32** |
| ZBE / «10 distritos» outside BCN hub | **0** |
| Hub teaser jargon / banned | **0** |
| Hub CTA `?service=` | **0** (`/contacto` only) |

---

## Inventory facts

| Check | Result |
|-------|--------|
| BCN districts | scenario **×4** on **28 / 28**; `includeBarrios` **0** |
| SAB districts | omit **26**; scenario **×3** on **2** (`integrales`, `casas`) |
| Geo proyectos teaser shown | **0 / 56** (honest hide; raw singles on **6** BCN leaves) |
| Hub proyectos shown (≥2) | **Barcelona = 2**; else hidden |
| Entity type diversity &lt;3 | **4** soft residuals (not hard-fail): BCN `habitaciones`, `recibidores`, `electricidad`; SAB `cocinas` |

### Soft residual (not gate-fail)

1. **BCN↔SAB FAQ answer Jaccard** — 9 twin pairs ≥0.48 when scored across cities (hard gate only checks within-city). Highest: `integrales` ~0.76, `montaje` ~0.67–0.72.
2. **Entity type diversity** — 4 leaves with only 2 types (still ≥3 entities + angles).
3. **Proof bank** — leaf teasers remain deferred until ≥2 exact `city×service` tags; SAB hub still 0 tagged proyectos.

---

## Smoke (full matrix)

Base: `http://127.0.0.1:3000` · **88 / 88** HTTP 200 · CTA (`contacto`) present · Process section **absent** on all 56 geo samples.

Covers every `/zonas/{city}/` and every `/zonas/{city}/{leaf}/` landing cell.

---

## Checklist — playbook §3

### Geo structure / sync

- [x] No banned / meta-jargon
- [x] FAQ ×4; intent service×city (no city-spam questions)
- [x] One final CTA pattern; geo `?service=` / hub without (wiring + tests)
- [x] Process not on geo
- [x] Proyectos exact match ≥2 or hidden
- [x] Entities ≥2 + leaf-angles; type diversity mostly ≥3
- [x] `zonas.test.ts` green
- [x] Smoke URL 200; hub ↔ geo ↔ pillar hrefs present on models

### Editorial (P0–P2 hard gates)

- [x] WA ≠ sections paraphrase
- [x] Cross-leaf FAQ within city
- [x] Entity angles complete
- [x] Voice stamps / origin leaks
- [x] SEO title length + commercial H2 leaf-tint
- [x] Price factors under coste/precio/presupuesto intro; named cards
- [x] Districts scenario/omit honesty

---

## Method

1. `node --experimental-strip-types --test lib/zonas/zonas.test.ts`
2. `node --experimental-strip-types --test lib/schema/zonas.test.ts`
3. Live extract over `getGeoServicePageModel` / `getHubPageModel` + hub-ui-copy helpers (`content-qa.ts` gates)
4. Full HTTP smoke of all 88 URLs against running Next dev server

---

## Delta vs full audit earlier same day

| Item | Full audit | This gate |
|------|------------|-----------|
| Auto + schema | pass | pass |
| Smoke | stratified 14 | **full 88** |
| Structure gates | green | green |
| Soft FAQ cross-city | noted residual | **9** twin FAQ pairs quantified |
| Type diversity &lt;3 | claimed ≥3 everywhere | **4** leaves still at 2 types |
| Ship blockers | none | none |

No remediation in this pass — measurement only.
