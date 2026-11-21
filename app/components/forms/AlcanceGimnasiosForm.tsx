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
  AlcanceB2bEscalaFields,
  B2B_ACCESO,
  B2B_MATERIALES,
  B2B_PLANO,
  validateB2bObraFields,
} from '@/app/components/forms/alcance-b2b-escala-fields';
import {
  useAlcanceFormShell,
  validateAlcanceContactStep,
} from '@/app/components/forms/use-alcance-form-shell';
import {
  EMPTY_GIMNASIOS_PAYLOAD,
  GIMNASIOS_SERVICE_LABEL,
  GIMNASIOS_SLUG,
  buildGimnasiosReviewSections,
  mergeGimnasiosDraftAnswers,
  toGimnasiosDraftAnswers,
  type AlcanceGimnasiosPayload,
} from '@/lib/alcance-gimnasios';

const STEPS = ['Alcance', 'Escala', 'Documentos', 'Contacto'] as const;

const ZONAS: AlcanceSelectOption[] = [
  { value: 'sala', label: 'Sala' },
  { value: 'vestuarios', label: 'Vestuarios' },
  { value: 'sala-y-vestuarios', label: 'Sala y vestuarios' },
  { value: 'integral', label: 'Integral' },
  { value: 'parcial', label: 'Parcial' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const SUELO: AlcanceSelectOption[] = [
  { value: 'mantener', label: 'Mantener' },
  { value: 'tecnico-impacto', label: 'Técnico de impacto' },
  { value: 'ceramica', label: 'Cerámica' },
  { value: 'mixto', label: 'Mixto' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const VENT: AlcanceSelectOption[] = [
  { value: 'no-tocar', label: 'No tocar' },
  { value: 'revisar', label: 'Revisar' },
  { value: 'nuevo-sistema', label: 'Nuevo sistema' },
  { value: 'solo-extraccion', label: 'Solo extracción' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const CIERRE: AlcanceSelectOption[] = [
  { value: 'pocos-dias', label: 'Pocos días' },
  { value: '1-2-semanas', label: '1–2 semanas' },
  { value: 'mas', label: 'Más tiempo' },
  { value: 'por-fases', label: 'Por fases' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const HORARIO: AlcanceSelectOption[] = [
  { value: 'solo-fuera-apertura', label: 'Solo fuera de apertura' },
  { value: 'con-cierre', label: 'Con cierre parcial' },
  { value: 'mixto', label: 'Mixto' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const METROS: AlcanceSelectOption[] = [
  { value: 'hasta-150', label: 'Hasta 150 m²' },
  { value: '150-400', label: '150–400 m²' },
  { value: 'mas-400', label: 'Más de 400 m²' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcanceGimnasiosForm() {
  const shell = useAlcanceFormShell<AlcanceGimnasiosPayload>({
    slug: GIMNASIOS_SLUG,
    serviceDim: 'alcance-gimnasios-centros-deportivos',
    empty: EMPTY_GIMNASIOS_PAYLOAD,
    mergeDraft: mergeGimnasiosDraftAnswers,
    toDraft: toGimnasiosDraftAnswers,
    validateContactStep: validateAlcanceContactStep,
  });

  const validateStep = (index: number): string | null => {
    const { data } = shell;
    if (index === 0) {
      if (!data.zonas || !data.suelo || !data.ventilacion || !data.cierre || !data.horario || !data.materiales) {
        return 'Completa el alcance del gimnasio.';
      }
    }
    if (index === 1) {
      if (!data.metros || !data.plano || !data.acceso) return 'Completa escala y acceso.';
      const obraErr = validateB2bObraFields(data);
      if (obraErr) return obraErr;
    }
    if (index === shell.contactStep) return shell.validateContactFields();
    return null;
  };

  if (shell.submitStatus.type === 'success') return <AlcanceSuccessPanel message={shell.submitStatus.message} />;

  return (
    <form onSubmit={(e) => shell.handleSubmit(e, validateStep)} className="space-y-6">
      {shell.draftRestored && <AlcanceDraftBanner onDismiss={() => shell.setDraftRestored(false)} />}
      <AlcanceStepProgress step={shell.step} steps={STEPS} />
      {shell.step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField label="Zonas" required value={shell.data.zonas} options={ZONAS} onChange={(v) => shell.patch({ zonas: v as AlcanceGimnasiosPayload['zonas'] })} />
          <AlcanceSelectField label="Suelo" required value={shell.data.suelo} options={SUELO} onChange={(v) => shell.patch({ suelo: v as AlcanceGimnasiosPayload['suelo'] })} />
          <AlcanceSelectField label="Ventilación" required value={shell.data.ventilacion} options={VENT} onChange={(v) => shell.patch({ ventilacion: v as AlcanceGimnasiosPayload['ventilacion'] })} />
          <AlcanceSelectField label="Cierre" required value={shell.data.cierre} options={CIERRE} onChange={(v) => shell.patch({ cierre: v as AlcanceGimnasiosPayload['cierre'] })} />
          <AlcanceSelectField label="Horario de obra" required value={shell.data.horario} options={HORARIO} onChange={(v) => shell.patch({ horario: v as AlcanceGimnasiosPayload['horario'] })} />
          <AlcanceSelectField label="Materiales" required value={shell.data.materiales} options={B2B_MATERIALES} onChange={(v) => shell.patch({ materiales: v as AlcanceGimnasiosPayload['materiales'] })} />
        </div>
      )}
      {shell.step === 1 && (
        <AlcanceB2bEscalaFields direccion={shell.data.direccion} codigoPostal={shell.data.codigoPostal} municipio={shell.data.municipio} urgencia={shell.data.urgencia} habitada={shell.data.habitada} municipioListId="alcance-gimnasios-municipio" onPatch={(p) => shell.patch(p as Partial<AlcanceGimnasiosPayload>)}>
          <AlcanceSelectField label="Metros" required value={shell.data.metros} options={METROS} onChange={(v) => shell.patch({ metros: v as AlcanceGimnasiosPayload['metros'] })} />
          <AlcanceSelectField label="Plano" required value={shell.data.plano} options={B2B_PLANO} onChange={(v) => shell.patch({ plano: v as AlcanceGimnasiosPayload['plano'] })} />
          <AlcanceSelectField label="Acceso" required value={shell.data.acceso} options={B2B_ACCESO} onChange={(v) => shell.patch({ acceso: v as AlcanceGimnasiosPayload['acceso'] })} />
          <div>
            <AlcanceFieldLabel>Notas</AlcanceFieldLabel>
            <textarea className={alcanceInputClass} rows={3} maxLength={400} value={shell.data.notas || ''} onChange={(e) => shell.patch({ notas: e.target.value.slice(0, 400) })} />
          </div>
        </AlcanceB2bEscalaFields>
      )}
      {shell.step === 2 && <AlcanceDocsStep hint="Fotos de sala y vestuarios." files={shell.files} fileError={shell.fileError} fileInputRef={shell.fileInputRef} onFilesSelected={shell.onFilesSelected} onRemove={(i) => shell.setFiles((prev) => prev.filter((_, idx) => idx !== i))} />}
      {shell.step === 3 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks serviceLabel={GIMNASIOS_SERVICE_LABEL} sections={buildGimnasiosReviewSections(shell.data, shell.files.map((f) => f.name))} onEditStep={(s) => shell.setStep(s)} />
          <AlcanceContactStep nombre={shell.data.nombre} apellidos={shell.data.apellidos} phone={shell.data.phone} email={shell.data.email} privacyConsent={shell.privacyConsent} privacyId="alcance-gimnasios-privacy" privacyText="y consiento el tratamiento de estos datos para preparar un presupuesto de reforma de gimnasio." turnstileSiteKey={shell.turnstileSiteKey} turnstileRef={shell.turnstileRef} turnstileError={shell.turnstileError} onPatch={(p) => shell.patch(p)} onPrivacyChange={shell.setPrivacyConsent} onMarkStarted={shell.markStarted} />
        </div>
      )}
      {shell.stepError && <p className="text-sm text-red-600">{shell.stepError}</p>}
      {shell.submitStatus.type === 'error' && <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">{shell.submitStatus.message}</div>}
      <AlcanceNavButtons step={shell.step} lastStep={STEPS.length - 1} isSubmitting={shell.isSubmitting} onBack={shell.goBack} onNext={() => shell.goNext(validateStep)} />
    </form>
  );
}