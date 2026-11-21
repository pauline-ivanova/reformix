# Guía Maestra de Contenido y SEO para Reformix Barcelona

Este documento es la guía de referencia para crear todas las páginas de servicios y landings del sitio web. Su objetivo es garantizar la consistencia, la calidad y la eficacia de nuestro contenido.

---

### 1. Filosofía General: "Calidad de Capital, Confianza Local"

Cada texto debe equilibrar dos conceptos clave:

*   **Estrategia SEO (para el robot):** Usamos un lenguaje claro, con las entidades y palabras clave correctas (`empresa de reformas`, `rehabilitación`, `presupuesto cerrado`, `Barcelona`, `Sabadell`, etc.).
*   **Narrativa de Transformación (para el humano):** No vendemos "reformas", vendemos **"la tranquilidad de un trabajo bien hecho"** y **"la transformación de un espacio en un hogar"**. Siempre envolvemos las características técnicas en los beneficios y emociones que aportan al cliente.

---

### 2. Tono y Estilo de Voz

*   **Cercano y Profesional:** Hablamos de forma clara y directa, pero siempre demostrando nuestra experiencia.
*   **Trato de "Tú":** Nos dirigimos al cliente directamente.
*   **Honesto y Transparente:** No usamos clichés como "líderes del sector" o "la reforma de tus sueños". Usamos frases como "presupuesto cerrado sin sorpresas" o "lo tratamos como si fuera nuestra casa".
*   **Enfocado en la Tranquilidad:** El hilo conductor de toda la comunicación es que eliminamos el estrés, la incertidumbre y los problemas asociados a una reforma.

---

### 3. Estrategia SEO de Contenido

*   **Geo-Foco Principal:** **Barcelona**. El dominio es `reformix.barcelona`, por lo que Barcelona debe aparecer como mercado principal en los H1 y textos clave.
*   **Geo-Foco Secundario (Nuestra Base):** **Sabadell y Vallès Occidental**. Esta es nuestra zona de experiencia, nuestro origen y prueba de nuestra cercanía. La usamos para reforzar la confianza y la logística.
*   **Enriquecimiento con Entidades:** Cada texto debe estar "saturado" de forma natural con un amplio campo semántico.
    *   **Sinónimos de Servicio:** `empresa de reformas`, `constructora`, `rehabilitación`, `interiorismo`...
    *   **Términos Técnicos:** `microcemento`, `parquet`, `pladur`, `aislamiento térmico`, `iluminación LED`...
    *   **Atributos de Confianza:** `presupuesto cerrado`, `garantía por escrito`, `equipo propio`, `seguros de responsabilidad civil`, `cumplimiento de plazos`, `coordinación de gremios`...

---

### 4. Estructura Base de una Página de Servicio

Toda página de servicio (ej. "Reforma de Cocina") debe seguir esta estructura lógica de 10 bloques:

1.  **Hero:** H1 claro (`Reforma de Cocina en Barcelona y Sabadell`), subtítulo enfocado en la transformación, y un CTA principal.
2.  **Panel de Confianza / Nuestra Promesa:** Un bloque de 4 `blurbs` (icono + título + texto corto) enfocado en las **promesas y beneficios** para el cliente (ej. `Control de tu Inversión`, `Un único interlocutor`, etc.). No describe el servicio, sino la tranquilidad que aporta.
3.  **Resumen Rápido (Quiénes Somos):** Un párrafo de texto conciso que responde a "¿Quiénes sois?" y "¿Dónde trabajáis?". Su objetivo es dar un anclaje geográfico y profesional inmediato. (ej. "Somos una empresa de Sabadell con equipo propio... damos servicio en Barcelona y Vallès Occidental...").
4.  **Problema / Dolor:** Un bloque que describe los problemas comunes que la reforma soluciona (ej. "cocina pequeña y oscura", "falta de almacenamiento").
5.  **Solución / Nuestros Servicios:** Cómo resolvemos esos problemas. Listado de servicios específicos (ej. "diseño y redistribución", "instalación de mobiliario", "electricidad e iluminación").
6.  **Beneficios Clave:** Un bloque tipo "blurbs" con 3-4 beneficios clave de reformar con nosotros (ej. "Diseño funcional", "Materiales de calidad", "Proceso sin estrés").
7.  **Proyectos Relacionados:** Galería con 2-4 ejemplos de proyectos de este tipo, con подписи (`"Cocina con isla en Barcelona (Eixample)"`).
8.  **Nuestro Proceso (Adaptado):** El proceso de 4 pasos, pero adaptado al servicio específico.
9.  **FAQ (Específico):** 3-5 preguntas frecuentes relacionadas con este servicio (ej. "¿Cuánto tarda la reforma de una cocina?", "¿Qué materiales recomendáis para la encimera?").
10. **CTA Final:** Un último y potente llamado a la acción para pedir presupuesto.

**Páginas geo (`/zonas/{ciudad}/`, `/zonas/{ciudad}/{servicio}/`):** no usan esta estructura de pillar 1:1. Canon e intents → [`docs/local-landings/content-rules.md`](../local-landings/content-rules.md). Checklist operativo (referencias Barcelona hub + `reformas-integrales-pisos`) → [`docs/local-landings/playbook-geo.md`](../local-landings/playbook-geo.md).

---

### 5. Fórmulas para Metadatos (Title y Description)

**IMPORTANTE:** La longitud se cuenta **incluyendo todos los espacios** entre palabras.

*   **Title (45-55 caracteres, incluyendo espacios):** `[Servicio Principal] en [Geo Principal] y [Geo Secundario] | Reformix`
    *   *Ejemplo:* `Reforma de Cocina en Barcelona y Sabadell | Reformix` (52 caracteres con espacios)
    *   **Nota:** Si la frase `[Servicio] en [Geo] y [Geo]` ya ocupa ~50-55 caracteres, se puede omitir el nombre de la marca para mayor claridad. Google suele añadirlo automáticamente.
*   **Meta Description (hasta 150 caracteres, incluyendo espacios):** `[Verbo de transformación] tu [estancia] en [Geo]. Disfruta de un [beneficio 1], [beneficio 2] y [beneficio 3]. ¡Pide presupuesto!`
    *   *Ejemplo:* `Transforma tu cocina en Barcelona y Vallès Occidental. Disfruta de un diseño a medida, presupuesto cerrado y garantía por escrito. ¡Pide presupuesto!` (143 caracteres con espacios)

---

### 6. Checklist de Micro-Contenido SEO

Antes de publicar cualquier página, verificar:

*   **[ ] Nombres de archivo de imagen:** Descriptivos y con guiones (ej. `reforma-cocina-moderna-barcelona-eixample.webp`). Растр в `public/images` → **WebP**. Канон: [`image-assets-contract.md`](./image-assets-contract.md).
*   **[ ] Texto ALT de imagen:** Describe la imagen e incluye la palabra clave principal y la geografía.
*   **[ ] Подписи a las imágenes (Captions):** Visibles en las galerías, describiendo el proyecto y la ubicación.
*   **[ ] Embedded XMP (rights):** strip GPS/junk + бренд-блок Reformix (не SEO-ключевики в файле) — см. контракт.
*   **[ ] Textos de Enlaces (Anchors):** Los enlaces internos deben ser descriptivos (ej. `ver nuestros proyectos de cocinas` en lugar de `clic aquí`).
