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
  return `Reformas en ${city.name} con visita, alcance por escrito y presupuesto cerrado. Elige el tipo de obra en el catálogo o cuéntanos tu caso.`;
}

export function hubAboutText(city: HubCopyCity): string {
  if (isBarcelona(city.slug)) {
    return `Reformas de vivienda y local en Barcelona (Barcelonès), en los 10 distritos oficiales. Lo que mueve plazos y precio aquí es el distrito, la finca (portal, ascensor, vecinos, tipología) y el régimen de obras (eObres / comunicació) — distinto del resto del área metropolitana. Debajo, el catálogo de trabajos en la ciudad.`;
  }
  if (isSabadell(city.slug)) {
    return `Base en Sabadell (${city.comarca}): coordinamos desde aquí reforma de vivienda y local. En piso de trama pesan portal, vecinos y Punts Blaus; en casa del Vallès, acceso de parcela y envolvente. El trámite habitual es la comunicació prèvia municipal — no una logística “desde fuera”. Debajo, el catálogo de trabajos en el municipio.`;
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
  return 'Integrales, por estancia, técnicos y comerciales. Entra en el servicio que te interesa para ver el alcance general y pedir presupuesto en este municipio.';
}

export function hubLocalCuesSubtitle(): string {
  return 'Qué trámite, tipología y acceso suelen marcar plazos y logística antes del presupuesto.';
}

export function hubCtaDescription(city: HubCopyCity): string {
  if (isBarcelona(city.slug)) {
    return 'Indica distrito o barrio y el tipo de obra: te respondemos con el siguiente paso.';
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
      : {
          question: '¿Qué entra en el espectro de trabajos?',
          answer:
            'Reformas integrales y por estancia, servicios técnicos, montaje de muebles y proyectos comerciales. El listado de servicios de esta zona enlaza cada línea.',
        };

  return [
    coverage,
    {
      question: '¿Cómo se pide presupuesto?',
      answer:
        'Escríbenos con el alcance y la dirección aproximada. Si encaja, concertamos visita, dejamos el alcance por escrito y cerramos precio sobre ese documento.',
    },
    logistics,
    spectrum,
  ];
}

/**
 * SEO title — keep ~45–65 chars (playbook / metaTitleLengthIssues band).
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
  const max = 65;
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
    return `Empresa de reformas en Sabadell: piso o casa del Vallès, técnicos y comerciales. Presupuesto cerrado; comunicació prèvia y logística desde nuestra base.`;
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
