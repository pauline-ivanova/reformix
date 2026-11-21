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
  VIVIENDA_HABITADA_OPTIONS,
  validateAlcanceObraStepFields,
} from '@/app/components/forms/alcance-obra-core-fields';
import {
  useAlcanceFormShell,
  validateAlcanceContactStep,
} from '@/app/components/forms/use-alcance-form-shell';
import {
  EMPTY_SALONES_PAYLOAD,
  SALONES_SERVICE_LABEL,
  SALONES_SLUG,
  buildSalonesReviewSections,
  habitadaFromVivienda,
  mergeSalonesDraftAnswers,
  needsTamanoValor,
  toSalonesDraftAnswers,
  type AlcanceSalonesPayload,
  type SalonesViviendaHabitada,
} from '@/lib/alcance-salones';
import { filterMunicipioSuggestions } from '@/lib/alcance-shared';

const STEPS = ['Alcance', 'Medidas', 'Documentos', 'Contacto'] as const;

const ALCANCE_TIPO: AlcanceSelectOption[] = [
  { value: 'acabados', label: 'Acabados (pintura/suelo/luz)' },
  { value: 'abrir-cocina', label: 'Abrir cocina' },
  { value: 'redistribuir', label: 'Redistribuir layout' },
  { value: 'solo-suelo', label: 'Solo suelo' },
  { value: 'solo-iluminacion', label: 'Solo iluminación' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const TABIQUES: AlcanceSelectOption[] = [
  { value: 'igual', label: 'Igual' },
  { value: 'abrir-parcial', label: 'Abrir parcial (pasillo/arco)' },
  { value: 'tirar-a-cocina', label: 'Tirar hacia cocina' },
  { value: 'nuevos-pladur', label: 'Nuevos tabiques pladur' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const SUELO: AlcanceSelectOption[] = [
  { value: 'mantener', label: 'Mantener' },
  { value: 'cambiar', label: 'Cambiar' },
  { value: 'nivelar-y-cambiar', label: 'Nivelar y cambiar' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const TECHO: AlcanceSelectOption[] = [
  { value: 'solo-pintura', label: 'Solo pintura' },
  { value: 'falso-techo', label: 'Falso techo' },
  { value: 'nueva-ilum-sin-techo', label: 'Nueva iluminación sin falso techo' },
  { value: 'falso-techo-y-ilum', label: 'Falso techo y nueva iluminación' },
  { value: 'no-tocar', label: 'No tocar' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const PAREDES: AlcanceSelectOption[] = [
  { value: 'pintura', label: 'Pintura' },
  { value: 'papel', label: 'Papel' },
  { value: 'pladur-alinear', label: 'Pladur / alinear' },
  { value: 'mantener', label: 'Mantener' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const MATERIALES: AlcanceSelectOption[] = [
  { value: 'reformix', label: 'Reformix' },
  { value: 'cliente', label: 'Cliente' },
  { value: 'mixto', label: 'Mixto' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const TAMANO_MODO: AlcanceSelectOption[] = [
  { value: 'm2-aprox', label: 'm² aproximados' },
  { value: 'adjunto', label: 'Adjunto plano / croquis' },
  { value: 'medir-visita', label: 'Medir en visita' },
];

export default function AlcanceSalonesForm() {
  const shell = useAlcanceFormShell<AlcanceSalonesPayload>({
    slug: SALONES_SLUG,
    serviceDim: 'alcance-reformas-salones',
    empty: EMPTY_SALONES_PAYLOAD,
    mergeDraft: mergeSalonesDraftAnswers,
    toDraft: toSalonesDraftAnswers,
    validateContactStep: validateAlcanceContactStep,
  });

  const withHabitada = (): AlcanceSalonesPayload => ({
    ...shell.data,
    habitada:
      shell.data.habitada ||
      habitadaFromVivienda(shell.data.viviendaHabitada),
  });

  const validateStep = (index: number): string | null => {
    const data = withHabitada();
    if (index === 0) {
      if (
        !data.alcanceTipo ||
        !data.tabiques ||
        !data.suelo ||
        !data.techoIlum ||
        !data.paredes ||
        !data.materiales
      ) {
        return 'Completa el alcance del salón.';
      }
      const obraErr = validateAlcanceObraStepFields(data);
      if (obraErr) return obraErr;
    }
    if (index === 1) {
      if (!data.tamanoModo || !data.viviendaHabitada || !data.ascensor) {
        return 'Completa medidas y condiciones de obra.';
      }
      if (needsTamanoValor(data.tamanoModo) && !data.tamanoValor?.trim()) {
        return 'Indica los m² aproximados.';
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
    municipioMatches.length > 0 ? 'alcance-salones-municipio' : undefined;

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
            label="¿Qué reforma del salón?"
            required
            value={shell.data.alcanceTipo}
            options={ALCANCE_TIPO}
            onChange={(v) =>
              shell.patch({
                alcanceTipo: v as AlcanceSalonesPayload['alcanceTipo'],
              })
            }
          />
          <AlcanceSelectField
            label="Tabiques / aberturas"
            required
            value={shell.data.tabiques}
            options={TABIQUES}
            onChange={(v) =>
              shell.patch({ tabiques: v as AlcanceSalonesPayload['tabiques'] })
            }
          />
          <AlcanceSelectField
            label="Suelo"
            required
            value={shell.data.suelo}
            options={SUELO}
            onChange={(v) =>
              shell.patch({ suelo: v as AlcanceSalonesPayload['suelo'] })
            }
          />
          <AlcanceSelectField
            label="Techo / iluminación"
            required
            value={shell.data.techoIlum}
            options={TECHO}
            onChange={(v) =>
              shell.patch({
                techoIlum: v as AlcanceSalonesPayload['techoIlum'],
              })
            }
          />
          <AlcanceSelectField
            label="Paredes"
            required
            value={shell.data.paredes}
            options={PAREDES}
            onChange={(v) =>
              shell.patch({ paredes: v as AlcanceSalonesPayload['paredes'] })
            }
          />
          <AlcanceSelectField
            label="Materiales"
            required
            value={shell.data.materiales}
            options={MATERIALES}
            onChange={(v) =>
              shell.patch({
                materiales: v as AlcanceSalonesPayload['materiales'],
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
            onPatch={(p) => shell.patch(p as Partial<AlcanceSalonesPayload>)}
          />
        </div>
      )}

      {shell.step === 1 && (
        <div className="space-y-5">
          <AlcanceSelectField
            label="¿Cómo estimáis el tamaño?"
            required
            value={shell.data.tamanoModo}
            options={TAMANO_MODO}
            onChange={(v) =>
              shell.patch({
                tamanoModo: v as AlcanceSalonesPayload['tamanoModo'],
              })
            }
          />
          {needsTamanoValor(shell.data.tamanoModo) && (
            <div>
              <AlcanceFieldLabel required>m² aproximados</AlcanceFieldLabel>
              <input
                className={alcanceInputClass}
                value={shell.data.tamanoValor || ''}
                onChange={(e) => shell.patch({ tamanoValor: e.target.value })}
              />
            </div>
          )}
          <AlcanceSelectField
            label="Durante la obra"
            required
            value={shell.data.viviendaHabitada}
            options={VIVIENDA_HABITADA_OPTIONS}
            onChange={(v) =>
              shell.patch({
                viviendaHabitada: v as SalonesViviendaHabitada,
                habitada:
                  shell.data.habitada ||
                  habitadaFromVivienda(v as SalonesViviendaHabitada),
              })
            }
          />
          <AlcanceSelectField
            label="¿Ascensor?"
            required
            value={shell.data.ascensor}
            options={SI_NO_SE_OPTIONS}
            onChange={(v) =>
              shell.patch({ ascensor: v as AlcanceSalonesPayload['ascensor'] })
            }
          />
          <div>
            <AlcanceFieldLabel>¿Algo crítico (comunidad, plazos)?</AlcanceFieldLabel>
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
          hint="Fotos del salón actual; plano o croquis si tenéis."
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
            serviceLabel={SALONES_SERVICE_LABEL}
            sections={buildSalonesReviewSections(
              withHabitada(),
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
            privacyId="alcance-salones-privacy"
            privacyText="y consiento el tratamiento de estos datos para preparar un presupuesto de reforma de salón."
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