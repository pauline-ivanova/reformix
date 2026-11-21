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
  EMPTY_RESTAURANTES_PAYLOAD,
  RESTAURANTES_SERVICE_LABEL,
  RESTAURANTES_SLUG,
  buildRestaurantesReviewSections,
  mergeRestaurantesDraftAnswers,
  toRestaurantesDraftAnswers,
  type AlcanceRestaurantesPayload,
} from '@/lib/alcance-restaurantes';

const STEPS = ['Alcance', 'Escala', 'Documentos', 'Contacto'] as const;

const ZONAS: AlcanceSelectOption[] = [
  { value: 'cocina', label: 'Cocina' },
  { value: 'sala', label: 'Sala' },
  { value: 'barra', label: 'Barra' },
  { value: 'cocina-y-sala', label: 'Cocina y sala' },
  { value: 'integral', label: 'Integral' },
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
  { value: 'solo-fuera-servicio', label: 'Solo fuera de servicio' },
  { value: 'con-cierre', label: 'Con cierre parcial' },
  { value: 'mixto', label: 'Mixto' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const EXTRACCION: AlcanceSelectOption[] = [
  { value: 'no-tocar', label: 'No tocar' },
  { value: 'revisar', label: 'Revisar' },
  { value: 'nuevo-conducto', label: 'Nuevo conducto' },
  { value: 'no-aplica', label: 'No aplica' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ZONA_ALIMENTOS: AlcanceSelectOption[] = [
  { value: 'no', label: 'No' },
  { value: 'acabados-higienicos', label: 'Acabados higiénicos' },
  { value: 'instalaciones-agua', label: 'Instalaciones de agua' },
  { value: 'ambos', label: 'Ambos' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const METROS: AlcanceSelectOption[] = [
  { value: 'hasta-80', label: 'Hasta 80 m²' },
  { value: '80-150', label: '80–150 m²' },
  { value: '150-300', label: '150–300 m²' },
  { value: 'mas-300', label: 'Más de 300 m²' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcanceRestaurantesForm() {
  const shell = useAlcanceFormShell<AlcanceRestaurantesPayload>({
    slug: RESTAURANTES_SLUG,
    serviceDim: 'alcance-restaurantes-bares',
    empty: EMPTY_RESTAURANTES_PAYLOAD,
    mergeDraft: mergeRestaurantesDraftAnswers,
    toDraft: toRestaurantesDraftAnswers,
    validateContactStep: validateAlcanceContactStep,
  });

  const validateStep = (index: number): string | null => {
    const { data } = shell;
    if (index === 0) {
      if (!data.zonas || !data.cierre || !data.horario || !data.extraccion || !data.zonaAlimentos || !data.materiales) {
        return 'Completa el alcance HORECA.';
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
          <AlcanceSelectField label="Zonas" required value={shell.data.zonas} options={ZONAS} onChange={(v) => shell.patch({ zonas: v as AlcanceRestaurantesPayload['zonas'] })} />
          <AlcanceSelectField label="Cierre" required value={shell.data.cierre} options={CIERRE} onChange={(v) => shell.patch({ cierre: v as AlcanceRestaurantesPayload['cierre'] })} />
          <AlcanceSelectField label="Horario de obra" required value={shell.data.horario} options={HORARIO} onChange={(v) => shell.patch({ horario: v as AlcanceRestaurantesPayload['horario'] })} />
          <AlcanceSelectField label="Extracción / conductos" required value={shell.data.extraccion} options={EXTRACCION} onChange={(v) => shell.patch({ extraccion: v as AlcanceRestaurantesPayload['extraccion'] })} />
          <AlcanceSelectField label="Zonas de manipulación de alimentos" required value={shell.data.zonaAlimentos} options={ZONA_ALIMENTOS} onChange={(v) => shell.patch({ zonaAlimentos: v as AlcanceRestaurantesPayload['zonaAlimentos'] })} />
          <AlcanceSelectField label="Materiales" required value={shell.data.materiales} options={B2B_MATERIALES} onChange={(v) => shell.patch({ materiales: v as AlcanceRestaurantesPayload['materiales'] })} />
        </div>
      )}
      {shell.step === 1 && (
        <AlcanceB2bEscalaFields direccion={shell.data.direccion} codigoPostal={shell.data.codigoPostal} municipio={shell.data.municipio} urgencia={shell.data.urgencia} habitada={shell.data.habitada} municipioListId="alcance-restaurantes-municipio" onPatch={(p) => shell.patch(p as Partial<AlcanceRestaurantesPayload>)}>
          <AlcanceSelectField label="Metros" required value={shell.data.metros} options={METROS} onChange={(v) => shell.patch({ metros: v as AlcanceRestaurantesPayload['metros'] })} />
          <AlcanceSelectField label="Plano" required value={shell.data.plano} options={B2B_PLANO} onChange={(v) => shell.patch({ plano: v as AlcanceRestaurantesPayload['plano'] })} />
          <AlcanceSelectField label="Acceso" required value={shell.data.acceso} options={B2B_ACCESO} onChange={(v) => shell.patch({ acceso: v as AlcanceRestaurantesPayload['acceso'] })} />
          <div>
            <AlcanceFieldLabel>Notas</AlcanceFieldLabel>
            <textarea className={alcanceInputClass} rows={3} maxLength={400} value={shell.data.notas || ''} onChange={(e) => shell.patch({ notas: e.target.value.slice(0, 400) })} />
          </div>
        </AlcanceB2bEscalaFields>
      )}
      {shell.step === 2 && <AlcanceDocsStep hint="Fotos de cocina/sala; plano si hay." files={shell.files} fileError={shell.fileError} fileInputRef={shell.fileInputRef} onFilesSelected={shell.onFilesSelected} onRemove={(i) => shell.setFiles((prev) => prev.filter((_, idx) => idx !== i))} />}
      {shell.step === 3 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks serviceLabel={RESTAURANTES_SERVICE_LABEL} sections={buildRestaurantesReviewSections(shell.data, shell.files.map((f) => f.name))} onEditStep={(s) => shell.setStep(s)} />
          <AlcanceContactStep nombre={shell.data.nombre} apellidos={shell.data.apellidos} phone={shell.data.phone} email={shell.data.email} privacyConsent={shell.privacyConsent} privacyId="alcance-restaurantes-privacy" privacyText="y consiento el tratamiento de estos datos para preparar un presupuesto de reforma HORECA." turnstileSiteKey={shell.turnstileSiteKey} turnstileRef={shell.turnstileRef} turnstileError={shell.turnstileError} onPatch={(p) => shell.patch(p)} onPrivacyChange={shell.setPrivacyConsent} onMarkStarted={shell.markStarted} />
        </div>
      )}
      {shell.stepError && <p className="text-sm text-red-600">{shell.stepError}</p>}
      {shell.submitStatus.type === 'error' && <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">{shell.submitStatus.message}</div>}
      <AlcanceNavButtons step={shell.step} lastStep={STEPS.length - 1} isSubmitting={shell.isSubmitting} onBack={shell.goBack} onNext={() => shell.goNext(validateStep)} />
    </form>
  );
}