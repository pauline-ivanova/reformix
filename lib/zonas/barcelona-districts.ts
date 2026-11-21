/**
 * Official Barcelona districtes + selected barrios (Ajuntament names).
 * Shared structure only — notes are surface-specific (hub ≠ geo-service).
 */

export type BarcelonaDistrictHub = {
  name: string;
  barrios: string[];
};

export const BARCELONA_DISTRICT_HUBS: BarcelonaDistrictHub[] = [
  {
    name: 'Ciutat Vella',
    barrios: [
      'el Gòtic',
      'el Raval',
      'la Barceloneta',
      'Sant Pere, Santa Caterina i la Ribera',
    ],
  },
  {
    name: "l'Eixample",
    barrios: [
      "la Dreta de l'Eixample",
      "l'Antiga Esquerra de l'Eixample",
      "la Nova Esquerra de l'Eixample",
      'la Sagrada Família',
      'Sant Antoni',
      'el Fort Pienc',
    ],
  },
  {
    name: 'Sants-Montjuïc',
    barrios: [
      'Sants',
      'el Poble-sec',
      'Hostafrancs',
      'la Bordeta',
      'Sants-Badal',
      'la Font de la Guatlla',
    ],
  },
  {
    name: 'Les Corts',
    barrios: ['les Corts', 'Pedralbes', 'la Maternitat i Sant Ramon'],
  },
  {
    name: 'Sarrià-Sant Gervasi',
    barrios: [
      'Sarrià',
      'Sant Gervasi-Galvany',
      'Sant Gervasi-la Bonanova',
      'les Tres Torres',
      'el Putxet i el Farró',
    ],
  },
  {
    name: 'Gràcia',
    barrios: [
      'la Vila de Gràcia',
      "el Camp d'en Grassot i Gràcia Nova",
      'la Salut',
      'Vallcarca i els Penitents',
      'el Coll',
    ],
  },
  {
    name: 'Horta-Guinardó',
    barrios: [
      'el Guinardó',
      'el Baix Guinardó',
      'Horta',
      'el Carmel',
      "la Font d'en Fargues",
      'la Teixonera',
    ],
  },
  {
    name: 'Nou Barris',
    barrios: [
      'Porta',
      'Vilapicina i la Torre Llobeta',
      'la Prosperitat',
      'el Turó de la Peira',
      'la Guineueta',
      'Verdum',
    ],
  },
  {
    name: 'Sant Andreu',
    barrios: [
      'Sant Andreu de Palomar',
      'la Sagrera',
      'Navas',
      'el Congrés i els Indians',
      'el Bon Pastor',
    ],
  },
  {
    name: 'Sant Martí',
    barrios: [
      'el Poblenou',
      'Diagonal Mar i el Front Marítim del Poblenou',
      'la Vila Olímpica del Poblenou',
      'el Clot',
      "el Camp de l'Arpa del Clot",
      'Provençals del Poblenou',
    ],
  },
];

/**
 * City-hub notes: contractor coverage angle (visita / plan / finca).
 * Must NOT paraphrase the integral geo notes — different buyer job.
 */
const HUB_NOTES: Record<string, string> = {
  'Ciutat Vella':
    'Visita y presupuesto tienen que mirar el régimen del inmueble desde el primer contacto: casco y Born suelen limitar horarios de carga y qué se puede tocar en finca protegida.',
  "l'Eixample":
    'Encargos muy frecuentes en manzana Cerdà. Al pedir obra aquí conviene indicar si hay ascensor útil y cómo se entra material — eso pesa más que el barrio en el calendario.',
  'Sants-Montjuïc':
    'Pisos compactos y comunidades densas: acotamos franjas de trabajo ruidoso y circulación por portal para no alargar la molestia a vecinos.',
  'Les Corts':
    'Aquí el encargo suele llegar con más metros o parking de obra. En la visita fijamos logística y partidas según el inmueble concreto.',
  'Sarrià-Sant Gervasi':
    'Pendientes y accesos irregulares. Antes de fijar fecha pedimos fotos de escalera/portal: condicionan furgoneta, subida de material y duración de la jornada.',
  Gràcia:
    'Calles estrechas: entrega y retirada de materiales se cierran en la visita, con franja y acceso acordados antes de que lleguen los oficios.',
  'Horta-Guinardó':
    'Desniveles y tipología mixta. El calendario se fija tras ver cómo se llega al piso: acceso real manda sobre cualquier estimación previa.',
  'Nou Barris':
    'Mucho stock de bloques de décadas centrales. En presupuesto separamos lo urgente (instalaciones) de lo estético para que priorices con claridad.',
  'Sant Andreu':
    'Pedidos habituales de cocina abierta al estar o pasillos recuperados. Al presupuestar encadenamos oficios al ritmo que admite la comunidad.',
  'Sant Martí':
    'Clot y Poblenou no se planifican igual que Diagonal Mar. Al contactar, el tipo de edificio (antiguo vs promoción) orienta visita y partidas desde el inicio.',
};

export type HubDistrictsBlock = {
  title: string;
  intro: string;
  items: Array<{ name: string; barrios: string[]; note: string }>;
};

export function getBarcelonaHubDistricts(): HubDistrictsBlock {
  return {
    title: 'Distritos de Barcelona donde trabajamos',
    intro:
      'Los 10 distritos oficiales. En cada uno cambia tipología de finca, acceso y ritmo de obra: lo miramos al preparar visita y presupuesto.',
    items: BARCELONA_DISTRICT_HUBS.map((hub) => {
      const note = HUB_NOTES[hub.name];
      if (!note) {
        throw new Error(`Missing hub district note for ${hub.name}`);
      }
      return { name: hub.name, barrios: hub.barrios, note };
    }),
  };
}

export type BarcelonaDistrictNotesOptions = {
  /** Default true. Scenario cards often omit barrio lists (noise vs tip). */
  includeBarrios?: boolean;
};

/**
 * Merge shared hubs with surface-specific notes (each geo-service writes its own).
 * If `notesByName` has fewer keys than the 10 districtes, emit only those hubs
 * (scenario mode: 3–5 grounded tips + coverage called out in intro).
 */
export function withBarcelonaDistrictNotes(
  notesByName: Record<string, string>,
  options?: BarcelonaDistrictNotesOptions,
): Array<{ name: string; barrios?: string[]; note: string }> {
  const includeBarrios = options?.includeBarrios !== false;
  const named = Object.keys(notesByName);
  const hubs =
    named.length > 0 && named.length < BARCELONA_DISTRICT_HUBS.length
      ? BARCELONA_DISTRICT_HUBS.filter((hub) => notesByName[hub.name] != null)
      : BARCELONA_DISTRICT_HUBS;

  return hubs.map((hub) => {
    const note = notesByName[hub.name];
    if (!note) {
      throw new Error(`Missing district note for ${hub.name}`);
    }
    return includeBarrios
      ? { name: hub.name, barrios: hub.barrios, note }
      : { name: hub.name, note };
  });
}

/** Rough lexical overlap for QA (hub notes must not mirror a geo surface). */
export function districtNoteOverlapRatio(a: string, b: string): number {
  const tokenize = (s: string) =>
    new Set(
      s
        .toLowerCase()
        .split(/[^a-záéíóúñü0-9@]+/i)
        .filter((w) => w.length > 3),
    );
  const aw = tokenize(a);
  const bw = tokenize(b);
  if (aw.size === 0 || bw.size === 0) return 0;
  let inter = 0;
  for (const w of aw) if (bw.has(w)) inter += 1;
  return inter / Math.min(aw.size, bw.size);
}
