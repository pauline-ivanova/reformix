'use client';

import type { ReactNode } from 'react';
import {
  AlcanceFieldLabel,
  AlcanceSelectField,
  alcanceInputClass,
  type AlcanceSelectOption,
} from '@/app/components/forms/alcance-form-ui';
import { ALCANCE_HABITADA_OPTIONS, ALCANCE_URGENCIA_OPTIONS } from '@/app/components/forms/alcance-obra-core-fields';
import { isValidCodigoPostalES } from '@/lib/alcance-shared';
import { filterMunicipioSuggestions } from '@/lib/alcance-shared';

export function validateB2bObraFields(data: {
  direccion: string;
  codigoPostal: string;
  municipio: string;
  urgencia: string;
  horario: string;
  habitada: string;
}): string | null {
  if (!data.direccion.trim() || data.direccion.trim().length < 5) {
    return 'Indica la dirección de la obra (calle y número).';
  }
  if (!isValidCodigoPostalES(data.codigoPostal)) {
    return 'Introduce un código postal válido (5 dígitos).';
  }
  if (!data.municipio.trim()) return 'El municipio / población es obligatorio.';
  if (!data.urgencia || !data.horario || !data.habitada) {
    return 'Completa urgencia, horario y ocupación.';
  }
  return null;
}

export function AlcanceB2bEscalaFields({
  direccion,
  codigoPostal,
  municipio,
  urgencia,
  habitada,
  municipioListId,
  children,
  onPatch,
}: {
  direccion: string;
  codigoPostal: string;
  municipio: string;
  urgencia: string;
  habitada: string;
  municipioListId?: string;
  children: ReactNode;
  onPatch: (p: Record<string, string>) => void;
}) {
  const municipioMatches = filterMunicipioSuggestions(municipio);
  const listId = municipioListId ?? (municipioMatches.length > 0 ? 'alcance-b2b-municipio' : undefined);

  return (
  <div className="space-y-5">
      {children}
      <div className="border-t border-stone-200 pt-5 space-y-5">
        <p className="text-sm font-medium text-brand-text-heading">Obra</p>
        <div>
          <AlcanceFieldLabel required>Dirección de la obra</AlcanceFieldLabel>
          <input className={alcanceInputClass} value={direccion} onChange={(e) => onPatch({ direccion: e.target.value })} placeholder="Calle y número" autoComplete="street-address" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <AlcanceFieldLabel required>Código postal</AlcanceFieldLabel>
            <input className={alcanceInputClass} value={codigoPostal} onChange={(e) => onPatch({ codigoPostal: e.target.value.replace(/[^\d]/g, '').slice(0, 5) })} placeholder="08001" inputMode="numeric" autoComplete="postal-code" />
          </div>
          <div>
            <AlcanceFieldLabel required>Municipio / población</AlcanceFieldLabel>
            <input className={alcanceInputClass} value={municipio} onChange={(e) => onPatch({ municipio: e.target.value })} list={listId} autoComplete="off" />
            {listId && (
              <datalist id={listId}>
                {municipioMatches.map((city) => (
                  <option key={city} value={city} />
                ))}
              </datalist>
            )}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <AlcanceSelectField label="Urgencia" required value={urgencia} options={ALCANCE_URGENCIA_OPTIONS} onChange={(v) => onPatch({ urgencia: v })} />
          <AlcanceSelectField label="¿Se usa el local durante la obra?" required value={habitada} options={ALCANCE_HABITADA_OPTIONS} onChange={(v) => onPatch({ habitada: v })} />
        </div>
      </div>
    </div>
  );
}

export const B2B_MATERIALES: AlcanceSelectOption[] = [
  { value: 'reformix', label: 'Reformix' },
  { value: 'cliente', label: 'Cliente' },
  { value: 'mixto', label: 'Mixto' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
export const B2B_PLANO: AlcanceSelectOption[] = [
  { value: 'si-adjunto', label: 'Sí (adjunto)' },
  { value: 'visita', label: 'Medir en visita' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
export const B2B_ACCESO: AlcanceSelectOption[] = [
  { value: 'facil', label: 'Fácil' },
  { value: 'dificil', label: 'Difícil' },
  { value: 'horario-restringido', label: 'Horario restringido' },
  { value: 'no-lo-se', label: 'No lo sé' },
];