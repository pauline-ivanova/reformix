/**
 * Alcance title/description/OG copy — free of Next path aliases for unit tests.
 * Lengths: title ≤55, description ≤150 (project SEO canon).
 * Public name: hub/footer «Cuestionarios de obra»; leaf «Cuestionario · …» /
 * «Cuestionario de obra · …». «alcance» stays in body/internal copy.
 */

/** Same OG image for hub and every questionnaire. */
export const ALCANCE_OG_IMAGE =
  '/images/og-alcance-montaje-muebles-cocinas.webp';

function truncateAtWord(text: string, maxLength: number): string {
  if (!text || text.length <= maxLength) return text;
  const suffix = '...';
  const truncated = text.substring(0, maxLength - suffix.length);
  const lastSpace = truncated.lastIndexOf(' ');
  if (lastSpace > 0) return truncated.substring(0, lastSpace) + suffix;
  return truncated + suffix;
}

/** Fit label into title budget without ellipsis (SEO canon disallows "..."). */
function fitLabel(label: string, maxLength: number): string {
  if (label.length <= maxLength) return label;
  const truncated = label.substring(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  if (lastSpace > Math.floor(maxLength * 0.5)) {
    return truncated.substring(0, lastSpace).trim();
  }
  return truncated.trim();
}

export function buildAlcanceLeafTitle(label: string): string {
  const prefix = 'Cuestionario · ';
  const suffix = ' | Reformix';
  const maxLabel = 55 - prefix.length - suffix.length;
  const fitted = fitLabel(label, maxLabel);
  const compact = `${prefix}${fitted}${suffix}`;

  if (compact.length >= 45) return compact;

  const extended = `Cuestionario de obra · ${fitted}${suffix}`;
  return extended.length <= 55 ? extended : compact;
}

export function buildAlcanceLeafDescription(label: string): string {
  return truncateAtWord(
    `Cuestionario de obra para definir el alcance de ${label.toLowerCase()} y preparar un presupuesto cerrado en Barcelona.`,
    150,
  );
}

export function buildAlcanceHubTitle(): string {
  return 'Cuestionarios de obra | Reformix Barcelona';
}

export function buildAlcanceHubDescription(): string {
  return truncateAtWord(
    'Elige entre los cuestionarios de obra de tu servicio para concretar el alcance y preparar un presupuesto cerrado con Reformix en Barcelona.',
    150,
  );
}
