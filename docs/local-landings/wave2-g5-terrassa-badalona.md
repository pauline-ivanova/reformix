# G5 Wave 2 — Terrassa + Badalona

**Статус:** ✅ **Wave 2 ×8 в коде** (2026-12-06) — Terrassa×4 + Badalona×4; smoke Badalona вручную если порт занят  
**Scope-источник:** [`proposals-semrush-gsc-2026-11-30.md`](./proposals-semrush-gsc-2026-11-30.md) §B1  
**Стратегия:** city-pack ≥2–3; oficinas/pladur **в pack** ок; proof ≠ gate ship; одинокие geo out.  
**Эталон сборки:** [`playbook-geo.md`](./playbook-geo.md) · [`geo-editorial-standard.md`](./geo-editorial-standard.md) · Wave 1 [`wave1-g5-montcada-barbera.md`](./wave1-g5-montcada-barbera.md)

---

## Scope (8 geo-service)

Сейчас в матрице: `covered`. Цель волны: `landing` + unique copy.

### Terrassa (pack ×4)

| # | URL | Заметка |
|---|-----|---------|
| 1 | `/zonas/terrassa/reformas-integrales-pisos/` | Residential head |
| 2 | `/zonas/terrassa/reformas-cocinas/` | Sibling |
| 3 | `/zonas/terrassa/reformas-banos/` | Sibling |
| 4 | `/zonas/terrassa/pladur/` | GSC pull; sibling pack (не lonely) |

Terrassa oficinas — **out** этой волны (слабее pladur; опц. после ретро).

### Badalona (pack ×4)

| # | URL | Заметка |
|---|-----|---------|
| 5 | `/zonas/badalona/reformas-integrales-pisos/` | Residential head |
| 6 | `/zonas/badalona/reformas-cocinas/` | Sibling |
| 7 | `/zonas/badalona/reformas-banos/` | Sibling |
| 8 | `/zonas/badalona/reformas-oficinas/` | В pack, не alone; proof ≠ gate |

### Явно out of scope этой волны

- Montaje × город; одинокие oficinas-города (Badia / El Prat); Esplugues×1; full-matrix 28 leaf.
- Wave 3 (Cerdanyola / Sant Cugat) — отдельный трекер [`wave3-g5-cerdanyola-sant-cugat.md`](./wave3-g5-cerdanyola-sant-cugat.md).

---

## План работ (чеклист)

### 0. Registry / каркас

- [x] Точечные ячейки Terrassa×4 через `GEO_SELECTIVE_LANDINGS` → `landing` (2026-12-06)
- [x] Badalona×4 → `landing` (2026-12-06)
- [x] Остальные leaf Terrassa остаются `covered` (oficinas out)
- [x] Остальные leaf Badalona остаются `covered` (pladur / locales out)
- [x] Хаб Terrassa: ссылки на 4 geo вместо pillar
- [x] Хаб Badalona: ссылки на 4 geo
- [x] Sitemap `/zonas/**` подхватывает Terrassa×4 + Badalona×4 (`getAllLandingCells`)
- [x] `zonas.test.ts` PASS (полный Wave 2) — asserts Terrassa + Badalona

### 1. Entities (light → publishable)

- [x] Terrassa: leaf-angles ×4 · `entities-angles-terrassa.ts` + `ter-deixalleria-can-barba`
- [x] Badalona: leaf-angles ×4 · `entities-angles-badalona.ts` + `bad-deixalleria-pomar`
- [x] Без выдуманного retail; IKEA Montigalà уже geo-only для Badalona

### 2. Unique copy

- [x] Pack `geo-content-terrassa.ts` (×4) · wire в `geo-content.ts`
- [x] Pack `geo-content-badalona.ts` (×4) · wire в `geo-content.ts`
- [x] Hub copy Terrassa (CMOB / Can Barba / bloque↔casa)
- [x] Hub copy Badalona (assabentat / Pomar / trama↔ladera)
- [x] Editorial QG Terrassa — `tools/qg-terrassa-wave2.ts` (dedupe MIR/SAB + body↔entity + balance; 2026-12-06)
- [x] Editorial QG Badalona — `tools/qg-badalona-wave2.ts` (raise: cut body↔entity + Terrassa-rename; **94 PASS / 0 SOFT / 0 FAIL**)

### 3. Proof / teaser

- [ ] Tagged proof желателен, **не** блокер ship
- Банк сейчас: Terrassa×1 · Badalona×0 — см. [`proof-gaps-sitewide.md`](./proof-gaps-sitewide.md)

### 4. Запуск

- [x] Smoke Terrassa×4 + hub → 200 (2026-12-06 localhost:3000)
- [x] Smoke Badalona×4 + hub + CTA `?service=` → 200 (2026-12-06)
- [x] Quality gate / `zonas.test` PASS
- [ ] GSC после индексации
- [ ] Ретро → старт Wave 3

**DoD:** 8× `landing` · unique packs · hub links · sitemap · tests · без цен · без invented proyectos.  
**Прогресс 2026-12-06:** Wave 2 **QG PASS** — Terrassa 94/0/0 · Badalona 94/0/0 · `zonas.test` · schema · smoke×10 + CTA.
