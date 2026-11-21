'use client';

import { isValidCodigoPostalES } from '@/lib/alcance-shared';
import {
  AlcanceFieldLabel,
  AlcanceSelectField,
  alcanceInputClass,
  type AlcanceSelectOption,
} from '@/app/components/forms/alcance-form-ui';

export const ALCANCE_URGENCIA_OPTIONS: AlcanceSelectOption[] = [
  { value: 'sin-prisa', label: 'Sin prisa' },
  { value: '2-4-semanas', label: '2–4 semanas' },
  { value: 'urgente', label: 'Urgente' },
];

export const ALCANCE_HORARIO_OPTIONS: AlcanceSelectOption[] = [
  { value: 'laboral', label: 'Sí (L–V diurno)' },
  { value: 'tardes-fds', label: 'Solo tardes / fines de semana' },
  { value: 'a-convenir', label: 'A convenir' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export const ALCANCE_HABITADA_OPTIONS: AlcanceSelectOption[] = [
  { value: 'si', label: 'Sí' },
  { value: 'no', label: 'No' },
  { value: 'a-ratos', label: 'A ratos' },
];

export const VIVIENDA_HABITADA_OPTIONS: AlcanceSelectOption[] = [
  { value: 'si', label: 'Sí' },
  { value: 'no', label: 'No' },
  { value: 'parcial', label: 'Parcial' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export const SI_NO_SE_OPTIONS: AlcanceSelectOption[] = [
  { value: 'si', label: 'Sí' },
  { value: 'no', label: 'No' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

type ObraPatch = {
  direccion?: string;
  codigoPostal?: string;
  municipio?: string;
  urgencia?: string;
  horario?: string;
  habitada?: string;
};

export function AlcanceObraCoreFields({
  direccion,
  codigoPostal,
  municipio,
  urgencia,
  horario,
  habitada,
  municipioListId,
  municipioMatches,
  onPatch,
}: {
  direccion: string;
  codigoPostal: string;
  municipio: string;
  urgencia: string;
  horario: string;
  habitada: string;
  municipioListId?: string;
  municipioMatches: string[];
  onPatch: (partial: ObraPatch) => void;
}) {
  return (
    <>
      <div className="border-t border-stone-200 pt-5 mt-2 space-y-5">
        <p className="text-sm font-medium text-brand-text-heading">Obra</p>
        <div>
          <AlcanceFieldLabel required>Dirección de la obra</AlcanceFieldLabel>
          <input
            className={alcanceInputClass}
            value={direccion}
            onChange={(e) => onPatch({ direccion: e.target.value })}
            placeholder="Calle y número"
            autoComplete="street-address"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <AlcanceFieldLabel required>Código postal</AlcanceFieldLabel>
            <input
              className={alcanceInputClass}
              value={codigoPostal}
              onChange={(e) =>
                onPatch({
                  codigoPostal: e.target.value.replace(/[^\d]/g, '').slice(0, 5),
                })
              }
              placeholder="08001"
              inputMode="numeric"
              autoComplete="postal-code"
            />
          </div>
          <div>
            <AlcanceFieldLabel required>Municipio / población</AlcanceFieldLabel>
            <input
              className={alcanceInputClass}
              value={municipio}
              onChange={(e) => onPatch({ municipio: e.target.value })}
              list={municipioListId}
              autoComplete="off"
            />
            {municipioListId && (
              <datalist id={municipioListId}>
                {municipioMatches.map((city) => (
                  <option key={city} value={city} />
                ))}
              </datalist>
            )}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <AlcanceSelectField
            label="Urgencia"
            required
            value={urgencia}
            options={ALCANCE_URGENCIA_OPTIONS}
            onChange={(v) => onPatch({ urgencia: v })}
          />
          <AlcanceSelectField
            label="Horario laboral posible"
            required
            value={horario}
            options={ALCANCE_HORARIO_OPTIONS}
            onChange={(v) => onPatch({ horario: v })}
          />
        </div>
        <AlcanceSelectField
          label="¿Se vive en la vivienda?"
          required
          value={habitada}
          options={ALCANCE_HABITADA_OPTIONS}
          onChange={(v) => onPatch({ habitada: v })}
        />
      </div>
    </>
  );
}

export function validateAlcanceObraStepFields(data: {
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