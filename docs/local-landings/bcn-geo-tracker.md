# Barcelona geo-service — трекер выпуска

**Editorial reference:** `/zonas/barcelona/pladur` · [`geo-editorial-standard.md`](./geo-editorial-standard.md)  
**UI funnel reference:** `/zonas/barcelona/reformas-integrales-pisos/` · playbook [`playbook-geo.md`](./playbook-geo.md) §1–§3  
Канон leaf: [`leaf-services.md`](./leaf-services.md). План фазы: [`PLAN.md`](./PLAN.md) E2 → editorial raise 2026-11-18 → audit remediation 2026-11-21.

**Правила этой волны (BCN editorial raise + audit 2026-11-21):**  
- Districts: **scenario 3–5** (+ `includeBarrios: false`) по умолчанию; full×10 только если notes реально атрибутируемы.  
- Sections: **price factors** (roles pladur), 3–4 named factor cards under «El coste…».  
- Proyectos: порог ≥2 — блок скрыт; **proof/teaser deferred** пока банк кейсов тонкий (не добавляем proyectos в этой волне).  
- Voice: без Tres ejes/pilares, Dos cortes/ángulos, cuello(s) de botella; без «Aquí documentamos» без тегов.  
- H2: **один** strong service×city в workAreas; commercial = leaf-tint **без** city.

## Статусы

| Статус | Значение |
|--------|----------|
| `reference` | Editorial эталон структуры (pladur) — не эталон evidence-discipline |
| `pass` | DoD editorial §8 закрыт vs roles (без требования teaser ≥2) |
| `gap` | Unique copy есть; не дотянут после audit 2026-11-21 |
| `not_started` | Нет unique copy (thin / fallback) |

## Чеклист колонок (комплекс)

| Колонка | Pass |
|---------|------|
| Copy | Запись в `geo-content-barcelona*.ts` |
| WA | `workAreas` ×3 + intro; CTA на pillar в UI; без stamps |
| Dist | scenario 3–5 **или** full×10 с атрибутируемыми notes; `includeBarrios: false` в scenario |
| Sec | price-factors intro + 3–4 named factor cards; роли ≠ WA / entities |
| FAQ | ×4: budget + encargo puntual + 2 leaf; без city-spam |
| Ent | 2–4 + leaf-angles; type diversity где есть база |
| QA | banned + editorial stamps + balance + documentamos + H2 city |
| Smoke | URL 200 |

---

## Матрица (28)

Обновлено: **2026-11-21** · Audit remediation Wave 0–4 · proof/teaser **deferred**.

| # | Slug | Group | Copy | WA | Dist | Sec | FAQ | Ent | QA | Smoke | Status | Notes |
|---|------|-------|------|----|------|-----|-----|-----|----|-------|--------|-------|
| 1 | `montaje-muebles-cocinas` | montaje | ✅ | ✅ | ✅ | ✅ | ✅ | 4/3 | ✅ | ✅ | `pass` | Horta FP deferred |
| 2 | `reformas-integrales-pisos` | integrales | ✅ | ✅ | ✅ | ✅ | ✅ | 4/4 | ✅ | ✅ | `pass` | UI funnel ref |
| 3 | `rehabilitacion-casas` | integrales | ✅ | ✅ | ✅ | ✅ | ✅ | 3/3 | ✅ | ✅ | `pass` | |
| 4 | `interiorismo-colaboracion` | integrales | ✅ | ✅ | ✅ | ✅ | ✅ | 4/4 | ✅ | ✅ | `pass` | Wave 2 rewrite |
| 5 | `reformas-cocinas` | estancia | ✅ | ✅ | ✅ | ✅ | ✅ | 4/4 | ✅ | ✅ | `pass` | FAQ city tag stripped 2026-11-21 |
| 6 | `reformas-banos` | estancia | ✅ | ✅ | ✅ | ✅ | ✅ | 4/4 | ✅ | ✅ | `pass` | |
| 7 | `reformas-salones` | estancia | ✅ | ✅ | ✅ | ✅ | ✅ | 4/3 | ✅ | ✅ | `pass` | Wave 2 rewrite |
| 8 | `reformas-habitaciones` | estancia | ✅ | ✅ | ✅ | ✅ | ✅ | 3/3 | ✅ | ✅ | `pass` | barrio hub-only; FP only on geo |
| 9 | `reformas-terrazas-balcones` | estancia | ✅ | ✅ | ✅ | ✅ | ✅ | 4/4 | ✅ | ✅ | `pass` | FAQ city tag stripped 2026-11-21 |
| 10 | `reformas-recibidores` | estancia | ✅ | ✅ | ✅ | ✅ | ✅ | 4/4 | ✅ | ✅ | `pass` | Wave 2 rewrite |
| 11 | `alicatado` | tecnicos | ✅ | ✅ | ✅ | ✅ | ✅ | 4/4 | ✅ | ✅ | `pass` | |
| 12 | `pladur` | tecnicos | ✅ | ✅ | ✅ | ✅ | ✅ | 4/4 | ✅ | ✅ | `reference` | honesty notes Wave 0 |
| 13 | `ventanas` | tecnicos | ✅ | ✅ | ✅ | ✅ | ✅ | 4/4 | ✅ | ✅ | `pass` | |
| 14 | `pintura-interior` | tecnicos | ✅ | ✅ | ✅ | ✅ | ✅ | 4/4 | ✅ | ✅ | `pass` | Wave 0+2; no false documentamos |
| 15 | `instalacion-papel-pintado` | tecnicos | ✅ | ✅ | ✅ | ✅ | ✅ | 3/3 | ✅ | ✅ | `pass` | Wave 0 honesty |
| 16 | `aislamiento-termico-acustico` | tecnicos | ✅ | ✅ | ✅ | ✅ | ✅ | 4/4 | ✅ | ✅ | `pass` | FAQ city tag stripped 2026-11-21 |
| 17 | `fontaneria` | tecnicos | ✅ | ✅ | ✅ | ✅ | ✅ | 4/3 | ✅ | ✅ | `pass` | Wave 2 rewrite |
| 18 | `electricidad` | tecnicos | ✅ | ✅ | ✅ | ✅ | ✅ | 4/3 | ✅ | ✅ | `pass` | |
| 19 | `calefaccion-climatizacion` | tecnicos | ✅ | ✅ | ✅ | ✅ | ✅ | 4/4 | ✅ | ✅ | `pass` | |
| 20 | `carpinteria` | tecnicos | ✅ | ✅ | ✅ | ✅ | ✅ | 4/4 | ✅ | ✅ | `pass` | |
| 21 | `albanileria` | tecnicos | ✅ | ✅ | ✅ | ✅ | ✅ | 4/4 | ✅ | ✅ | `pass` | |
| 22 | `impermeabilizaciones` | tecnicos | ✅ | ✅ | ✅ | ✅ | ✅ | 4/4 | ✅ | ✅ | `pass` | |
| 23 | `reformas-oficinas` | comerciales | ✅ | ✅ | ✅ | ✅ | ✅ | 3/3 | ✅ | ✅ | `pass` | housing removed from comerciales |
| 24 | `locales-comerciales-retail` | comerciales | ✅ | ✅ | ✅ | ✅ | ✅ | 3/3 | ✅ | ✅ | `pass` | |
| 25 | `restaurantes-bares` | comerciales | ✅ | ✅ | ✅ | ✅ | ✅ | 3/3 | ✅ | ✅ | `pass` | checklist meta purged |
| 26 | `clinicas-centros-sanitarios` | comerciales | ✅ | ✅ | ✅ | ✅ | ✅ | 3/3 | ✅ | ✅ | `pass` | Wave 2 rewrite |
| 27 | `gimnasios-centros-deportivos` | comerciales | ✅ | ✅ | ✅ | ✅ | ✅ | 3/3 | ✅ | ✅ | `pass` | |
| 28 | `hoteles-alojamientos` | comerciales | ✅ | ✅ | ✅ | ✅ | ✅ | 3/3 | ✅ | ✅ | `pass` | Wave 2 rewrite |

URL: `/zonas/barcelona/{slug}/`

## Quality gate — audit remediation 2026-11-21

| Срез | Результат |
|------|-----------|
| Structure + editorial QA (`zonas.test.ts`) | ✅ PASS |
| Scenario districts 3–5, no barrios | 28/28 |
| Price-factors sections | 28/28 |
| Commercial H2 without city | 28/28 |
| «Aquí documentamos» claims | 0 |
| Proyectos teaser | **deferred** (thin bank; no new proyectos this wave) |
| Unique copy | 28/28 |

### Constraint

Не добавляем nuevos proyectos / FP entities в этой волне. Teaser остаётся скрыт (`MIN_PROYECTOS_SECTION=2`).

### Файлы

| Pack | File |
|------|------|
| Base (10) | `lib/zonas/geo-content-barcelona.ts` + `geo-districts-barcelona.ts` |
| Técnicos (12) | `lib/zonas/geo-content-barcelona-tecnicos.ts` |
| Comerciales (6) | `lib/zonas/geo-content-barcelona-comerciales.ts` |
| UI H2 | `lib/zonas/geo-ui-copy.ts` · `GeoServiceView.tsx` |
| QA | `content-qa.ts` (documentamos, H2 city, district clones, BCN↔SAB overlap) |

## Журнал аудита

| Дата | Что |
|------|-----|
| 2026-11-17 | E2 close PASS 28/28 structure |
| 2026-11-18 | Editorial raise CLOSED: 27 pass + pladur reference |
| 2026-11-21 | Full audit vs editorial standard (~6.2/10 mean); trackers overstated «pass» |
| 2026-11-21 | Remediation Waves 0–4: honesty notes, H2 leaf-tint, worst-leaf rewrites, entities/docs, QA gates; **proof deferred** |
| 2026-11-21 | Residual audit (post Waves 0–4): mean **~7.0/10** vs pladur 8; P0 none. Report [`geo-audit-bcn-sab-2026-11-21.md`](./geo-audit-bcn-sab-2026-11-21.md). P1 fixed: FAQ city-spam×3 + E2 assert, group-aware cues subtitle, district intros diversified. Residual: proof deferred, FAQ Q1/Q2 shape, commercial H2 verb family, entity recycling |
| 2026-11-21 | Residual wave B: FAQ shape ~half matrix; H2 verb variety; meta ≥50 BCN geo; housing trim + clínicas/gimnasios L3; FP montaje Horta; papel→salones retag; hub teaser OK (2 BCN). **Leaf teaser still needs new real proyectos** |
| 2026-11-21 | Quality gate re-verify: `zonas.test` + schema PASS; smoke **88/88**; report [`quality-gate-2026-11-21.md`](./quality-gate-2026-11-21.md) |

### Upgrade recipe (зафиксировано Wave A + audit)

1. factors `sectionsIntro` + 3–4 «Influyen…» cards  
2. scenario 3–5 notes + `includeBarrios: false` + coverage intro (без «obra documentada» filler)  
3. stamp purge + no false «documentamos»  
4. FAQ budget + encargo puntual (+ 2 leaf)  
5. one strong service×city H2 (workAreas); commercial without city  
6. allowlist + tracker; teaser only when ≥2 tagged proyectos  
