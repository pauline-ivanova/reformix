# G5 Wave 3 — Cerdanyola del Vallès + Sant Cugat del Vallès

**Статус:** ✅ scope утверждён · **в работе** (2026-12-06) — Cerdanyola×4 + Sant Cugat×2 в коде  
**Scope-источник:** [`proposals-semrush-gsc-2026-11-30.md`](./proposals-semrush-gsc-2026-11-30.md) §B2  
**Стратегия:** city-pack; oficinas **в pack** ок; proof ≠ gate; одинокие geo out.  
**Эталон:** Wave 1 [`wave1-g5-montcada-barbera.md`](./wave1-g5-montcada-barbera.md) · Wave 2 [`wave2-g5-terrassa-badalona.md`](./wave2-g5-terrassa-badalona.md)

---

## Scope (6 geo-service)

Сейчас в матрице: `covered` → цель: `landing` + unique copy.

### Cerdanyola del Vallès (pack ×4)

| # | URL | Заметка |
|---|-----|---------|
| 1 | `/zonas/cerdanyola-del-valles/reformas-banos/` | Residential |
| 2 | `/zonas/cerdanyola-del-valles/reformas-cocinas/` | Sibling |
| 3 | `/zonas/cerdanyola-del-valles/reformas-integrales-pisos/` | Закрывает residential |
| 4 | `/zonas/cerdanyola-del-valles/reformas-oficinas/` | Сильный GSC-pull; **в pack**, proof ≠ gate |

### Sant Cugat del Vallès (pack ×2)

| # | URL | Заметка |
|---|-----|---------|
| 5 | `/zonas/sant-cugat-del-valles/reformas-integrales-pisos/` | Не alone |
| 6 | `/zonas/sant-cugat-del-valles/reformas-banos/` | Пара; cocinas ~0 → не форсить 3-й |

### Явно out of scope этой волны

- Esplugues × integrales only (одинокий → hub-only).
- Badia / El Prat oficinas-only; full-matrix; montaje×город.

---

## План работ (чеклист)

### 0. Registry / каркас

- [x] `GEO_SELECTIVE_LANDINGS` Cerdanyola×4 → `landing` (2026-12-06)
- [x] Sant Cugat×2 → `landing` (2026-12-06)
- [x] Остальные leaf Cerdanyola → `covered`
- [x] Остальные leaf Sant Cugat → `covered` (cocinas / oficinas out)
- [x] Хаб Cerdanyola: ссылки на 4 geo
- [x] Хаб Sant Cugat: ссылки на 2 geo
- [x] Sitemap `/zonas/**` подхватывает Cerdanyola×4 + Sant Cugat×2 (`getAllLandingCells`)
- [x] `zonas.test.ts` PASS (полный Wave 3)

### 1. Entities

- [x] Cerdanyola: leaf-angles ×4 · `entities-angles-cerdanyola.ts` + `cer-deixalleria-municipal`
- [x] Sant Cugat: leaf-angles ×2 · `entities-angles-sant-cugat.ts` + `scv-deixalleria-can-calopa`
- [x] Без invented proyectos; Assessor / núcleo↔urbanización / Can Calopa

### 2. Unique copy

- [x] Pack `geo-content-cerdanyola.ts` (×4) · wire в `geo-content.ts`
- [x] Pack `geo-content-sant-cugat.ts` (×2) · wire в `geo-content.ts`
- [x] Hub copy Cerdanyola (S-587 / núcleo↔casa / deixalleria)
- [x] Hub copy Sant Cugat (Assessor / núcleo↔urbanización / Can Calopa)
- [x] Editorial QG Cerdanyola — `tools/qg-cerdanyola-wave3.ts`
- [x] Editorial QG Sant Cugat — `tools/qg-sant-cugat-wave3.ts`

### 3. Proof / teaser

- [ ] Tagged proof желателен, не блокер — сейчас **0** на оба города

### 4. Запуск

- [x] Smoke URL Cerdanyola hub + ×4 geo (200 + CTA `?service=` via :3000)
- [x] Smoke URL Sant Cugat hub + ×2 geo (200 via existing :3000)
- [x] Quality gate · `qg-cerdanyola-wave3.ts` 93 PASS / 1 SOFT · `qg-sant-cugat-wave3.ts` 52 PASS
- [x] `zonas.test.ts` PASS (полный Wave 3)
- [ ] GSC после индексации

**DoD:** 6× `landing` · unique packs · hub links · sitemap · tests · без цен · без invented proyectos.  
**Прогресс 2026-12-06:** Cerdanyola×4 + Sant Cugat×2 shipped (registry + packs + entities + hub + QG + smoke).
