# City hub audit — 2026-11-21

Канон: [`playbook-geo.md`](./playbook-geo.md) §2 + [`content-rules.md`](./content-rules.md).  
Адаптация: [`geo-editorial-standard.md`](./geo-editorial-standard.md) (голос / L3 / proof ≥2 / без AI-штампов).  
Не применялся полный geo-чеклист (цена leaf, scenario districts, workAreas).

**Метод:** `getHubPageModel` ×32 + deep BCN/SAB + spot MVP.  
**Проход:** отчёт + фикс P0–P1 (§5) применён 2026-11-21.

---

## 1. Verdict

Фаза 1 хабов **честная по wiring и honesty**: каталог/CTA/proof-gate/ZBE-distritos не врут; banned пуст.  
Barcelona ≈ эталон (~8.5/10); Sabadell peer (~7.5) с дырой QA; **30 MVP** — осознанный light (~5.5–6.5), шаблонный copy + 1–2 municipal entities — не doorway-слом, но и не «усиленный хаб».

**P0 критичных не найдено.** P1 — QA coverage, meta titles, first-party на hub cues, полный banned sweep.

---

## 2. Scorecard (0–10)

Веса: Intent · Funnel/CTA · Catalog · Copy honesty · Entities · Districts · Proof · Schema/QA.  
MVP **не** штрафуются за отсутствие BCN-depth (PLAN §6).

| City | Overall | Notes |
|------|---------|-------|
| barcelona | **8.5** | 10 districts, 4 entities, 28 landing→geo, proyectos teaser (2), city-aware FAQ/meta |
| sabadell | **7.5** | bespoke copy, 4 entities, 28 landing→geo, 0 proyectos (honest hide); model QA weak |
| castelldefels | **6.5** | municipal + first-party; 1 proyecto hidden; template prose |
| hospitalet-de-llobregat | **6.2** | dense-logistics FAQ; 1 municipal; covered→pillar |
| badalona | **6.2** | same pattern |
| santa-coloma-de-gramenet | **6.1** | dense logistics FAQ |
| sant-adria-de-besos | **6.1** | dense logistics FAQ |
| el-prat-de-llobregat | **6.3** | municipal + housing |
| sant-cugat-del-valles | **6.3** | municipal + housing |
| badia-del-valles | **6.3** | municipal + housing |
| matadepera | **6.3** | municipal + housing (casas) |
| terrassa | **5.8** | 1 municipal; template |
| Remaining 19 MVP | **5.5–5.9** | 1 municipal D6; template `${name}`/`${comarca}`; covered→pillar; 0 proof |

### Rubric snapshot (BCN / SAB / typical MVP)

| Criterion | BCN | SAB | MVP typ. |
|-----------|-----|-----|----------|
| Intent ≠ homepage | 9 | 9 | 7 |
| Funnel + CTA `/contacto` | 9 | 9 | 8 |
| Catalog order / hrefs | 9 | 9 | 8 |
| Copy uniqueness / honesty | 8 | 8 | 4 |
| Entities 2–4 / L3 / no retail | 8* | 8 | 5 (often 1) |
| Districts | 9 | n/a omit | n/a |
| Proof ≥2 gate | 9 | 7 (0 hide) | 7 (0 hide) |
| Schema / QA readiness | 8 | 5 | 4 |

\* BCN: diversification ставила municipal/housing/logistics/waste — first-party на hub был eligible, но не в top-4 (P1).

---

## 3. Inventory facts (все 32)

| Check | Result |
|-------|--------|
| Services per hub | 28 everywhere |
| badHref | **0** |
| Banned on full public surface | **0** |
| FAQ length | **4** everywhere |
| ZBE / 10 distritos in FAQ | **only barcelona** |
| metaDistritos | **only barcelona** |
| retail/diy on hub cues | **0** |
| Districts block | **only barcelona** (10) |
| Proyectos section | barcelona **2**; castelldefels raw 1 → **hidden**; else 0 |
| Entities ≥1 | **32/32** (D6) |
| Entities ≥2 | BCN, SAB, prat, castelldefels, sant-cugat, badia, matadepera |
| Landing catalog | barcelona + sabadell only |

---

## 4. Findings

### P0 — critical honesty / wiring

*Нет открытых P0.* Gate proyectos, CTA без `?service=`, ZBE/distritos city-aware, banned, retail-off-hub — в порядке.

### P1 — phase-1 readiness

| ID | Finding | Evidence | Fix in this pass |
|----|---------|----------|------------------|
| P1-1 | Sabadell hub model почти не покрыт тестами | нет `getHubPageModel('sabadell')` / `getHubServiceLinks('sabadell')` | ✅ tests |
| P1-2 | Hub FAQ/meta/banned не прогоняются по всем 32 | только BCN+SAB partial `hubCopyParts` | ✅ sweep |
| P1-3 | `hubFaqItems.length === 4` не asserted | inventory OK, test missing | ✅ |
| P1-4 | CTA hub без `?service=` не automated | `CityHubView` hardcodes `/contacto` | ✅ constant + assert |
| P1-5 | Meta titles многих MVP &lt; 45 знаков | Badia 39, Sant Just 40, … | ✅ `hubMetaTitle` band 45–65 |
| P1-6 | Hub cues BCN без first-party при наличии FP entities | order municipal→housing→logistics→waste | ✅ hub type order prefers first-party |
| P1-7 | Montaje last in técnicos UI не asserted | fold в `CityHubView` only | ✅ assert via service order helper/test |

### P2 — backlog (не чиним)

| ID | Finding |
|----|---------|
| P2-1 | 26 MVP: template hero/about/FAQ (ожидаемо phase 1) |
| P2-2 | Один shared hero asset `reformas-barcelona-salon-hero.webp` на все города |
| P2-3 | Depth entities: большинство 1× municipal; добор housing/waste/FP только с proof |
| P2-4 | Sabadell / MVP: 0 tagged proyectos → teaser скрыт |
| P2-5 | Schema e2e: ItemList length vs live services на route |
| P2-6 | Editorial voice polish BCN about («distinto del resto…») vs homepage — ок, но можно сильнее buyer-hook |

---

## 5. Исправлено в этом проходе

P0: нечего чинить.  
P1 закрыты:

1. `hubMetaTitle` — кандидаты в band 45–65  
2. `HUB_CONTACT_HREF` + `CityHubView`  
3. `groupHubServicesForDisplay` (montaje last) + тест  
4. `getHubEntitiesForCity` — prefer `first-party`  
5. `zonas.test.ts` — SAB model, all-32 FAQ/meta/banned/stamps, CTA, montaje last  

Файлы: `hub-ui-copy.ts`, `entities.ts`, `derived.ts`, `index.ts`, `CityHubView.tsx`, `zonas.test.ts`.  
Побочно для зелёного QG: heading balance `pintura-interior` (`Aplicar el color`) — не hub, но блокировал `zonas.test.ts`.

---

## 6. Automation gaps (после фикса — целевое состояние)

| Area | Before | After P1 |
|------|--------|----------|
| BCN hub model | strong | strong |
| SAB hub model | helpers only | model + catalog + entities |
| All-cities FAQ/meta/banned | no | yes |
| CTA `?service=` | no | yes |
| Meta title band | BCN ad-hoc | all hubs 45–65 |
| Hub first-party cue | often dropped | preferred in hub order |

---

## 7. Рекомендуемый порядок дальше (P2)

1. Второй proyecto Sabadell (для teaser) — когда будет real case.  
2. Hero asset не-BCN или нейтральный.  
3. Schema route-level assert ItemList === hub services.
4. Остальные lonely MVP entities (≥2) — только с L3 proof, не форсить.

---

## 8. Hub editorial raise 2026-11-21 (post-audit)

Закрыто по замечаниям Hospitalet × паттерн ×32:

| ID | Fix |
|----|-----|
| Origin about/FAQ | `hubAboutText` / `hubFaqItems` без «Desde Sabadell» / «¿Desde dónde…?»; Sabadell = base local |
| CTA dedupe | `hubCtaDescription` + geo CTA prose без «sin compromiso» (chip остаётся) |
| Catalog teasers | `hubServiceTeaser`: buyer/LSI leaf **без** city spam; overrides = local angle (LHT/Bad/Terrassa/Sant Cugat); UI landing+covered; `hubTeaserCitySpamIssues` |
| Condiciones ≥2 | housing + municipal на Hospitalet / Badalona / Terrassa; retail остаётся geo |
| QA | `originCityLeakIssues` (не-Sabadell), `hubOriginFaqIssues`, `ctaSinCompromisoDedupeIssues`, teaser ≠ Página del servicio |

Файлы: `hub-ui-copy.ts`, `hub-service-teasers.ts`, `content-qa.ts`, `CityHubView.tsx`, `GeoServiceView.tsx`, `entities-data.ts`, `zonas.test.ts`, playbook §2/§4, `entities.md`.
