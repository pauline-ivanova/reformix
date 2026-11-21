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
  validateAlcanceObraStepFields,
} from '@/app/components/forms/alcance-obra-core-fields';
import {
  useAlcanceFormShell,
  validateAlcanceContactStep,
} from '@/app/components/forms/use-alcance-form-shell';
import {
  EMPTY_CASAS_PAYLOAD,
  CASAS_SERVICE_LABEL,
  CASAS_SLUG,
  buildCasasReviewSections,
  habitadaFromHabitar,
  mergeCasasDraftAnswers,
  toCasasDraftAnswers,
  type AlcanceCasasPayload,
  type CasasEnvolvente,
  type CasasHabitar,
} from '@/lib/alcance-casas';
import { filterMunicipioSuggestions } from '@/lib/alcance-shared';

const STEPS = ['Alcance', 'Obra', 'Documentos', 'Contacto'] as const;

const ALCANCE_TIPO: AlcanceSelectOption[] = [
  { value: 'integral', label: 'Integral' },
  { value: 'envolvente', label: 'Envolvente (fachada/SATE/cubierta)' },
  { value: 'interior', label: 'Interior' },
  { value: 'parcial', label: 'Parcial' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ENVOLVENTE: { value: CasasEnvolvente; label: string }[] = [
  { value: 'sate', label: 'SATE' },
  { value: 'fachada', label: 'Fachada' },
  { value: 'cubierta', label: 'Cubierta' },
  { value: 'ventanas', label: 'Ventanas' },
  { value: 'ninguno', label: 'Ninguno' },
];
const INTERIOR: AlcanceSelectOption[] = [
  { value: 'no', label: 'No' },
  { value: 'acabados', label: 'Acabados' },
  { value: 'parcial-estancias', label: 'Parcial por estancias' },
  { value: 'integral', label: 'Integral' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const HUMEDADES: AlcanceSelectOption[] = [
  { value: 'no', label: 'No' },
  { value: 'cubierta', label: 'Cubierta' },
  { value: 'fachada', label: 'Fachada' },
  { value: 'interior', label: 'Interior' },
  { value: 'varios', label: 'Varios' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ESTRUCTURA: AlcanceSelectOption[] = [
  { value: 'sin-sospecha', label: 'Sin sospecha' },
  { value: 'dudas', label: 'Dudas' },
  { value: 'informe-tecnico', label: 'Informe técnico' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const MATERIALES: AlcanceSelectOption[] = [
  { value: 'reformix', label: 'Reformix' },
  { value: 'mixto', label: 'Mixto' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const METROS: AlcanceSelectOption[] = [
  { value: 'hasta-100', label: 'Hasta 100 m²' },
  { value: '100-150', label: '100–150 m²' },
  { value: '150-200', label: '150–200 m²' },
  { value: 'mas-200', label: 'Más de 200 m²' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const PLANTAS: AlcanceSelectOption[] = [
  { value: '1', label: '1 planta' },
  { value: '2', label: '2 plantas' },
  { value: '3+', label: '3+ plantas' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const HABITAR: AlcanceSelectOption[] = [
  { value: 'no', label: 'No' },
  { value: 'si', label: 'Sí' },
  { value: 'parcial', label: 'Parcial' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const PLANO: AlcanceSelectOption[] = [
  { value: 'si-adjunto', label: 'Sí, adjunto' },
  { value: 'fotos', label: 'Solo fotos' },
  { value: 'visita', label: 'Visita' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcanceCasasForm() {
  const shell = useAlcanceFormShell<AlcanceCasasPayload>({
    slug: CASAS_SLUG,
    serviceDim: 'alcance-rehabilitacion-casas',
    empty: EMPTY_CASAS_PAYLOAD,
    mergeDraft: mergeCasasDraftAnswers,
    toDraft: toCasasDraftAnswers,
    validateContactStep: validateAlcanceContactStep,
  });

  const toggleEnvolvente = (value: CasasEnvolvente) => {
    shell.markStarted();
    const { envolvente } = shell.data;
    if (value === 'ninguno') {
      shell.patch({ envolvente: ['ninguno'] });
      return;
    }
    const base = envolvente.filter((e) => e !== 'ninguno');
    shell.patch({
      envolvente: base.includes(value)
        ? base.filter((e) => e !== value)
        : [...base, value].slice(0, 5),
    });
  };

  const withHabitada = (): AlcanceCasasPayload => ({
    ...shell.data,
    habitada: shell.data.habitada || habitadaFromHabitar(shell.data.habitar),
  });

  const validateStep = (index: number): string | null => {
    const data = withHabitada();
    if (index === 0) {
      if (!data.alcanceTipo || !data.interior || !data.humedades || !data.estructura || !data.materiales) {
        return 'Completa el alcance de la rehabilitación.';
      }
      const obraErr = validateAlcanceObraStepFields(data);
      if (obraErr) return obraErr;
    }
    if (index === 1) {
      if (!data.metrosCasa || !data.plantas || !data.habitar || !data.plano) {
        return 'Completa escala y condiciones de obra.';
      }
    }
    if (index === shell.contactStep) return shell.validateContactFields();
    return null;
  };

  if (shell.submitStatus.type === 'success') {
    return <AlcanceSuccessPanel message={shell.submitStatus.message} />;
  }

  const municipioMatches = filterMunicipioSuggestions(shell.data.municipio);
  const municipioListId = municipioMatches.length > 0 ? 'alcance-casas-municipio' : undefined;

  return (
    <form onSubmit={(e) => shell.handleSubmit(e, validateStep)} className="space-y-6">
      {shell.draftRestored && <AlcanceDraftBanner onDismiss={() => shell.setDraftRestored(false)} />}
      <AlcanceStepProgress step={shell.step} steps={STEPS} />

      {shell.step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField label="¿Qué rehabilitación?" required value={shell.data.alcanceTipo} options={ALCANCE_TIPO} onChange={(v) => shell.patch({ alcanceTipo: v as AlcanceCasasPayload['alcanceTipo'] })} />
          <div>
            <AlcanceFieldLabel>Envolvente (si aplica)</AlcanceFieldLabel>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ENVOLVENTE.map((opt) => (
                <label key={opt.value} className="flex items-center gap-2 border border-gray-200 rounded-md px-3 py-2 cursor-pointer">
                  <input type="checkbox" checked={shell.data.envolvente.includes(opt.value)} onChange={() => toggleEnvolvente(opt.value)} />
                  <span className="text-sm">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
          <AlcanceSelectField label="Interior" required value={shell.data.interior} options={INTERIOR} onChange={(v) => shell.patch({ interior: v as AlcanceCasasPayload['interior'] })} />
          <AlcanceSelectField label="Humedades" required value={shell.data.humedades} options={HUMEDADES} onChange={(v) => shell.patch({ humedades: v as AlcanceCasasPayload['humedades'] })} />
          <AlcanceSelectField label="Estructura" required value={shell.data.estructura} options={ESTRUCTURA} onChange={(v) => shell.patch({ estructura: v as AlcanceCasasPayload['estructura'] })} />
          <AlcanceSelectField label="Materiales" required value={shell.data.materiales} options={MATERIALES} onChange={(v) => shell.patch({ materiales: v as AlcanceCasasPayload['materiales'] })} />
          <AlcanceObraCoreFields direccion={shell.data.direccion} codigoPostal={shell.data.codigoPostal} municipio={shell.data.municipio} urgencia={shell.data.urgencia} horario={shell.data.horario} habitada={shell.data.habitada} municipioListId={municipioListId} municipioMatches={municipioMatches} onPatch={(p) => shell.patch(p as Partial<AlcanceCasasPayload>)} />
        </div>
      )}

      {shell.step === 1 && (
        <div className="space-y-5">
          <AlcanceSelectField label="Metros construidos aprox." required value={shell.data.metrosCasa} options={METROS} onChange={(v) => shell.patch({ metrosCasa: v as AlcanceCasasPayload['metrosCasa'] })} />
          <AlcanceSelectField label="Plantas" required value={shell.data.plantas} options={PLANTAS} onChange={(v) => shell.patch({ plantas: v as AlcanceCasasPayload['plantas'] })} />
          <AlcanceSelectField label="¿Se habitará durante la obra?" required value={shell.data.habitar} options={HABITAR} onChange={(v) => shell.patch({ habitar: v as CasasHabitar, habitada: shell.data.habitada || habitadaFromHabitar(v as CasasHabitar) })} />
          <AlcanceSelectField label="Documentación disponible" required value={shell.data.plano} options={PLANO} onChange={(v) => shell.patch({ plano: v as AlcanceCasasPayload['plano'] })} />
          <div>
            <AlcanceFieldLabel>¿Algo crítico (estructura, plazos legales)?</AlcanceFieldLabel>
            <textarea className={alcanceInputClass} rows={3} maxLength={400} value={shell.data.notas || ''} onChange={(e) => shell.patch({ notas: e.target.value.slice(0, 400) })} />
          </div>
        </div>
      )}

      {shell.step === 2 && (
        <AlcanceDocsStep hint="Fotos de fachada, cubierta o humedades; planos si los tenéis." files={shell.files} fileError={shell.fileError} fileInputRef={shell.fileInputRef} onFilesSelected={shell.onFilesSelected} onRemove={(i) => shell.setFiles((prev) => prev.filter((_, idx) => idx !== i))} />
      )}

      {shell.step === 3 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks serviceLabel={CASAS_SERVICE_LABEL} sections={buildCasasReviewSections(withHabitada(), shell.files.map((f) => f.name))} onEditStep={(s) => shell.setStep(s)} />
          <AlcanceContactStep nombre={shell.data.nombre} apellidos={shell.data.apellidos} phone={shell.data.phone} email={shell.data.email} privacyConsent={shell.privacyConsent} privacyId="alcance-casas-privacy" privacyText="y consiento el tratamiento de estos datos para preparar un presupuesto de rehabilitación de casa." turnstileSiteKey={shell.turnstileSiteKey} turnstileRef={shell.turnstileRef} turnstileError={shell.turnstileError} onPatch={(p) => shell.patch(p)} onPrivacyChange={shell.setPrivacyConsent} onMarkStarted={shell.markStarted} />
        </div>
      )}

      {shell.stepError && <p className="text-sm text-red-600">{shell.stepError}</p>}
      {shell.submitStatus.type === 'error' && <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">{shell.submitStatus.message}</div>}
      <AlcanceNavButtons step={shell.step} lastStep={STEPS.length - 1} isSubmitting={shell.isSubmitting} onBack={shell.goBack} onNext={() => shell.goNext(validateStep)} />
    </form>
  );
}