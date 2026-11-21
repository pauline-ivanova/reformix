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
  EMPTY_LOCALES_PAYLOAD,
  LOCALES_SERVICE_LABEL,
  LOCALES_SLUG,
  buildLocalesReviewSections,
  mergeLocalesDraftAnswers,
  toLocalesDraftAnswers,
  type AlcanceLocalesPayload,
} from '@/lib/alcance-locales';

const STEPS = ['Alcance', 'Escala', 'Documentos', 'Contacto'] as const;

const ALCANCE: AlcanceSelectOption[] = [
  { value: 'integral', label: 'Integral' },
  { value: 'imagen', label: 'Imagen (escaparate / mobiliario)' },
  { value: 'instalaciones', label: 'Instalaciones' },
  { value: 'solo-acabados', label: 'Solo acabados' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const CIERRE: AlcanceSelectOption[] = [
  { value: 'pocos-dias', label: 'Pocos días' },
  { value: '1-2-semanas', label: '1–2 semanas' },
  { value: 'mas', label: 'Más tiempo' },
  { value: 'por-fases', label: 'Por fases' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const FOCO: AlcanceSelectOption[] = [
  { value: 'no-aplica', label: 'No aplica' },
  { value: 'escaparate', label: 'Escaparate' },
  { value: 'mobiliario', label: 'Mobiliario' },
  { value: 'acabados-sala', label: 'Acabados de sala' },
  { value: 'varios', label: 'Varios' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const HORARIO: AlcanceSelectOption[] = [
  { value: 'dia', label: 'Horario diurno' },
  { value: 'noche-fds', label: 'Noche / fines de semana' },
  { value: 'mixto', label: 'Mixto' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const DISENO: AlcanceSelectOption[] = [
  { value: 'externo', label: 'Estudio externo' },
  { value: 'reformix', label: 'Reformix' },
  { value: 'sin', label: 'Sin diseño' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const METROS: AlcanceSelectOption[] = [
  { value: 'hasta-50', label: 'Hasta 50 m²' },
  { value: '50-100', label: '50–100 m²' },
  { value: '100-200', label: '100–200 m²' },
  { value: 'mas-200', label: 'Más de 200 m²' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcanceLocalesForm() {
  const shell = useAlcanceFormShell<AlcanceLocalesPayload>({
    slug: LOCALES_SLUG,
    serviceDim: 'alcance-locales-comerciales-retail',
    empty: EMPTY_LOCALES_PAYLOAD,
    mergeDraft: mergeLocalesDraftAnswers,
    toDraft: toLocalesDraftAnswers,
    validateContactStep: validateAlcanceContactStep,
  });

  const validateStep = (index: number): string | null => {
    const { data } = shell;
    if (index === 0) {
      if (!data.alcanceTipo || !data.cierre || !data.focoImagen || !data.horario || !data.diseno || !data.materiales) {
        return 'Completa el alcance del local.';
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
          <AlcanceSelectField label="¿Qué reforma del local?" required value={shell.data.alcanceTipo} options={ALCANCE} onChange={(v) => shell.patch({ alcanceTipo: v as AlcanceLocalesPayload['alcanceTipo'] })} />
          <AlcanceSelectField label="Cierre al público" required value={shell.data.cierre} options={CIERRE} onChange={(v) => shell.patch({ cierre: v as AlcanceLocalesPayload['cierre'] })} />
          <AlcanceSelectField label="Foco de imagen" required value={shell.data.focoImagen} options={FOCO} onChange={(v) => shell.patch({ focoImagen: v as AlcanceLocalesPayload['focoImagen'] })} />
          <AlcanceSelectField label="Horario posible de obra" required value={shell.data.horario} options={HORARIO} onChange={(v) => shell.patch({ horario: v as AlcanceLocalesPayload['horario'] })} />
          <AlcanceSelectField label="Diseño" required value={shell.data.diseno} options={DISENO} onChange={(v) => shell.patch({ diseno: v as AlcanceLocalesPayload['diseno'] })} />
          <AlcanceSelectField label="Materiales" required value={shell.data.materiales} options={B2B_MATERIALES} onChange={(v) => shell.patch({ materiales: v as AlcanceLocalesPayload['materiales'] })} />
        </div>
      )}
      {shell.step === 1 && (
        <AlcanceB2bEscalaFields direccion={shell.data.direccion} codigoPostal={shell.data.codigoPostal} municipio={shell.data.municipio} urgencia={shell.data.urgencia} habitada={shell.data.habitada} municipioListId="alcance-locales-municipio" onPatch={(p) => shell.patch(p as Partial<AlcanceLocalesPayload>)}>
          <AlcanceSelectField label="Metros aproximados" required value={shell.data.metros} options={METROS} onChange={(v) => shell.patch({ metros: v as AlcanceLocalesPayload['metros'] })} />
          <AlcanceSelectField label="Plano" required value={shell.data.plano} options={B2B_PLANO} onChange={(v) => shell.patch({ plano: v as AlcanceLocalesPayload['plano'] })} />
          <AlcanceSelectField label="Acceso" required value={shell.data.acceso} options={B2B_ACCESO} onChange={(v) => shell.patch({ acceso: v as AlcanceLocalesPayload['acceso'] })} />
          <div>
            <AlcanceFieldLabel>Notas</AlcanceFieldLabel>
            <textarea className={alcanceInputClass} rows={3} maxLength={400} value={shell.data.notas || ''} onChange={(e) => shell.patch({ notas: e.target.value.slice(0, 400) })} />
          </div>
        </AlcanceB2bEscalaFields>
      )}
      {shell.step === 2 && <AlcanceDocsStep hint="Fotos del local y plano si tenéis." files={shell.files} fileError={shell.fileError} fileInputRef={shell.fileInputRef} onFilesSelected={shell.onFilesSelected} onRemove={(i) => shell.setFiles((prev) => prev.filter((_, idx) => idx !== i))} />}
      {shell.step === 3 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks serviceLabel={LOCALES_SERVICE_LABEL} sections={buildLocalesReviewSections(shell.data, shell.files.map((f) => f.name))} onEditStep={(s) => shell.setStep(s)} />
          <AlcanceContactStep nombre={shell.data.nombre} apellidos={shell.data.apellidos} phone={shell.data.phone} email={shell.data.email} privacyConsent={shell.privacyConsent} privacyId="alcance-locales-privacy" privacyText="y consiento el tratamiento de estos datos para preparar un presupuesto de local comercial." turnstileSiteKey={shell.turnstileSiteKey} turnstileRef={shell.turnstileRef} turnstileError={shell.turnstileError} onPatch={(p) => shell.patch(p)} onPrivacyChange={shell.setPrivacyConsent} onMarkStarted={shell.markStarted} />
        </div>
      )}
      {shell.stepError && <p className="text-sm text-red-600">{shell.stepError}</p>}
      {shell.submitStatus.type === 'error' && <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">{shell.submitStatus.message}</div>}
      <AlcanceNavButtons step={shell.step} lastStep={STEPS.length - 1} isSubmitting={shell.isSubmitting} onBack={shell.goBack} onNext={() => shell.goNext(validateStep)} />
    </form>
  );
}