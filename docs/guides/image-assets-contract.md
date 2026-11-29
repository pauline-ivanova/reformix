# Image assets contract (Reformix)

Канон для растров в `public/images/**`. SVG (`/reformix-logo.svg` и т.п.) **вне** этого контракта.

SEO-сигнал для ранжирования: **имя файла + HTML `alt` + captions + page/OG meta**.  
Embedded XMP — **rights / hygiene / provenance**, не рычаг под ключевики.

---

## 1. Формат

| Тип | Формат |
|-----|--------|
| Растр в `public/images` | **WebP** (lossy для фото; lossless или near-lossless для UI/лого с альфой) |
| Векторный логотип сайта | SVG (не конвертировать в WebP) |

Не хранить JPEG/PNG в `public/images` (кроме временных черновиков вне этой папки).

---

## 2. Имена файлов

- Испанский **kebab-case**, без пробелов и `_`.
- Контент / hero / OG: `{servicio}-{detalle?}-{geo?}`.webp  
  Пример: `reforma-cocina-moderna-barcelona-eixample.webp`.
- Проекты: папка = slug; файл = `{antes|despues|proceso}-{NN}-{escena}.webp`.
- Переиспользуемые UI-иконки шагов: `proceso-paso-01.webp` … (без названия конкретного этапа). Не дублировать (`fontaneria-paso-*` и т.п. — тот же набор).
- Рядом с видимым заголовком шага: HTML `alt=""` (декоративные номера; текст шага уже в title).
- Бренд: `reformix-wordmark-horizontal.webp`, `reformix-logo-vertical-white.webp`.
- Default hero/OG fallback: `reformas-barcelona-salon-hero.webp`.

См. также checklist в [`Guia_de_Contenido_y_SEO.md`](./Guia_de_Contenido_y_SEO.md) и шаблоны в [`Entity SEO.md`](./Entity%20SEO.md).

---

## 3. Embedded metadata (XMP)

При публикации каждого растра:

### Strip (обязательно)

- GPS / координаты
- Модель камеры, серийники
- Мусор экспорта (Canva titles вроде «Proyecto 2 - 22», чужие CreatorTool)

Практически: **re-encode → записать только канонический XMP**.

### Write (обязательно, единый бренд-блок)

| Поле | Значение |
|------|----------|
| `dc:creator` | `Reformix Barcelona` |
| `dc:rights` | `© {YEAR} Reformix Barcelona. Todos los derechos reservados.` |
| `photoshop:Credit` | `Reformix Barcelona` |
| `photoshop:Source` / `xmpRights:WebStatement` | `https://reformix.barcelona` |
| `dc:title` | Человекочитаемое имя из **basename** (дефисы → пробелы), без второго SEO-текста |
| `dc:description` | `Reformix Barcelona — {title}` |

Не дублировать и не расходиться с HTML `alt`: ALT остаётся источником истины для страницы.

Формат контейнера: **XMP chunk** в WebP (`XMP ` RIFF).

---

## 4. HTML / page meta (напоминание)

- `alt` — описание + ключ + geo (гайд SEO).
- Captions в галереях — видимый текст.
- OG/Twitter — через `generateStandardMetadata` / alcance metadata (не через бинарник).

---

## 5. Checklist перед коммитом нового ассета

- [ ] WebP, имя по §2
- [ ] Ссылки в коде обновлены
- [ ] XMP по §3 (strip + brand)
- [ ] `alt` / caption на странице
- [ ] SVG-логотипы не трогали
- [ ] Проекты: watermark по §6 (без blur-замазки phone stamp)

---

## 6. Proyectos — watermark и phone stamp

Канон для растров в `public/images/proyectos/{slug}/` (утверждён 2026-11-29).

### Phone stamp (REDMI / Xiaomi и аналоги)

1. После EXIF `rotate` — **обрезать низ ~12%** высоты.
2. **Не** размывать / клонировать / «замазывать» зону штампа: blur-полоса заметнее самого stamp.

### Watermark Reformix

| Параметр | Значение |
|----------|----------|
| Логотип | `public/reformix-logo.svg` (горизонтальный), заливка → **белый** |
| Подложка | тёмная полупрозрачная rounded-плашка (не белая; не plain-текст `REFORMIX / BARCELONA`) |
| Позиция | нижний левый угол |
| Размер | якорь как на **вертикали**: `ref = min(w,h)`; для landscape дополнительно `× (short/long)`, чтобы в lightbox не раздувалось |
| Коэф. | `despues` ≈ `0.30 × ref × comp`; `antes`/`proceso` ≈ `0.24 × ref × comp` |

### Выход

- WebP ~q82, max width **1800**, без GPS оригинала, XMP по §3.
- После пересборки — bump `GALLERY_IMG_V` в `app/components/blocks/ProjectGallery.tsx` (cache-bust).

Cursor rule: `.cursor/rules/proyectos-photo-watermark.mdc`.
