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
  CALEFACCION_SERVICE_LABEL,
  CALEFACCION_SLUG,
  EMPTY_CALEFACCION_PAYLOAD,
  buildCalefaccionReviewSections,
  habitadaFromViviendaCalefaccion,
  mergeCalefaccionDraftAnswers,
  toCalefaccionDraftAnswers,
  type AlcanceCalefaccionPayload,
  type CalefaccionViviendaHabitada,
} from '@/lib/alcance-calefaccion';
import { filterMunicipioSuggestions } from '@/lib/alcance-shared';

const STEPS = ['Sistema', 'Escala', 'Documentos', 'Contacto'] as const;

const SISTEMA: AlcanceSelectOption[] = [
  { value: 'radiadores', label: 'Radiadores' },
  { value: 'suelo-radiante', label: 'Suelo radiante' },
  { value: 'aerotermia', label: 'Aerotermia' },
  { value: 'splits', label: 'Splits' },
  { value: 'combinado', label: 'Combinado' },
  { value: 'asesorar', label: 'Asesorarme' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const USO: AlcanceSelectOption[] = [
  { value: 'solo-calor', label: 'Solo calor' },
  { value: 'calor-frio', label: 'Calor y frío' },
  { value: 'solo-frio', label: 'Solo frío' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const INST_PREVIA: AlcanceSelectOption[] = [
  { value: 'no', label: 'No hay' },
  { value: 'radiadores', label: 'Radiadores' },
  { value: 'splits', label: 'Splits' },
  { value: 'mixta', label: 'Mixta' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const RETIRADA: AlcanceSelectOption[] = [
  { value: 'no-aplica', label: 'No aplica' },
  { value: 'dejar', label: 'Dejar' },
  { value: 'retirar', label: 'Retirar' },
  { value: 'reutilizar-parcial', label: 'Reutilizar parcial' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ALCANCE: AlcanceSelectOption[] = [
  { value: 'vivienda', label: 'Vivienda completa' },
  { value: 'varias-estancias', label: 'Varias estancias' },
  { value: 'una-zona', label: 'Una zona' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const MATERIALES: AlcanceSelectOption[] = [
  { value: 'reformix', label: 'Reformix' },
  { value: 'cliente', label: 'Cliente' },
  { value: 'mixto', label: 'Mixto' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const METROS: AlcanceSelectOption[] = [
  { value: 'hasta-70', label: 'Hasta 70 m²' },
  { value: '70-100', label: '70–100 m²' },
  { value: '100-140', label: '100–140 m²' },
  { value: 'mas-140', label: 'Más de 140 m²' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const TIPO: AlcanceSelectOption[] = [
  { value: 'piso', label: 'Piso' },
  { value: 'casa', label: 'Casa' },
  { value: 'local', label: 'Local' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const UE: AlcanceSelectOption[] = [
  { value: 'ya-hay', label: 'Ya hay unidad exterior' },
  { value: 'nueva-ok', label: 'Nueva, OK comunidad' },
  { value: 'dudas-comunidad', label: 'Dudas con comunidad' },
  { value: 'no-aplica', label: 'No aplica' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcanceCalefaccionForm() {
  const shell = useAlcanceFormShell<AlcanceCalefaccionPayload>({
    slug: CALEFACCION_SLUG,
    serviceDim: 'alcance-calefaccion-climatizacion',
    empty: EMPTY_CALEFACCION_PAYLOAD,
    mergeDraft: mergeCalefaccionDraftAnswers,
    toDraft: toCalefaccionDraftAnswers,
    validateContactStep: validateAlcanceContactStep,
  });

  const withHabitada = (): AlcanceCalefaccionPayload => ({
    ...shell.data,
    habitada:
      shell.data.habitada ||
      habitadaFromViviendaCalefaccion(shell.data.viviendaHabitada),
  });

  const validateStep = (index: number): string | null => {
    const data = withHabitada();
    if (index === 0) {
      if (!data.sistema || !data.uso || !data.instalacionPrevia || !data.retiradaPrevia || !data.alcance || !data.materiales) {
        return 'Completa el sistema y el alcance.';
      }
      const obraErr = validateAlcanceObraStepFields(data);
      if (obraErr) return obraErr;
    }
    if (index === 1) {
      if (!data.metros || !data.viviendaHabitada || !data.tipoInmueble || !data.ueFachada) {
        return 'Completa escala y acceso UE.';
      }
    }
    if (index === shell.contactStep) return shell.validateContactFields();
    return null;
  };

  if (shell.submitStatus.type === 'success') {
    return <AlcanceSuccessPanel message={shell.submitStatus.message} />;
  }

  const municipioMatches = filterMunicipioSuggestions(shell.data.municipio);
  const municipioListId = municipioMatches.length > 0 ? 'alcance-calefaccion-municipio' : undefined;

  return (
    <form onSubmit={(e) => shell.handleSubmit(e, validateStep)} className="space-y-6">
      {shell.draftRestored && <AlcanceDraftBanner onDismiss={() => shell.setDraftRestored(false)} />}
      <AlcanceStepProgress step={shell.step} steps={STEPS} />
      {shell.step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField label="Sistema" required value={shell.data.sistema} options={SISTEMA} onChange={(v) => shell.patch({ sistema: v as AlcanceCalefaccionPayload['sistema'] })} />
          <AlcanceSelectField label="Uso" required value={shell.data.uso} options={USO} onChange={(v) => shell.patch({ uso: v as AlcanceCalefaccionPayload['uso'] })} />
          <AlcanceSelectField label="Instalación actual" required value={shell.data.instalacionPrevia} options={INST_PREVIA} onChange={(v) => shell.patch({ instalacionPrevia: v as AlcanceCalefaccionPayload['instalacionPrevia'] })} />
          <AlcanceSelectField label="¿Qué hacer con lo actual?" required value={shell.data.retiradaPrevia} options={RETIRADA} onChange={(v) => shell.patch({ retiradaPrevia: v as AlcanceCalefaccionPayload['retiradaPrevia'] })} />
          <AlcanceSelectField label="Alcance" required value={shell.data.alcance} options={ALCANCE} onChange={(v) => shell.patch({ alcance: v as AlcanceCalefaccionPayload['alcance'] })} />
          <AlcanceSelectField label="¿Quién aporta equipos?" required value={shell.data.materiales} options={MATERIALES} onChange={(v) => shell.patch({ materiales: v as AlcanceCalefaccionPayload['materiales'] })} />
          <AlcanceObraCoreFields direccion={shell.data.direccion} codigoPostal={shell.data.codigoPostal} municipio={shell.data.municipio} urgencia={shell.data.urgencia} horario={shell.data.horario} habitada={shell.data.habitada} municipioListId={municipioListId} municipioMatches={municipioMatches} onPatch={(p) => shell.patch(p as Partial<AlcanceCalefaccionPayload>)} />
        </div>
      )}
      {shell.step === 1 && (
        <div className="space-y-5">
          <AlcanceSelectField label="m² aprox." required value={shell.data.metros} options={METROS} onChange={(v) => shell.patch({ metros: v as AlcanceCalefaccionPayload['metros'] })} />
          <AlcanceSelectField label="¿Se vive en casa?" required value={shell.data.viviendaHabitada} options={VIVIENDA_HABITADA_OPTIONS} onChange={(v) => shell.patch({ viviendaHabitada: v as CalefaccionViviendaHabitada, habitada: shell.data.habitada || habitadaFromViviendaCalefaccion(v as CalefaccionViviendaHabitada) })} />
          <AlcanceSelectField label="Inmueble" required value={shell.data.tipoInmueble} options={TIPO} onChange={(v) => shell.patch({ tipoInmueble: v as AlcanceCalefaccionPayload['tipoInmueble'] })} />
          <AlcanceSelectField label="Unidad exterior en fachada/terrado" required value={shell.data.ueFachada} options={UE} onChange={(v) => shell.patch({ ueFachada: v as AlcanceCalefaccionPayload['ueFachada'] })} />
          <div>
            <AlcanceFieldLabel>¿Algo crítico (comunidad, plazos)?</AlcanceFieldLabel>
            <textarea className={alcanceInputClass} rows={3} maxLength={400} value={shell.data.notas || ''} onChange={(e) => shell.patch({ notas: e.target.value.slice(0, 400) })} />
          </div>
        </div>
      )}
      {shell.step === 2 && <AlcanceDocsStep hint="Fotos de radiadores, splits o sitio de la UE." files={shell.files} fileError={shell.fileError} fileInputRef={shell.fileInputRef} onFilesSelected={shell.onFilesSelected} onRemove={(i) => shell.setFiles((prev) => prev.filter((_, idx) => idx !== i))} />}
      {shell.step === 3 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks serviceLabel={CALEFACCION_SERVICE_LABEL} sections={buildCalefaccionReviewSections(withHabitada(), shell.files.map((f) => f.name))} onEditStep={(s) => shell.setStep(s)} />
          <AlcanceContactStep nombre={shell.data.nombre} apellidos={shell.data.apellidos} phone={shell.data.phone} email={shell.data.email} privacyConsent={shell.privacyConsent} privacyId="alcance-calefaccion-privacy" privacyText="y consiento el tratamiento de estos datos para preparar un presupuesto de calefacción y climatización." turnstileSiteKey={shell.turnstileSiteKey} turnstileRef={shell.turnstileRef} turnstileError={shell.turnstileError} onPatch={(p) => shell.patch(p)} onPrivacyChange={shell.setPrivacyConsent} onMarkStarted={shell.markStarted} />
        </div>
      )}
      {shell.stepError && <p className="text-sm text-red-600">{shell.stepError}</p>}
      {shell.submitStatus.type === 'error' && <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">{shell.submitStatus.message}</div>}
      <AlcanceNavButtons step={shell.step} lastStep={STEPS.length - 1} isSubmitting={shell.isSubmitting} onBack={shell.goBack} onNext={() => shell.goNext(validateStep)} />
    </form>
  );
}