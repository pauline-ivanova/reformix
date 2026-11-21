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
  EMPTY_HABITACIONES_PAYLOAD,
  HABITACIONES_SERVICE_LABEL,
  HABITACIONES_SLUG,
  buildHabitacionesReviewSections,
  habitadaFromVivienda,
  mergeHabitacionesDraftAnswers,
  needsTamanoValor,
  toHabitacionesDraftAnswers,
  type AlcanceHabitacionesPayload,
  type HabitacionesViviendaHabitada,
} from '@/lib/alcance-habitaciones';
import { filterMunicipioSuggestions } from '@/lib/alcance-shared';

const STEPS = ['Alcance', 'Medidas', 'Documentos', 'Contacto'] as const;

const NUM_HAB: AlcanceSelectOption[] = [
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3+', label: '3 o más' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ALCANCE_TIPO: AlcanceSelectOption[] = [
  { value: 'acabados', label: 'Acabados (pintura/suelo/luz)' },
  { value: 'armario-foco', label: 'Armario empotrado como foco' },
  { value: 'acabados-y-armario', label: 'Acabados y armario' },
  { value: 'solo-suelo', label: 'Solo suelo' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ARMARIO: AlcanceSelectOption[] = [
  { value: 'no', label: 'No' },
  { value: 'a-medida', label: 'A medida' },
  { value: 'pladur-nicho', label: 'Pladur / nicho' },
  { value: 'kit-cliente', label: 'Kit del cliente' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const SUELO: AlcanceSelectOption[] = [
  { value: 'mantener', label: 'Mantener' },
  { value: 'cambiar', label: 'Cambiar' },
  { value: 'nivelar-y-cambiar', label: 'Nivelar y cambiar' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const AISLAMIENTO: AlcanceSelectOption[] = [
  { value: 'no', label: 'No' },
  { value: 'trasdosado-acustico', label: 'Trasdosado acústico' },
  { value: 'trasdosado-termico', label: 'Trasdosado térmico' },
  { value: 'solo-juntas-ventana', label: 'Solo juntas / ventana' },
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
const ILUM: AlcanceSelectOption[] = [
  { value: 'mantener', label: 'Mantener' },
  { value: 'mas-puntos', label: 'Más puntos de luz' },
  { value: 'cambiar-completo', label: 'Cambiar completo' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const VIVIENDA_HAB: AlcanceSelectOption[] = [
  { value: 'si', label: 'Sí' },
  { value: 'no', label: 'No' },
  { value: 'por-habitaciones', label: 'Por habitaciones' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcanceHabitacionesForm() {
  const shell = useAlcanceFormShell<AlcanceHabitacionesPayload>({
    slug: HABITACIONES_SLUG,
    serviceDim: 'alcance-reformas-habitaciones',
    empty: EMPTY_HABITACIONES_PAYLOAD,
    mergeDraft: mergeHabitacionesDraftAnswers,
    toDraft: toHabitacionesDraftAnswers,
    validateContactStep: validateAlcanceContactStep,
  });

  const withHabitada = (): AlcanceHabitacionesPayload => ({
    ...shell.data,
    habitada:
      shell.data.habitada ||
      habitadaFromVivienda(shell.data.viviendaHabitada),
  });

  const validateStep = (index: number): string | null => {
    const data = withHabitada();
    if (index === 0) {
      if (
        !data.numHab ||
        !data.alcanceTipo ||
        !data.armario ||
        !data.suelo ||
        !data.aislamiento ||
        !data.materiales
      ) {
        return 'Completa el alcance de las habitaciones.';
      }
      const obraErr = validateAlcanceObraStepFields(data);
      if (obraErr) return obraErr;
    }
    if (index === 1) {
      if (!data.tamanoModo || !data.ilum || !data.viviendaHabitada || !data.ascensor) {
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
    municipioMatches.length > 0 ? 'alcance-habitaciones-municipio' : undefined;

  return (
    <form onSubmit={(e) => shell.handleSubmit(e, validateStep)} className="space-y-6">
      {shell.draftRestored && (
        <AlcanceDraftBanner onDismiss={() => shell.setDraftRestored(false)} />
      )}
      <AlcanceStepProgress step={shell.step} steps={STEPS} />

      {shell.step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField label="¿Cuántas habitaciones?" required value={shell.data.numHab} options={NUM_HAB} onChange={(v) => shell.patch({ numHab: v as AlcanceHabitacionesPayload['numHab'] })} />
          <AlcanceSelectField label="Tipo de reforma" required value={shell.data.alcanceTipo} options={ALCANCE_TIPO} onChange={(v) => shell.patch({ alcanceTipo: v as AlcanceHabitacionesPayload['alcanceTipo'] })} />
          <AlcanceSelectField label="Armario empotrado" required value={shell.data.armario} options={ARMARIO} onChange={(v) => shell.patch({ armario: v as AlcanceHabitacionesPayload['armario'] })} />
          <AlcanceSelectField label="Suelo" required value={shell.data.suelo} options={SUELO} onChange={(v) => shell.patch({ suelo: v as AlcanceHabitacionesPayload['suelo'] })} />
          <AlcanceSelectField label="Aislamiento" required value={shell.data.aislamiento} options={AISLAMIENTO} onChange={(v) => shell.patch({ aislamiento: v as AlcanceHabitacionesPayload['aislamiento'] })} />
          <AlcanceSelectField label="Materiales" required value={shell.data.materiales} options={MATERIALES} onChange={(v) => shell.patch({ materiales: v as AlcanceHabitacionesPayload['materiales'] })} />
          <AlcanceObraCoreFields direccion={shell.data.direccion} codigoPostal={shell.data.codigoPostal} municipio={shell.data.municipio} urgencia={shell.data.urgencia} horario={shell.data.horario} habitada={shell.data.habitada} municipioListId={municipioListId} municipioMatches={municipioMatches} onPatch={(p) => shell.patch(p as Partial<AlcanceHabitacionesPayload>)} />
        </div>
      )}

      {shell.step === 1 && (
        <div className="space-y-5">
          <AlcanceSelectField label="¿Cómo estimáis el tamaño?" required value={shell.data.tamanoModo} options={TAMANO_MODO} onChange={(v) => shell.patch({ tamanoModo: v as AlcanceHabitacionesPayload['tamanoModo'] })} />
          {needsTamanoValor(shell.data.tamanoModo) && (
            <div>
              <AlcanceFieldLabel required>m² aproximados</AlcanceFieldLabel>
              <input className={alcanceInputClass} value={shell.data.tamanoValor || ''} onChange={(e) => shell.patch({ tamanoValor: e.target.value })} />
            </div>
          )}
          <AlcanceSelectField label="Iluminación" required value={shell.data.ilum} options={ILUM} onChange={(v) => shell.patch({ ilum: v as AlcanceHabitacionesPayload['ilum'] })} />
          <AlcanceSelectField label="Durante la obra" required value={shell.data.viviendaHabitada} options={VIVIENDA_HAB} onChange={(v) => shell.patch({ viviendaHabitada: v as HabitacionesViviendaHabitada, habitada: shell.data.habitada || habitadaFromVivienda(v as HabitacionesViviendaHabitada) })} />
          <AlcanceSelectField label="¿Ascensor?" required value={shell.data.ascensor} options={SI_NO_SE_OPTIONS} onChange={(v) => shell.patch({ ascensor: v as AlcanceHabitacionesPayload['ascensor'] })} />
          <div>
            <AlcanceFieldLabel>¿Algo crítico?</AlcanceFieldLabel>
            <textarea className={alcanceInputClass} rows={3} maxLength={400} value={shell.data.notas || ''} onChange={(e) => shell.patch({ notas: e.target.value.slice(0, 400) })} />
          </div>
        </div>
      )}

      {shell.step === 2 && (
        <AlcanceDocsStep hint="Fotos de las habitaciones; plano si tenéis." files={shell.files} fileError={shell.fileError} fileInputRef={shell.fileInputRef} onFilesSelected={shell.onFilesSelected} onRemove={(i) => shell.setFiles((prev) => prev.filter((_, idx) => idx !== i))} />
      )}

      {shell.step === 3 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks serviceLabel={HABITACIONES_SERVICE_LABEL} sections={buildHabitacionesReviewSections(withHabitada(), shell.files.map((f) => f.name))} onEditStep={(s) => shell.setStep(s)} />
          <AlcanceContactStep nombre={shell.data.nombre} apellidos={shell.data.apellidos} phone={shell.data.phone} email={shell.data.email} privacyConsent={shell.privacyConsent} privacyId="alcance-habitaciones-privacy" privacyText="y consiento el tratamiento de estos datos para preparar un presupuesto de reforma de habitaciones." turnstileSiteKey={shell.turnstileSiteKey} turnstileRef={shell.turnstileRef} turnstileError={shell.turnstileError} onPatch={(p) => shell.patch(p)} onPrivacyChange={shell.setPrivacyConsent} onMarkStarted={shell.markStarted} />
        </div>
      )}

      {shell.stepError && <p className="text-sm text-red-600">{shell.stepError}</p>}
      {shell.submitStatus.type === 'error' && <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">{shell.submitStatus.message}</div>}
      <AlcanceNavButtons step={shell.step} lastStep={STEPS.length - 1} isSubmitting={shell.isSubmitting} onBack={shell.goBack} onNext={() => shell.goNext(validateStep)} />
    </form>
  );
}