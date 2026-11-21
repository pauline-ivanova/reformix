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
  SI_NO_SE_OPTIONS,
  validateAlcanceObraStepFields,
} from '@/app/components/forms/alcance-obra-core-fields';
import {
  useAlcanceFormShell,
  validateAlcanceContactStep,
} from '@/app/components/forms/use-alcance-form-shell';
import {
  EMPTY_VENTANAS_PAYLOAD,
  VENTANAS_SERVICE_LABEL,
  VENTANAS_SLUG,
  buildVentanasReviewSections,
  mergeVentanasDraftAnswers,
  toVentanasDraftAnswers,
  type AlcanceVentanasPayload,
  type VentanasExtra,
  type VentanasTipoHueco,
} from '@/lib/alcance-ventanas';
import { filterMunicipioSuggestions } from '@/lib/alcance-shared';

const STEPS = ['Huecos', 'Obra', 'Documentos', 'Contacto'] as const;

const NUM_HUECOS: AlcanceSelectOption[] = [
  { value: '1-2', label: '1–2' },
  { value: '3-5', label: '3–5' },
  { value: '6-10', label: '6–10' },
  { value: 'mas-10', label: 'Más de 10' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const TIPOS: { value: VentanasTipoHueco; label: string }[] = [
  { value: 'ventana', label: 'Ventana' },
  { value: 'balconera', label: 'Balconera' },
  { value: 'puerta', label: 'Puerta' },
  { value: 'fijo', label: 'Fijo' },
];

const MATERIAL: AlcanceSelectOption[] = [
  { value: 'pvc', label: 'PVC' },
  { value: 'aluminio-rpt', label: 'Aluminio RPT' },
  { value: 'asesorar', label: 'Asesorarme' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const HUECO_OBRA: AlcanceSelectOption[] = [
  { value: 'misma-medida', label: 'Misma medida' },
  { value: 'agrandar', label: 'Agrandar hueco' },
  { value: 'reducir', label: 'Reducir hueco' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const EXTRAS: { value: VentanasExtra; label: string }[] = [
  { value: 'persiana', label: 'Persiana' },
  { value: 'mosquitera', label: 'Mosquitera' },
  { value: 'vidrio-acustico', label: 'Vidrio acústico' },
  { value: 'ninguno', label: 'Ninguno' },
];

const RETIRADA: AlcanceSelectOption[] = [
  { value: 'retirar-y-desescombro', label: 'Retirar + desescombro' },
  { value: 'retirar-sin-desescombro', label: 'Retirar sin desescombro' },
  { value: 'cliente-gestiona', label: 'Cliente gestiona' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const MEDIDAS_MODO: AlcanceSelectOption[] = [
  { value: 'aprox', label: 'Medidas aproximadas' },
  { value: 'adjunto', label: 'Adjunto plano / croquis' },
  { value: 'medir-visita', label: 'Medir en visita' },
];

const PLANTA: AlcanceSelectOption[] = [
  { value: 'baja', label: 'Planta baja' },
  { value: 'media', label: 'Planta media' },
  { value: 'alta-andamio', label: 'Alta (andamio)' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const SUBVENCION: AlcanceSelectOption[] = [
  { value: 'si', label: 'Sí' },
  { value: 'no', label: 'No' },
];

export default function AlcanceVentanasForm() {
  const shell = useAlcanceFormShell<AlcanceVentanasPayload>({
    slug: VENTANAS_SLUG,
    serviceDim: 'alcance-ventanas',
    empty: EMPTY_VENTANAS_PAYLOAD,
    mergeDraft: mergeVentanasDraftAnswers,
    toDraft: toVentanasDraftAnswers,
    validateContactStep: (d, privacy) =>
      validateAlcanceContactStep(d, privacy),
  });

  const toggleMulti = <K extends 'tipos' | 'extras'>(
    key: K,
    value: AlcanceVentanasPayload[K][number],
    max: number,
  ) => {
    shell.markStarted();
    shell.patch(
      shell.data[key].includes(value as never)
        ? ({
            [key]: (shell.data[key] as string[]).filter((e) => e !== value),
          } as Partial<AlcanceVentanasPayload>)
        : (shell.data[key] as string[]).length >= max
          ? {}
          : ({
              [key]: [...(shell.data[key] as string[]), value],
            } as Partial<AlcanceVentanasPayload>),
    );
  };

  const validateStep = (index: number): string | null => {
    const { data } = shell;
    if (index === 0) {
      if (!data.numHuecos || !data.material || !data.huecoObra || !data.retirada) {
        return 'Completa huecos y material.';
      }
      const obraErr = validateAlcanceObraStepFields(data);
      if (obraErr) return obraErr;
    }
    if (index === 1) {
      if (!data.medidasModo || !data.planta || !data.ascensor) {
        return 'Completa medidas y acceso.';
      }
    }
    if (index === shell.contactStep) {
      return shell.validateContactFields();
    }
    return null;
  };

  if (shell.submitStatus.type === 'success') {
    return <AlcanceSuccessPanel message={shell.submitStatus.message} />;
  }

  const municipioMatches = filterMunicipioSuggestions(shell.data.municipio);
  const municipioListId =
    municipioMatches.length > 0 ? 'alcance-ventanas-municipio' : undefined;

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
            label="¿Cuántos huecos?"
            required
            value={shell.data.numHuecos}
            options={NUM_HUECOS}
            onChange={(v) =>
              shell.patch({
                numHuecos: v as AlcanceVentanasPayload['numHuecos'],
              })
            }
          />
          <div>
            <AlcanceFieldLabel>Tipos de hueco</AlcanceFieldLabel>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {TIPOS.map((opt) => (
                <label
                  key={opt.value}
                  className="flex items-center gap-2 border border-gray-200 rounded-md px-3 py-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={shell.data.tipos.includes(opt.value)}
                    onChange={() => toggleMulti('tipos', opt.value, 4)}
                  />
                  <span className="text-sm">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
          <AlcanceSelectField
            label="Material preferido"
            required
            value={shell.data.material}
            options={MATERIAL}
            onChange={(v) =>
              shell.patch({
                material: v as AlcanceVentanasPayload['material'],
              })
            }
          />
          <AlcanceSelectField
            label="Tamaño del hueco"
            required
            value={shell.data.huecoObra}
            options={HUECO_OBRA}
            onChange={(v) =>
              shell.patch({
                huecoObra: v as AlcanceVentanasPayload['huecoObra'],
              })
            }
          />
          <div>
            <AlcanceFieldLabel>Extras</AlcanceFieldLabel>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {EXTRAS.map((opt) => (
                <label
                  key={opt.value}
                  className="flex items-center gap-2 border border-gray-200 rounded-md px-3 py-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={shell.data.extras.includes(opt.value)}
                    onChange={() => toggleMulti('extras', opt.value, 4)}
                  />
                  <span className="text-sm">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
          <AlcanceSelectField
            label="Ventanas actuales"
            required
            value={shell.data.retirada}
            options={RETIRADA}
            onChange={(v) =>
              shell.patch({
                retirada: v as AlcanceVentanasPayload['retirada'],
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
            onPatch={(p) => shell.patch(p as Partial<AlcanceVentanasPayload>)}
          />
        </div>
      )}

      {shell.step === 1 && (
        <div className="space-y-5">
          <AlcanceSelectField
            label="Medidas de huecos"
            required
            value={shell.data.medidasModo}
            options={MEDIDAS_MODO}
            onChange={(v) =>
              shell.patch({
                medidasModo: v as AlcanceVentanasPayload['medidasModo'],
              })
            }
          />
          <AlcanceSelectField
            label="Acceso / altura"
            required
            value={shell.data.planta}
            options={PLANTA}
            onChange={(v) =>
              shell.patch({ planta: v as AlcanceVentanasPayload['planta'] })
            }
          />
          <AlcanceSelectField
            label="¿Ascensor para material?"
            required
            value={shell.data.ascensor}
            options={SI_NO_SE_OPTIONS}
            onChange={(v) =>
              shell.patch({ ascensor: v as AlcanceVentanasPayload['ascensor'] })
            }
          />
          <AlcanceSelectField
            label="¿Interesa info subvenciones?"
            value={shell.data.subvencion}
            options={SUBVENCION}
            onChange={(v) =>
              shell.patch({
                subvencion: v as AlcanceVentanasPayload['subvencion'],
              })
            }
          />
          <div>
            <AlcanceFieldLabel>
              ¿Algo crítico (comunidad, plazos)?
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
          hint="Fotos de huecos desde dentro y fuera; croquis de medidas si los tenéis."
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
            serviceLabel={VENTANAS_SERVICE_LABEL}
            sections={buildVentanasReviewSections(
              shell.data,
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
            privacyId="alcance-ventanas-privacy"
            privacyText="y consiento el tratamiento de estos datos para preparar un presupuesto de ventanas y aluminio."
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