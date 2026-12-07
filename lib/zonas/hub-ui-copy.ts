/** Buyer-facing UI copy for city hubs (kept testable). */

export type HubCopyCity = {
  slug: string;
  name: string;
  comarca: string;
};

/** Hub CTA — always contact without a narrow `?service=` donor. */
export const HUB_CONTACT_HREF = '/contacto';

function isBarcelona(slug: string): boolean {
  return slug === 'barcelona';
}

function isSabadell(slug: string): boolean {
  return slug === 'sabadell';
}

function isVilanova(slug: string): boolean {
  return slug === 'vilanova-i-la-geltru';
}

function isSitges(slug: string): boolean {
  return slug === 'sitges';
}

function isMontcada(slug: string): boolean {
  return slug === 'montcada-i-reixac';
}

function isBarbera(slug: string): boolean {
  return slug === 'barbera-del-valles';
}

function isTerrassa(slug: string): boolean {
  return slug === 'terrassa';
}

function isBadalona(slug: string): boolean {
  return slug === 'badalona';
}

function isCerdanyola(slug: string): boolean {
  return slug === 'cerdanyola-del-valles';
}

function isSantCugat(slug: string): boolean {
  return slug === 'sant-cugat-del-valles';
}

/** Dense AMB cores where ZBE / carga often matter (not every Vallès village). */
function mentionsDenseLogistics(slug: string): boolean {
  return (
    slug === 'barcelona' ||
    slug === 'hospitalet-de-llobregat' ||
    slug === 'badalona' ||
    slug === 'santa-coloma-de-gramenet' ||
    slug === 'sant-adria-de-besos'
  );
}

export function hubHeroSubtitle(city: HubCopyCity): string {
  if (isBarcelona(city.slug)) {
    return `Reformas en Barcelona por distrito: visita, alcance por escrito y presupuesto cerrado. Elige el servicio en el catálogo o cuéntanos el piso o local.`;
  }
  if (isSabadell(city.slug)) {
    return `Reformas en Sabadell desde nuestra base: visita, alcance por escrito y presupuesto cerrado. Catálogo de trabajos en el municipio o cuéntanos tu caso.`;
  }
  if (isVilanova(city.slug)) {
    return `Reformas en Vilanova i la Geltrú: pisos de trama del Garraf con presupuesto cerrado tras visita. Elige el servicio o cuéntanos el piso.`;
  }
  if (isSitges(city.slug)) {
    return `Reformas en Sitges: casco, urbanización o Les Botigues — tipología primero, luego presupuesto cerrado.`;
  }
  if (isMontcada(city.slug)) {
    return `Reformas en Montcada i Reixac: visita, alcance por escrito y presupuesto cerrado. Elige el servicio en el catálogo o cuéntanos tu caso.`;
  }
  if (isBarbera(city.slug)) {
    return `Reformas en Barberà del Vallès: visita, alcance por escrito y presupuesto cerrado. Elige el servicio en el catálogo o cuéntanos tu caso.`;
  }
  if (isTerrassa(city.slug)) {
    return `Reformas en Terrassa: visita, alcance por escrito y presupuesto cerrado. Elige el servicio en el catálogo o cuéntanos tu caso.`;
  }
  if (isBadalona(city.slug)) {
    return `Reformas en Badalona: visita, alcance por escrito y presupuesto cerrado. Elige el servicio en el catálogo o cuéntanos tu caso.`;
  }
  if (isCerdanyola(city.slug)) {
    return `Reformas en Cerdanyola del Vallès: visita, alcance por escrito y presupuesto cerrado. Elige el servicio en el catálogo o cuéntanos tu caso.`;
  }
  if (isSantCugat(city.slug)) {
    return `Reformas en Sant Cugat del Vallès: visita, alcance por escrito y presupuesto cerrado. Elige el servicio en el catálogo o cuéntanos tu caso.`;
  }
  return `Reformas en ${city.name} con visita, alcance por escrito y presupuesto cerrado. Elige el tipo de obra en el catálogo o cuéntanos tu caso.`;
}

export function hubAboutText(city: HubCopyCity): string {
  if (isBarcelona(city.slug)) {
    return `Reformas de vivienda y local en Barcelona (Barcelonès), en los 10 distritos oficiales. Lo que mueve plazos y precio aquí es el distrito, la finca (portal, ascensor, vecinos, tipología) y el régimen de obras (eObres / comunicació) — distinto del resto del área metropolitana. Debajo, el catálogo de trabajos en la ciudad.`;
  }
  if (isSabadell(city.slug)) {
    return `Base en Sabadell (${city.comarca}): coordinamos desde aquí reforma de vivienda y local. En piso de trama pesan portal, vecinos y Punts Blaus; en casa del Vallès, acceso de parcela y envolvente. El trámite habitual es la comunicación previa municipal — no una logística “desde fuera”. Debajo, el catálogo de trabajos en el municipio.`;
  }
  if (isVilanova(city.slug)) {
    return `En Vilanova i la Geltrú (${city.comarca}) la obra habitual es piso de trama: portal, vecinos, ruido y salida de escombro marcan el calendario. Las reformas menores suelen ir por comunicación previa municipal; si hay estructura o cambio de uso, corresponde otro régimen.`;
  }
  if (isSitges(city.slug)) {
    return `En Sitges (${city.comarca}) no es lo mismo un piso del casco o eixample que una casa en urbanización o en Les Botigues: acceso, residuos y fachada cambian el plan. Muchas obras interiores de pequeña entidad van por comunicación previa; redistribución, estructura o patrimonio piden otro trámite.`;
  }
  if (isMontcada(city.slug)) {
    return `En Montcada i Reixac (${city.comarca}) pesan el código de obra municipal, si el piso es de núcleo o de borde con mejor acceso, y cómo se retira el escombro (punto limpio de La Ferreria o contenedor). Debajo, el catálogo de trabajos en el municipio.`;
  }
  if (isBarbera(city.slug)) {
    return `En Barberà del Vallès (${city.comarca}) el stock es mayoritariamente plurifamiliar: portal, vecinos y la comunicación previa con papeles técnicos marcan baños y locales. El punto limpio de Circumval·lació entra en el plan de residuos cuando el volumen encaja.`;
  }
  if (isTerrassa(city.slug)) {
    return `En Terrassa (${city.comarca}) pesan la comunicación previa municipal, si es piso de bloque o casa/adosado del Vallès, y cómo se retira el escombro (punto limpio Can Barba o contenedor). Debajo, el catálogo de trabajos en el municipio — con páginas locales de integrales, cocinas, baños y pladur.`;
  }
  if (isBadalona(city.slug)) {
    return `En Badalona (${city.comarca}) pesan el trámite de obras menores, si es piso de trama o vivienda en pendiente hacia Collserola, y cómo se retira el escombro (punto limpio Pomar o contenedor). Debajo, el catálogo de trabajos en el municipio — con páginas locales de integrales, cocinas, baños y oficinas.`;
  }
  if (isCerdanyola(city.slug)) {
    return `En Cerdanyola del Vallès (${city.comarca}) pesan la comunicación simplificada de obras menores, si es piso del núcleo o casa/adosado, y cómo se retira el escombro (punto limpio municipal o contenedor). Debajo, el catálogo de trabajos en el municipio — con páginas locales de baños, cocinas, integrales y oficinas.`;
  }
  if (isSantCugat(city.slug)) {
    return `En Sant Cugat del Vallès (${city.comarca}) pesan el asesor municipal de trámites (comunicación previa frente a licencia), si es piso del núcleo o casa en urbanización, y cómo se retira el escombro (punto limpio Can Calopa o contenedor). Debajo, el catálogo de trabajos en el municipio — con páginas locales de integrales y baños.`;
  }
  return `Reformas de vivienda y local en ${city.name} (${city.comarca}). Debajo, el espectro de trabajos en este municipio y qué condiciona la ejecución según la finca y el acceso.`;
}

export function hubServicesTitle(cityName: string): string {
  return `Servicios de reformas en ${cityName}`;
}

export function hubServicesSubtitle(city: HubCopyCity): string {
  if (isBarcelona(city.slug) || isSabadell(city.slug)) {
    return 'Integrales, por estancia, técnicos y comerciales. Cada línea abre la página local del servicio para ver alcance y pedir presupuesto.';
  }
  if (isVilanova(city.slug) || isSitges(city.slug)) {
    return 'Integrales, por estancia, técnicos y comerciales. Abre el servicio para ver el alcance y pedir presupuesto en este municipio.';
  }
  return 'Integrales, por estancia, técnicos y comerciales. Entra en el servicio que te interesa para ver el alcance general y pedir presupuesto en este municipio.';
}

export function hubLocalCuesSubtitle(city?: HubCopyCity): string {
  if (city && isVilanova(city.slug)) {
    return 'Trámite municipal, trama de pisos y franjas de ruido o escombro que suelen fijar el calendario.';
  }
  if (city && isSitges(city.slug)) {
    return 'Comunicación previa de pequeña entidad, acceso al portal o a la parcela, y residuos según el núcleo.';
  }
  if (city && isMontcada(city.slug)) {
    return 'Trámite municipal, tipología núcleo o borde, y retirada de escombro (punto limpio o contenedor).';
  }
  if (city && isBarbera(city.slug)) {
    return 'Comunicación previa con papeles técnicos, trama plurifamiliar y punto limpio municipal.';
  }
  if (city && isTerrassa(city.slug)) {
    return 'Comunicación previa municipal, tipología bloque o casa, y retirada de escombro (Can Barba o contenedor).';
  }
  if (city && isBadalona(city.slug)) {
    return 'Trámite de obras menores, tipología trama o ladera, y retirada de escombro (Pomar o contenedor).';
  }
  if (city && isCerdanyola(city.slug)) {
    return 'Comunicación simplificada, tipología núcleo o casa, y retirada de escombro (punto limpio o contenedor).';
  }
  if (city && isSantCugat(city.slug)) {
    return 'Asesor municipal de trámites, tipología núcleo o urbanización, y retirada de escombro (Can Calopa o contenedor).';
  }
  return 'Qué trámite, tipología y acceso suelen marcar plazos y logística antes del presupuesto.';
}

export function hubCtaDescription(city: HubCopyCity): string {
  if (isBarcelona(city.slug)) {
    return 'Indica distrito o barrio y el tipo de obra: te respondemos con el siguiente paso.';
  }
  if (isVilanova(city.slug)) {
    return 'Indica barrio o zona del piso y el tipo de obra: te respondemos con el siguiente paso.';
  }
  if (isSitges(city.slug)) {
    return 'Indica si es casco, urbanización u otro núcleo y el tipo de obra: te respondemos con el siguiente paso.';
  }
  return 'Indica la zona del municipio y el tipo de obra: te respondemos con el siguiente paso.';
}

export function hubFaqTitle(cityName: string): string {
  return `Preguntas frecuentes en ${cityName}`;
}

export function hubFaqItems(city: HubCopyCity) {
  const coverage = isBarcelona(city.slug)
    ? {
        question: `¿Trabajáis en todos los distritos de ${city.name}?`,
        answer: `Sí: los 10 distritos oficiales. La visita y el plan de obra se adaptan a la finca — acceso, vecinos y tipología del piso o local.`,
      }
    : isVilanova(city.slug)
      ? {
          question: '¿Cubís todo Vilanova i la Geltrú?',
          answer:
            'Sí: núcleo y barrios del municipio. En piso de trama adaptamos visita y plan a portal, vecinos y acceso real del bloque.',
        }
      : isSitges(city.slug)
        ? {
            question: '¿Cubís todo Sitges?',
            answer:
              'Sí: casco, eixample, urbanizaciones y núcleos como Les Botigues o Garraf. La visita fija acceso y tipología antes del presupuesto.',
          }
        : {
            question: `¿Cubís todo el municipio de ${city.name}?`,
            answer: `Sí: trabajamos en ${city.name}. La visita y el plan de obra se adaptan a la finca — acceso, vecinos y tipología del piso, casa o local.`,
          };

  const logistics = mentionsDenseLogistics(city.slug)
    ? {
        question: `¿Cómo organizáis la visita y la logística en ${city.name}?`,
        answer: `En ${city.name} fijamos visita, acceso, carga y horarios de finca${isBarcelona(city.slug) ? ' (incluida ZBE)' : ''} al planificar el trabajo, no a mitad de obra.`,
      }
    : {
        question: `¿Cómo organizáis la visita y la logística en ${city.name}?`,
        answer: isSabadell(city.slug)
          ? `En Sabadell planificamos visita y logística de obra con franjas y acceso acordados antes de empezar.`
          : isVilanova(city.slug)
            ? `En Vilanova cerramos visita, acceso al portal y franjas de ruido o escombro antes de demoler — con el bloque real medido.`
            : isSitges(city.slug)
              ? `En Sitges la logística cambia si es piso de casco o casa en urbanización: descarga, residuos y horarios se fijan en la visita.`
              : `En ${city.name} fijamos visita y acceso (portal, parking de obra, horarios de finca) al planificar el trabajo, no a mitad de obra.`,
      };

  const spectrum = isSabadell(city.slug)
    ? {
        question: '¿Cubís vivienda y también locales comerciales?',
        answer:
          'Sí. En vivienda: integrales y por estancia en piso o casa, más servicios técnicos y montaje. En comerciales: oficina, retail, hostelería, clínica, gimnasio u alojamiento — cada línea del catálogo abre la página local del servicio.',
      }
    : isBarcelona(city.slug)
      ? {
          question: '¿Qué entra en el espectro de trabajos?',
          answer:
            'Integrales y por estancia, técnicos, montaje y comerciales (oficina, retail, hostelería, clínica, gimnasio, alojamiento). Cada línea del catálogo abre la página local del servicio en Barcelona.',
        }
      : isVilanova(city.slug)
        ? {
            question: '¿Cómo afecta la obra a vecinos en un piso de Vilanova?',
            answer:
              'Acordamos franjas de ruido, salida de escombro y protección de zonas comunes antes de demoler. El calendario lo fija el bloque, no un plazo genérico.',
          }
        : isSitges(city.slug)
          ? {
              question:
                '¿Es lo mismo reformar un piso del casco que una casa en urbanización?',
              answer:
                'No: en casco pesan portal estrecho, vecinos y descarga; en urbanización o Les Botigues, acceso de parcela y residuos de solar. Por eso la visita va antes del presupuesto.',
            }
          : isMontcada(city.slug)
            ? {
                question:
                  '¿Es lo mismo reformar un piso del núcleo que uno de borde?',
                answer:
                  'No: en el núcleo pesan portal, bajante compartido y vecinos; en bordes con mejor acceso, la subida de material y la retirada cambian el calendario. La visita fija tipología antes del presupuesto.',
              }
            : isBarbera(city.slug)
              ? {
                  question:
                    '¿Cómo afecta la comunidad a una reforma en Barberà?',
                  answer:
                    'En trama plurifamiliar el reglamento de finca marca franjas de ruido, picado y salida de escombro. Lo acordamos antes de demoler, no a mitad de obra.',
                }
              : isTerrassa(city.slug)
                ? {
                    question:
                      '¿Es lo mismo reformar un piso de bloque que una casa en Terrassa?',
                    answer:
                      'No: en bloque pesan portal, vecinos y bajante; en casa o adosado, acceso de parcela y descarga. La visita fija tipología antes del presupuesto.',
                  }
                : isBadalona(city.slug)
                  ? {
                      question:
                        '¿Por dónde empiezo si no sé qué página del catálogo me encaja?',
                      answer:
                        'Si es redistribución completa, la integral; si es una estancia, cocina o baño; si es un despacho o planta de trabajo, oficinas. En la visita afinamos el alcance — el catálogo solo orienta.',
                    }
                  : isCerdanyola(city.slug)
                    ? {
                        question:
                          '¿Es lo mismo reformar un piso del núcleo que una casa en Cerdanyola?',
                        answer:
                          'No: en el núcleo pesan portal, vecinos y bajante; en casa o adosado, el acceso de parcela y la descarga cambian el calendario. La visita fija tipología antes del presupuesto.',
                      }
                    : isSantCugat(city.slug)
                      ? {
                          question:
                            '¿Es lo mismo reformar un piso del núcleo que una casa en urbanización?',
                          answer:
                            'No: en el núcleo pesan portal, vecinos y bajante; en urbanización, el acceso de parcela y la descarga cambian el calendario. La visita fija tipología antes del presupuesto.',
                        }
                      : {
                          question: '¿Qué entra en el espectro de trabajos?',
                          answer:
                            'Reformas integrales y por estancia, servicios técnicos, montaje de muebles y proyectos comerciales. El listado de servicios de esta zona enlaza cada línea.',
                        };

  const presupuesto = isVilanova(city.slug)
    ? {
        question: '¿Cómo se pide presupuesto?',
        answer:
          'Envíanos alcance y zona del piso. Concertamos visita, dejamos partidas por escrito y cerramos precio sobre ese documento.',
      }
    : isSitges(city.slug)
      ? {
          question: '¿Cómo se pide presupuesto?',
          answer:
            'Cuéntanos si es casco, urbanización u otro núcleo y el alcance. Concertamos visita, dejamos el plan por escrito y cerramos precio sobre eso.',
        }
      : {
          question: '¿Cómo se pide presupuesto?',
          answer:
            'Escríbenos con el alcance y la dirección aproximada. Si encaja, concertamos visita, dejamos el alcance por escrito y cerramos precio sobre ese documento.',
        };

  return [coverage, presupuesto, logistics, spectrum];
}

/**
 * SEO title — keep ~45–60 chars (SERP soft band / Crab ≤60).
 * Prefer the richest candidate that still fits; else closest to 55.
 */
export function hubMetaTitle(cityName: string): string {
  const candidates = [
    `Reformas en ${cityName} | Presupuesto cerrado | Reformix`,
    `Reformas en ${cityName} | Presupuesto | Reformix`,
    `Reformas en ${cityName} | Reformix`,
    `Reformas ${cityName} | Presupuesto | Reformix`,
    `Reformas ${cityName} | Reformix`,
  ];
  const min = 45;
  const max = 60;
  const inBand = candidates.filter((t) => {
    const len = t.length;
    return len >= min && len <= max;
  });
  if (inBand.length > 0) return inBand[0];

  let best = candidates[0];
  let bestDist = Math.abs(best.length - 55);
  for (const t of candidates.slice(1)) {
    const dist = Math.abs(t.length - 55);
    if (dist < bestDist) {
      best = t;
      bestDist = dist;
    }
  }
  return best;
}

export function hubMetaDescription(city: HubCopyCity): string {
  if (isBarcelona(city.slug)) {
    return `Empresa de reformas en Barcelona: integrales, por estancia y técnicos. Presupuesto cerrado tras visita; cobertura por distritos oficiales y finca.`;
  }
  if (isSabadell(city.slug)) {
    return `Empresa de reformas en Sabadell: piso o casa del Vallès, técnicos y comerciales. Presupuesto cerrado; trámite municipal y logística desde nuestra base.`;
  }
  if (isVilanova(city.slug)) {
    return `Empresa de reformas en Vilanova i la Geltrú: pisos del Garraf, integrales y por estancia. Presupuesto cerrado; trámite municipal para obras menores.`;
  }
  if (isSitges(city.slug)) {
    return `Empresa de reformas en Sitges: casco, urbanizaciones y núcleos del Garraf. Presupuesto cerrado; comunicación previa de pequeña entidad sin redistribuir.`;
  }
  if (isMontcada(city.slug)) {
    return `Empresa de reformas en Montcada i Reixac: baños, cocinas, integrales y locales. Presupuesto cerrado; trámite municipal y logística de obra.`;
  }
  if (isBarbera(city.slug)) {
    return `Empresa de reformas en Barberà del Vallès: baños y locales en trama plurifamiliar. Presupuesto cerrado; comunicación previa y residuos planificados.`;
  }
  if (isTerrassa(city.slug)) {
    return `Empresa de reformas en Terrassa: integrales, cocinas, baños y pladur. Presupuesto cerrado tras visita; comunicación previa y logística local.`;
  }
  if (isBadalona(city.slug)) {
    return `Empresa de reformas en Badalona: integrales, cocinas, baños y oficinas. Presupuesto cerrado tras visita; trámite municipal y logística de trama o ladera.`;
  }
  if (isCerdanyola(city.slug)) {
    return `Empresa de reformas en Cerdanyola: baños, cocinas, integrales y oficinas. Presupuesto cerrado tras visita; comunicación simplificada y logística de núcleo o casa.`;
  }
  if (isSantCugat(city.slug)) {
    return `Empresa de reformas en Sant Cugat: integrales y baños. Presupuesto cerrado tras visita; asesoría de trámites y logística de núcleo o urbanización.`;
  }
  return `Empresa de reformas en ${city.name}: integrales, por estancia y servicios técnicos. Presupuesto cerrado y visita en este municipio.`;
}

export function hubMetaKeywords(city: HubCopyCity): string[] {
  const base = [
    `reformas ${city.name}`,
    `empresa reformas ${city.name}`,
  ];
  if (isBarcelona(city.slug)) {
    return [...base, `reformas distritos ${city.name}`];
  }
  return [...base, `reformas ${city.comarca}`];
}
