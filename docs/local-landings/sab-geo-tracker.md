# Sabadell geo-service — трекер выпуска (E3)

**Editorial reference:** `/zonas/barcelona/pladur` · [`geo-editorial-standard.md`](./geo-editorial-standard.md)  
**UI funnel reference:** `/zonas/barcelona/reformas-integrales-pisos/` · playbook [`playbook-geo.md`](./playbook-geo.md) §1–§3  
Канон leaf: [`leaf-services.md`](./leaf-services.md). Зеркало: [`bcn-geo-tracker.md`](./bcn-geo-tracker.md). План фазы: [`PLAN.md`](./PLAN.md) E3 → audit remediation 2026-11-21.

**Правила волны (Sabadell + audit 2026-11-21):**  
- Копировать **роли** блоков BCN, не абзацы; не city-swap (QA: BCN↔SAB Jaccard &lt; 0.55).  
- Local angles: sede en Sabadell, Vallès, comunicació prèvia, Punts Blaus; **без ZBE / Zona Alta / 22@**.  
- Districts: по умолчанию **omit**; scenario 3 tipologías только для integrales / casas.  
- Sections: price-factors intro + 3–4 named factor cards under «El coste…».  
- FAQ ×4; commercial H2 **без** city; workAreas = one strong service×city.  
- Proof: teaser только при ≥2 `municipioSlug=sabadell` — **сейчас 0, deferred** (не добавляем proyectos в этой волне).

## Статусы

| Статус | Значение |
|--------|----------|
| `pass` | DoD editorial §8 + playbook §3 + `zonas.test.ts` (без требования teaser) |
| `gap` | Unique copy есть; не дотянут до gate |
| `not_started` | Нет unique copy |

## Чеклист колонок

| Колонка | Pass |
|---------|------|
| Copy | `geo-content-sabadell*.ts` |
| WA | ×3 + intro; CTA pillar в UI |
| Dist | omit **или** scenario 3–5 без barrios |
| Sec | price-factors + named factor cards |
| FAQ | ×4 без city-spam |
| Ent | ≥2 + leaf-angles (cocinas→retail; baños→horarios) |
| QA | banned + stamps + balance + SAB←BCN leak + cross-city overlap |
| Smoke | URL 200 |

---

## Матрица (28)

Обновлено: **2026-11-21** · E3 + audit remediation · proof **deferred**.

| # | Slug | Group | Copy | WA | Dist | Sec | FAQ | Ent | QA | Smoke | Status | Notes |
|---|------|-------|------|----|------|-----|-----|-----|----|-------|--------|-------|
| 1 | `montaje-muebles-cocinas` | montaje | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | WA diverged vs BCN Wave A |
| 2 | `reformas-integrales-pisos` | integrales | ✅ | ✅ | ✅ (3) | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | no unverified Eixample |
| 3 | `rehabilitacion-casas` | integrales | ✅ | ✅ | ✅ (3) | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | |
| 4 | `interiorismo-colaboracion` | integrales | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | Wave 2; entities thickened 2026-11-21 |
| 5 | `reformas-cocinas` | estancia | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | Wave 2; retail entities surfaced |
| 6 | `reformas-banos` | estancia | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | horarios surfaced |
| 7 | `reformas-salones` | estancia | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | |
| 8 | `reformas-habitaciones` | estancia | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | entities ≥3 (housing+Punts) Wave A |
| 9 | `reformas-terrazas-balcones` | estancia | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | |
| 10 | `reformas-recibidores` | estancia | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | entities ≥3 (housing+Punts) Wave A |
| 11 | `alicatado` | tecnicos | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | sections de-swapped |
| 12 | `pladur` | tecnicos | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | Punts Blaus ≠ pladur |
| 13 | `ventanas` | tecnicos | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | |
| 14 | `pintura-interior` | tecnicos | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | entities ≥3 Wave A |
| 15 | `instalacion-papel-pintado` | tecnicos | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | entities ≥3 Wave A |
| 16 | `aislamiento-termico-acustico` | tecnicos | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | |
| 17 | `fontaneria` | tecnicos | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | |
| 18 | `electricidad` | tecnicos | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | entity strip thickened 2026-11-21 + L3 body |
| 19 | `calefaccion-climatizacion` | tecnicos | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | entities ≥3 (housing) Wave A |
| 20 | `carpinteria` | tecnicos | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | entities ≥3 Wave A |
| 21 | `albanileria` | tecnicos | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | |
| 22 | `impermeabilizaciones` | tecnicos | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | |
| 23 | `reformas-oficinas` | comerciales | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | |
| 24 | `locales-comerciales-retail` | comerciales | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | WA diverged vs BCN Wave A |
| 25 | `restaurantes-bares` | comerciales | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | Wave 2 rewrite |
| 26 | `clinicas-centros-sanitarios` | comerciales | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | Wave 2 rewrite |
| 27 | `gimnasios-centros-deportivos` | comerciales | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | Wave 2; entities thickened 2026-11-21 |
| 28 | `hoteles-alojamientos` | comerciales | ✅ | ✅ | — | ✅ | ✅ | ✅ | ✅ | ✅ | `pass` | Wave 2; entities thickened 2026-11-21 |

URL: `/zonas/sabadell/{slug}/`

## Quality gate — E3 + audit 2026-11-21

| Срез | Результат |
|------|-----------|
| Unique copy | **28/28** |
| WA ×3 + price-factor sections | 28/28 |
| FAQ ×4 | 28/28 |
| Districts | omit ×26 · scenario ×2 |
| Entities ≥2 + angles | 28/28 · thin=2 strip closed (Wave A → ≥3 on 6 leaves) |
| Banned / stamps / ZBE / BCN leaks | 0 |
| BCN↔SAB Jaccard &lt; 0.55 | ✅ (`zonas.test.ts`) · WA montaje/locales diverged |
| `zonas.test.ts` | PASS |
| Proyectos teaser | **deferred** (0 tagged sabadell) — Wave B asset-blocked |
| Residual hub audit Wave A 2026-11-21 | thin entities + WA diverge + FAQ Q-shapes · report [`geo-hub-audit-2026-11-21.md`](./geo-hub-audit-2026-11-21.md) |
| Quality gate 2026-11-21 evening | `zonas.test` + schema PASS · smoke **88/88** · [`quality-gate-2026-11-21.md`](./quality-gate-2026-11-21.md) |

### Constraint

Не добавляем nuevos proyectos / FP. Uniqueness через trámite / Punts Blaus / sede / retail angles.

### Файлы

| Pack | File |
|------|------|
| Core (10) | `lib/zonas/geo-content-sabadell.ts` |
| Técnicos (12) | `lib/zonas/geo-content-sabadell-tecnicos.ts` |
| Comerciales (6) | `lib/zonas/geo-content-sabadell-comerciales.ts` |
| Wire | `lib/zonas/geo-content.ts` |
| Entities + angles | `entities-data.ts` · `entities-angles-sabadell.ts` |
| QA | `content-qa.ts` · `zonas.test.ts` |
