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
  EMPTY_FONTANERIA_PAYLOAD,
  FONTANERIA_SERVICE_LABEL,
  FONTANERIA_SLUG,
  buildFontaneriaReviewSections,
  habitadaFromViviendaFontaneria,
  mergeFontaneriaDraftAnswers,
  toFontaneriaDraftAnswers,
  type AlcanceFontaneriaPayload,
} from '@/lib/alcance-fontaneria';
import { filterMunicipioSuggestions } from '@/lib/alcance-shared';

const STEPS = ['Alcance', 'Obra', 'Documentos', 'Contacto'] as const;

const TRABAJO: AlcanceSelectOption[] = [
  { value: 'averia', label: 'Avería puntual' },
  { value: 'renovar-parcial', label: 'Renovación parcial' },
  { value: 'renovar-completa', label: 'Renovación completa' },
  { value: 'nueva-instalacion', label: 'Nueva instalación' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ZONA: AlcanceSelectOption[] = [
  { value: 'bano', label: 'Baño' },
  { value: 'cocina', label: 'Cocina' },
  { value: 'vivienda', label: 'Vivienda' },
  { value: 'varios', label: 'Varias zonas' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const DETALLE: AlcanceSelectOption[] = [
  { value: 'un-punto', label: 'Un punto' },
  { value: 'desagues', label: 'Desagües' },
  { value: 'agua-fria-caliente', label: 'Agua fría y caliente' },
  { value: 'todo-circuito', label: 'Todo el circuito' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const URGENCIA_AGUA: AlcanceSelectOption[] = [
  { value: 'fuga-activa', label: 'Fuga activa' },
  { value: 'sin-agua', label: 'Sin agua' },
  { value: 'baja-presion', label: 'Baja presión' },
  { value: 'ok-sin-urgencia', label: 'OK, sin urgencia' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const CALEF: AlcanceSelectOption[] = [
  { value: 'no', label: 'No' },
  { value: 'radiadores', label: 'Radiadores' },
  { value: 'suelo-radiante', label: 'Suelo radiante' },
  { value: 'solo-caldera', label: 'Solo caldera' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const TIPO: AlcanceSelectOption[] = [
  { value: 'piso', label: 'Piso' },
  { value: 'casa', label: 'Casa' },
  { value: 'local', label: 'Local' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ACCESO: AlcanceSelectOption[] = [
  { value: 'facil', label: 'Fácil' },
  { value: 'dificil', label: 'Difícil' },
  { value: 'desconocido', label: 'Desconocido' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcanceFontaneriaForm() {
  const shell = useAlcanceFormShell<AlcanceFontaneriaPayload>({
    slug: FONTANERIA_SLUG,
    serviceDim: 'alcance-fontaneria',
    empty: EMPTY_FONTANERIA_PAYLOAD,
    mergeDraft: mergeFontaneriaDraftAnswers,
    toDraft: toFontaneriaDraftAnswers,
    validateContactStep: validateAlcanceContactStep,
  });

  const withHabitada = (): AlcanceFontaneriaPayload => ({
    ...shell.data,
    habitada:
      shell.data.habitada ||
      habitadaFromViviendaFontaneria(shell.data.viviendaHabitada),
  });

  const validateStep = (index: number): string | null => {
    const data = withHabitada();
    if (index === 0) {
      if (
        !data.trabajoTipo ||
        !data.zona ||
        !data.alcanceDetalle ||
        !data.urgenciaAgua ||
        !data.calefaccion
      ) {
        return 'Completa el alcance de fontanería.';
      }
      const obraErr = validateAlcanceObraStepFields(data);
      if (obraErr) return obraErr;
    }
    if (index === 1) {
      if (!data.viviendaHabitada || !data.tipoInmueble || !data.acceso || !data.ascensor) {
        return 'Completa obra y acceso.';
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
    municipioMatches.length > 0 ? 'alcance-fontaneria-municipio' : undefined;

  return (
    <form onSubmit={(e) => shell.handleSubmit(e, validateStep)} className="space-y-6">
      {shell.draftRestored && (
        <AlcanceDraftBanner onDismiss={() => shell.setDraftRestored(false)} />
      )}
      <AlcanceStepProgress step={shell.step} steps={STEPS} />

      {shell.step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField label="¿Qué necesitáis?" required value={shell.data.trabajoTipo} options={TRABAJO} onChange={(v) => shell.patch({ trabajoTipo: v as AlcanceFontaneriaPayload['trabajoTipo'] })} />
          <AlcanceSelectField label="Zona principal" required value={shell.data.zona} options={ZONA} onChange={(v) => shell.patch({ zona: v as AlcanceFontaneriaPayload['zona'] })} />
          <AlcanceSelectField label="Alcance técnico" required value={shell.data.alcanceDetalle} options={DETALLE} onChange={(v) => shell.patch({ alcanceDetalle: v as AlcanceFontaneriaPayload['alcanceDetalle'] })} />
          <AlcanceSelectField label="Estado del agua ahora" required value={shell.data.urgenciaAgua} options={URGENCIA_AGUA} onChange={(v) => shell.patch({ urgenciaAgua: v as AlcanceFontaneriaPayload['urgenciaAgua'] })} />
          <AlcanceSelectField label="¿Entra circuito de calefacción?" required value={shell.data.calefaccion} options={CALEF} onChange={(v) => shell.patch({ calefaccion: v as AlcanceFontaneriaPayload['calefaccion'] })} />
          <AlcanceObraCoreFields direccion={shell.data.direccion} codigoPostal={shell.data.codigoPostal} municipio={shell.data.municipio} urgencia={shell.data.urgencia} horario={shell.data.horario} habitada={shell.data.habitada} municipioListId={municipioListId} municipioMatches={municipioMatches} onPatch={(p) => shell.patch(p as Partial<AlcanceFontaneriaPayload>)} />
        </div>
      )}

      {shell.step === 1 && (
        <div className="space-y-5">
          <AlcanceSelectField label="¿Se vive en casa?" required value={shell.data.viviendaHabitada} options={VIVIENDA_HABITADA_OPTIONS} onChange={(v) => shell.patch({ viviendaHabitada: v as AlcanceFontaneriaPayload['viviendaHabitada'], habitada: shell.data.habitada || habitadaFromViviendaFontaneria(v as AlcanceFontaneriaPayload['viviendaHabitada']) })} />
          <AlcanceSelectField label="Tipo de inmueble" required value={shell.data.tipoInmueble} options={TIPO} onChange={(v) => shell.patch({ tipoInmueble: v as AlcanceFontaneriaPayload['tipoInmueble'] })} />
          <AlcanceSelectField label="Acceso a bajantes / registro" required value={shell.data.acceso} options={ACCESO} onChange={(v) => shell.patch({ acceso: v as AlcanceFontaneriaPayload['acceso'] })} />
          <AlcanceSelectField label="¿Ascensor?" required value={shell.data.ascensor} options={SI_NO_SE_OPTIONS} onChange={(v) => shell.patch({ ascensor: v as AlcanceFontaneriaPayload['ascensor'] })} />
          <div>
            <AlcanceFieldLabel>¿Algo crítico (comunidad, obra ya abierta)?</AlcanceFieldLabel>
            <textarea className={alcanceInputClass} rows={3} maxLength={400} value={shell.data.notas || ''} onChange={(e) => shell.patch({ notas: e.target.value.slice(0, 400) })} />
          </div>
        </div>
      )}

      {shell.step === 2 && (
        <AlcanceDocsStep hint="Fotos de la fuga o punto de trabajo; cuadro o registro si es visible." files={shell.files} fileError={shell.fileError} fileInputRef={shell.fileInputRef} onFilesSelected={shell.onFilesSelected} onRemove={(i) => shell.setFiles((prev) => prev.filter((_, idx) => idx !== i))} />
      )}

      {shell.step === 3 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks serviceLabel={FONTANERIA_SERVICE_LABEL} sections={buildFontaneriaReviewSections(withHabitada(), shell.files.map((f) => f.name))} onEditStep={(s) => shell.setStep(s)} />
          <AlcanceContactStep nombre={shell.data.nombre} apellidos={shell.data.apellidos} phone={shell.data.phone} email={shell.data.email} privacyConsent={shell.privacyConsent} privacyId="alcance-fontaneria-privacy" privacyText="y consiento el tratamiento de estos datos para preparar un presupuesto de fontanería." turnstileSiteKey={shell.turnstileSiteKey} turnstileRef={shell.turnstileRef} turnstileError={shell.turnstileError} onPatch={(p) => shell.patch(p)} onPrivacyChange={shell.setPrivacyConsent} onMarkStarted={shell.markStarted} />
        </div>
      )}

      {shell.stepError && <p className="text-sm text-red-600">{shell.stepError}</p>}
      {shell.submitStatus.type === 'error' && <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">{shell.submitStatus.message}</div>}

      <AlcanceNavButtons step={shell.step} lastStep={STEPS.length - 1} isSubmitting={shell.isSubmitting} onBack={shell.goBack} onNext={() => shell.goNext(validateStep)} />
    </form>
  );
}