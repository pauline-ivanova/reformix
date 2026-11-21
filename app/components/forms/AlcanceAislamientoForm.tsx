'use client';

import {
  AlcanceDraftBanner,
  AlcanceFieldLabel,
  AlcanceNavButtons,
  AlcanceReviewBlocks,
  AlcanceSelectField,
  AlcanceStepProgress,
  AlcanceSuccessPanel,
  alcanceInputClass,
  type AlcanceSelectOption,
} from '@/app/components/forms/alcance-form-ui';
import { AlcanceContactStep } from '@/app/components/forms/alcance-contact-step';
import { AlcanceDocsStep } from '@/app/components/forms/alcance-docs-step';
import {
  AlcanceObraCoreFields,
  VIVIENDA_HABITADA_OPTIONS,
  validateAlcanceObraStepFields,
} from '@/app/components/forms/alcance-obra-core-fields';
import {
  useAlcanceFormShell,
  validateAlcanceContactStep,
} from '@/app/components/forms/use-alcance-form-shell';
import {
  EMPTY_AISLAMIENTO_PAYLOAD,
  AISLAMIENTO_SERVICE_LABEL,
  AISLAMIENTO_SLUG,
  buildAislamientoReviewSections,
  habitadaFromViviendaAislamiento,
  needsAislamientoTamanoValor,
  mergeAislamientoDraftAnswers,
  toAislamientoDraftAnswers,
  type AlcanceAislamientoPayload,
  type AislamientoZona,
} from '@/lib/alcance-aislamiento';
import { filterMunicipioSuggestions } from '@/lib/alcance-shared';

const STEPS = ['Objetivo', 'Medidas', 'Documentos', 'Contacto'] as const;

const OBJETIVO: AlcanceSelectOption[] = [
  { value: 'termico', label: 'Térmico' },
  { value: 'acustico', label: 'Acústico' },
  { value: 'ambos', label: 'Térmico y acústico' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const METODO: AlcanceSelectOption[] = [
  { value: 'trasdosado-interior', label: 'Trasdosado interior' },
  { value: 'sate-exterior', label: 'SATE exterior' },
  { value: 'asesorar', label: 'Asesorarme' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const CONDENSACION: AlcanceSelectOption[] = [
  { value: 'no', label: 'No' },
  { value: 'manchas-actuales', label: 'Manchas actuales' },
  { value: 'dudas', label: 'Dudas' },
  { value: 'ya-tratado', label: 'Ya tratado' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ZONAS: { value: AislamientoZona; label: string }[] = [
  { value: 'fachada', label: 'Fachada' },
  { value: 'medianera', label: 'Medianera' },
  { value: 'techo', label: 'Techo' },
  { value: 'suelo', label: 'Suelo' },
  { value: 'estancias', label: 'Estancias' },
];
const PERDIDA: AlcanceSelectOption[] = [
  { value: 'si', label: 'Sí' },
  { value: 'poco', label: 'Poco' },
  { value: 'no', label: 'No' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const TAMANO_MODO: AlcanceSelectOption[] = [
  { value: 'm2-aprox', label: 'm² aproximados' },
  { value: 'num-estancias', label: 'Nº de estancias' },
  { value: 'adjunto', label: 'Adjunto plano / croquis' },
  { value: 'medir-visita', label: 'Medir en visita' },
];
const TIPO_INMUEBLE: AlcanceSelectOption[] = [
  { value: 'piso', label: 'Piso' },
  { value: 'casa', label: 'Casa' },
  { value: 'local', label: 'Local' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcanceAislamientoForm() {
  const shell = useAlcanceFormShell<AlcanceAislamientoPayload>({
    slug: AISLAMIENTO_SLUG,
    serviceDim: 'alcance-aislamiento-termico-acustico',
    empty: EMPTY_AISLAMIENTO_PAYLOAD,
    mergeDraft: mergeAislamientoDraftAnswers,
    toDraft: toAislamientoDraftAnswers,
    validateContactStep: validateAlcanceContactStep,
  });

  const toggleZona = (value: AislamientoZona) => {
    shell.markStarted();
    const { zonas } = shell.data;
    shell.patch({
      zonas: zonas.includes(value)
        ? zonas.filter((z) => z !== value)
        : zonas.length >= 5
          ? zonas
          : [...zonas, value],
    });
  };

  const validateStep = (index: number): string | null => {
    const { data } = shell;
    if (index === 0) {
      if (
        !data.objetivo ||
        !data.metodo ||
        !data.condensacion ||
        !data.perdidaEspacio
      ) {
        return 'Completa el objetivo y el método.';
      }
      const obraErr = validateAlcanceObraStepFields(data);
      if (obraErr) return obraErr;
    }
    if (index === 1) {
      if (!data.tamanoModo || !data.viviendaHabitada || !data.tipoInmueble) {
        return 'Completa medidas y el inmueble.';
      }
      if (
        needsAislamientoTamanoValor(data.tamanoModo) &&
        !data.tamanoValor?.trim()
      ) {
        return 'Indica el valor aproximado.';
      }
    }
    if (index === shell.contactStep) return shell.validateContactFields();
    return null;
  };

  if (shell.submitStatus.type === 'success') {
    return <AlcanceSuccessPanel message={shell.submitStatus.message} />;
  }

  const municipioMatches = filterMunicipioSuggestions(shell.data.municipio);
  const municipioListId =
    municipioMatches.length > 0 ? 'alcance-aislamiento-municipio' : undefined;

  return (
    <form
      onSubmit={(e) => shell.handleSubmit(e, validateStep)}
      className="space-y-6"
    >
      {shell.draftRestored && (
        <AlcanceDraftBanner onDismiss={() => shell.setDraftRestored(false)} />
      )}
      <AlcanceStepProgress step={shell.step} steps={STEPS} />

      {shell.step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField
            label="¿Qué buscáis mejorar?"
            required
            value={shell.data.objetivo}
            options={OBJETIVO}
            onChange={(v) =>
              shell.patch({
                objetivo: v as AlcanceAislamientoPayload['objetivo'],
              })
            }
          />
          <AlcanceSelectField
            label="Método preferido"
            required
            value={shell.data.metodo}
            options={METODO}
            onChange={(v) =>
              shell.patch({ metodo: v as AlcanceAislamientoPayload['metodo'] })
            }
          />
          <AlcanceSelectField
            label="Condensación / moho"
            required
            value={shell.data.condensacion}
            options={CONDENSACION}
            onChange={(v) =>
              shell.patch({
                condensacion: v as AlcanceAislamientoPayload['condensacion'],
              })
            }
          />
          <div>
            <AlcanceFieldLabel>Zonas a tratar</AlcanceFieldLabel>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ZONAS.map((opt) => (
                <label
                  key={opt.value}
                  className="flex items-center gap-2 border border-gray-200 rounded-md px-3 py-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={shell.data.zonas.includes(opt.value)}
                    onChange={() => toggleZona(opt.value)}
                  />
                  <span className="text-sm">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
          <AlcanceSelectField
            label="¿Aceptáis perder cm al interior?"
            required
            value={shell.data.perdidaEspacio}
            options={PERDIDA}
            onChange={(v) =>
              shell.patch({
                perdidaEspacio: v as AlcanceAislamientoPayload['perdidaEspacio'],
              })
            }
          />
          <AlcanceObraCoreFields
            direccion={shell.data.direccion}
            codigoPostal={shell.data.codigoPostal}
            municipio={shell.data.municipio}
            urgencia={shell.data.urgencia}
            horario={shell.data.horario}
            habitada={shell.data.habitada}
            municipioListId={municipioListId}
            municipioMatches={municipioMatches}
            onPatch={(p) => shell.patch(p as Partial<AlcanceAislamientoPayload>)}
          />
        </div>
      )}

      {shell.step === 1 && (
        <div className="space-y-5">
          <AlcanceSelectField
            label="¿Cómo estimáis la superficie?"
            required
            value={shell.data.tamanoModo}
            options={TAMANO_MODO}
            onChange={(v) =>
              shell.patch({
                tamanoModo: v as AlcanceAislamientoPayload['tamanoModo'],
              })
            }
          />
          {needsAislamientoTamanoValor(shell.data.tamanoModo) && (
            <div>
              <AlcanceFieldLabel required>
                {shell.data.tamanoModo === 'm2-aprox'
                  ? 'm² aproximados'
                  : 'Nº de estancias'}
              </AlcanceFieldLabel>
              <input
                className={alcanceInputClass}
                value={shell.data.tamanoValor || ''}
                onChange={(e) => shell.patch({ tamanoValor: e.target.value })}
              />
            </div>
          )}
          <AlcanceSelectField
            label="¿Se vive en casa?"
            required
            value={shell.data.viviendaHabitada}
            options={VIVIENDA_HABITADA_OPTIONS}
            onChange={(v) =>
              shell.patch({
                viviendaHabitada:
                  v as AlcanceAislamientoPayload['viviendaHabitada'],
                habitada:
                  shell.data.habitada ||
                  habitadaFromViviendaAislamiento(
                    v as AlcanceAislamientoPayload['viviendaHabitada'],
                  ),
              })
            }
          />
          <AlcanceSelectField
            label="Inmueble"
            required
            value={shell.data.tipoInmueble}
            options={TIPO_INMUEBLE}
            onChange={(v) =>
              shell.patch({
                tipoInmueble: v as AlcanceAislamientoPayload['tipoInmueble'],
              })
            }
          />
          <div>
            <AlcanceFieldLabel>
              ¿Algo crítico (comunidad fachada, plazos)?
            </AlcanceFieldLabel>
            <textarea
              className={alcanceInputClass}
              rows={3}
              maxLength={400}
              value={shell.data.notas || ''}
              onChange={(e) =>
                shell.patch({ notas: e.target.value.slice(0, 400) })
              }
            />
          </div>
        </div>
      )}

      {shell.step === 2 && (
        <AlcanceDocsStep
          hint="Fotos de fachada o medianera, moho si hay; plano si consideráis SATE."
          files={shell.files}
          fileError={shell.fileError}
          fileInputRef={shell.fileInputRef}
          onFilesSelected={shell.onFilesSelected}
          onRemove={(i) =>
            shell.setFiles((prev) => prev.filter((_, idx) => idx !== i))
          }
        />
      )}

      {shell.step === 3 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks
            serviceLabel={AISLAMIENTO_SERVICE_LABEL}
            sections={buildAislamientoReviewSections(
              {
                ...shell.data,
                habitada:
                  shell.data.habitada ||
                  habitadaFromViviendaAislamiento(shell.data.viviendaHabitada),
              },
              shell.files.map((f) => f.name),
            )}
            onEditStep={(s) => shell.setStep(s)}
          />
          <AlcanceContactStep
            nombre={shell.data.nombre}
            apellidos={shell.data.apellidos}
            phone={shell.data.phone}
            email={shell.data.email}
            privacyConsent={shell.privacyConsent}
            privacyId="alcance-aislamiento-privacy"
            privacyText="y consiento el tratamiento de estos datos para preparar un presupuesto de aislamiento térmico y acústico."
            turnstileSiteKey={shell.turnstileSiteKey}
            turnstileRef={shell.turnstileRef}
            turnstileError={shell.turnstileError}
            onPatch={(p) => shell.patch(p)}
            onPrivacyChange={shell.setPrivacyConsent}
            onMarkStarted={shell.markStarted}
          />
        </div>
      )}

      {shell.stepError && (
        <p className="text-sm text-red-600">{shell.stepError}</p>
      )}
      {shell.submitStatus.type === 'error' && (
        <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">
          {shell.submitStatus.message}
        </div>
      )}

      <AlcanceNavButtons
        step={shell.step}
        lastStep={STEPS.length - 1}
        isSubmitting={shell.isSubmitting}
        onBack={shell.goBack}
        onNext={() => shell.goNext(validateStep)}
      />
    </form>
  );
}