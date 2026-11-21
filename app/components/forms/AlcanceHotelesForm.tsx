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
  B2B_MATERIALES,
  B2B_PLANO,
  validateB2bObraFields,
} from '@/app/components/forms/alcance-b2b-escala-fields';
import {
  useAlcanceFormShell,
  validateAlcanceContactStep,
} from '@/app/components/forms/use-alcance-form-shell';
import {
  EMPTY_HOTELES_PAYLOAD,
  HOTELES_SERVICE_LABEL,
  HOTELES_SLUG,
  buildHotelesReviewSections,
  mergeHotelesDraftAnswers,
  toHotelesDraftAnswers,
  type AlcanceHotelesPayload,
} from '@/lib/alcance-hoteles';

const STEPS = ['Alcance', 'Escala', 'Documentos', 'Contacto'] as const;

const ZONAS: AlcanceSelectOption[] = [
  { value: 'habitaciones', label: 'Habitaciones' },
  { value: 'comunes', label: 'Zonas comunes' },
  { value: 'habitaciones-y-comunes', label: 'Habitaciones y comunes' },
  { value: 'integral', label: 'Integral' },
  { value: 'parcial', label: 'Parcial' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const OPERACION: AlcanceSelectOption[] = [
  { value: 'por-plantas', label: 'Por plantas' },
  { value: 'cierre-parcial', label: 'Cierre parcial' },
  { value: 'cierre-total', label: 'Cierre total' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const NUM_HAB: AlcanceSelectOption[] = [
  { value: '1-10', label: '1–10' },
  { value: '11-30', label: '11–30' },
  { value: '31-80', label: '31–80' },
  { value: 'mas-80', label: 'Más de 80' },
  { value: 'no-aplica', label: 'No aplica' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const BANOS: AlcanceSelectOption[] = [
  { value: 'no-tocar', label: 'No tocar' },
  { value: 'solo-acabados', label: 'Solo acabados' },
  { value: 'sanitarios', label: 'Sanitarios' },
  { value: 'integral-bano', label: 'Baño integral' },
  { value: 'no-aplica', label: 'No aplica' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const PLAZO: AlcanceSelectOption[] = [
  { value: 'si-cerrada', label: 'Sí, fecha cerrada' },
  { value: 'flexible', label: 'Flexible' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const HORARIO: AlcanceSelectOption[] = [
  { value: 'dia', label: 'Diurno' },
  { value: 'noche', label: 'Noche' },
  { value: 'mixto', label: 'Mixto' },
  { value: 'sin-huespedes', label: 'Sin huéspedes' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcanceHotelesForm() {
  const shell = useAlcanceFormShell<AlcanceHotelesPayload>({
    slug: HOTELES_SLUG,
    serviceDim: 'alcance-hoteles-alojamientos',
    empty: EMPTY_HOTELES_PAYLOAD,
    mergeDraft: mergeHotelesDraftAnswers,
    toDraft: toHotelesDraftAnswers,
    validateContactStep: validateAlcanceContactStep,
  });

  const validateStep = (index: number): string | null => {
    const { data } = shell;
    if (index === 0) {
      if (!data.zonas || !data.operacion || !data.numHab || !data.banosHab || !data.materiales) {
        return 'Completa el alcance del hotel.';
      }
      if (!data.plazo || !data.horario) return 'Completa plazos y horario.';
    }
    if (index === 1) {
      if (!data.plano) return 'Indica la documentación disponible.';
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
          <AlcanceSelectField label="Zonas" required value={shell.data.zonas} options={ZONAS} onChange={(v) => shell.patch({ zonas: v as AlcanceHotelesPayload['zonas'] })} />
          <AlcanceSelectField label="Operación durante obra" required value={shell.data.operacion} options={OPERACION} onChange={(v) => shell.patch({ operacion: v as AlcanceHotelesPayload['operacion'] })} />
          <AlcanceSelectField label="Nº habitaciones afectadas" required value={shell.data.numHab} options={NUM_HAB} onChange={(v) => shell.patch({ numHab: v as AlcanceHotelesPayload['numHab'] })} />
          <AlcanceSelectField label="Baños en habitación" required value={shell.data.banosHab} options={BANOS} onChange={(v) => shell.patch({ banosHab: v as AlcanceHotelesPayload['banosHab'] })} />
          <AlcanceSelectField label="Materiales" required value={shell.data.materiales} options={B2B_MATERIALES} onChange={(v) => shell.patch({ materiales: v as AlcanceHotelesPayload['materiales'] })} />
          <AlcanceSelectField label="Plazo" required value={shell.data.plazo} options={PLAZO} onChange={(v) => shell.patch({ plazo: v as AlcanceHotelesPayload['plazo'] })} />
          <AlcanceSelectField label="Horario de obra" required value={shell.data.horario} options={HORARIO} onChange={(v) => shell.patch({ horario: v as AlcanceHotelesPayload['horario'] })} />
        </div>
      )}
      {shell.step === 1 && (
        <AlcanceB2bEscalaFields direccion={shell.data.direccion} codigoPostal={shell.data.codigoPostal} municipio={shell.data.municipio} urgencia={shell.data.urgencia} habitada={shell.data.habitada} municipioListId="alcance-hoteles-municipio" onPatch={(p) => shell.patch(p as Partial<AlcanceHotelesPayload>)}>
          <AlcanceSelectField label="Plano / levantamiento" required value={shell.data.plano} options={B2B_PLANO} onChange={(v) => shell.patch({ plano: v as AlcanceHotelesPayload['plano'] })} />
          <div>
            <AlcanceFieldLabel>Notas</AlcanceFieldLabel>
            <textarea className={alcanceInputClass} rows={3} maxLength={400} value={shell.data.notas || ''} onChange={(e) => shell.patch({ notas: e.target.value.slice(0, 400) })} />
          </div>
        </AlcanceB2bEscalaFields>
      )}
      {shell.step === 2 && <AlcanceDocsStep hint="Planos de plantas o fotos de zonas comunes." files={shell.files} fileError={shell.fileError} fileInputRef={shell.fileInputRef} onFilesSelected={shell.onFilesSelected} onRemove={(i) => shell.setFiles((prev) => prev.filter((_, idx) => idx !== i))} />}
      {shell.step === 3 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks serviceLabel={HOTELES_SERVICE_LABEL} sections={buildHotelesReviewSections(shell.data, shell.files.map((f) => f.name))} onEditStep={(s) => shell.setStep(s)} />
          <AlcanceContactStep nombre={shell.data.nombre} apellidos={shell.data.apellidos} phone={shell.data.phone} email={shell.data.email} privacyConsent={shell.privacyConsent} privacyId="alcance-hoteles-privacy" privacyText="y consiento el tratamiento de estos datos para preparar un presupuesto de reforma hotelera." turnstileSiteKey={shell.turnstileSiteKey} turnstileRef={shell.turnstileRef} turnstileError={shell.turnstileError} onPatch={(p) => shell.patch(p)} onPrivacyChange={shell.setPrivacyConsent} onMarkStarted={shell.markStarted} />
        </div>
      )}
      {shell.stepError && <p className="text-sm text-red-600">{shell.stepError}</p>}
      {shell.submitStatus.type === 'error' && <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">{shell.submitStatus.message}</div>}
      <AlcanceNavButtons step={shell.step} lastStep={STEPS.length - 1} isSubmitting={shell.isSubmitting} onBack={shell.goBack} onNext={() => shell.goNext(validateStep)} />
    </form>
  );
}