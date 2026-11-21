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
  EMPTY_INTERIORISMO_PAYLOAD,
  INTERIORISMO_SERVICE_LABEL,
  INTERIORISMO_SLUG,
  buildInteriorismoReviewSections,
  habitadaForInteriorismo,
  mergeInteriorismoDraftAnswers,
  toInteriorismoDraftAnswers,
  type AlcanceInteriorismoPayload,
} from '@/lib/alcance-interiorismo';
import { filterMunicipioSuggestions } from '@/lib/alcance-shared';

const STEPS = ['Colaboración', 'Proyecto', 'Documentos', 'Contacto'] as const;

const ROL: AlcanceSelectOption[] = [
  { value: 'ejecucion-fiel', label: 'Ejecución fiel de proyecto' },
  { value: 'coordinacion-obra', label: 'Coordinación de obra' },
  { value: 'llave-en-mano', label: 'Llave en mano con estudio' },
  { value: 'otro', label: 'Otro' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ALCANCE_OBRA: AlcanceSelectOption[] = [
  { value: 'integral', label: 'Integral' },
  { value: 'parcial', label: 'Parcial' },
  { value: 'solo-acabados', label: 'Solo acabados' },
  { value: 'solo-oficios', label: 'Solo oficios' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const MARCA: AlcanceSelectOption[] = [
  { value: 'si-total', label: 'Sí, total' },
  { value: 'parcial', label: 'Parcial' },
  { value: 'no', label: 'No' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const MATERIALES: AlcanceSelectOption[] = [
  { value: 'estudio-define', label: 'Define el estudio' },
  { value: 'reformix-propone', label: 'Reformix propone' },
  { value: 'mixto', label: 'Mixto' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const COMUNIDAD: AlcanceSelectOption[] = [
  { value: 'gestiona-reformix', label: 'Gestiona Reformix' },
  { value: 'gestiona-estudio', label: 'Gestiona el estudio' },
  { value: 'gestiona-cliente', label: 'Gestiona el cliente' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const METROS: AlcanceSelectOption[] = [
  { value: 'hasta-80', label: 'Hasta 80 m²' },
  { value: '80-120', label: '80–120 m²' },
  { value: '120-200', label: '120–200 m²' },
  { value: 'mas-200', label: 'Más de 200 m²' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const DOCS: AlcanceSelectOption[] = [
  { value: 'si-adjunto', label: 'Sí, adjunto' },
  { value: 'en-curso', label: 'En curso' },
  { value: 'no', label: 'No' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const PLAZO: AlcanceSelectOption[] = [
  { value: 'cerrado-con-penalizacion', label: 'Cerrado con penalización' },
  { value: 'cerrado-flexible', label: 'Cerrado flexible' },
  { value: 'abierto', label: 'Abierto' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const TIPO_LOCAL: AlcanceSelectOption[] = [
  { value: 'vivienda', label: 'Vivienda' },
  { value: 'oficina', label: 'Oficina' },
  { value: 'comercial', label: 'Comercial' },
  { value: 'otro', label: 'Otro' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcanceInteriorismoForm() {
  const shell = useAlcanceFormShell<AlcanceInteriorismoPayload>({
    slug: INTERIORISMO_SLUG,
    serviceDim: 'alcance-interiorismo-colaboracion',
    empty: EMPTY_INTERIORISMO_PAYLOAD,
    mergeDraft: mergeInteriorismoDraftAnswers,
    toDraft: toInteriorismoDraftAnswers,
    validateContactStep: validateAlcanceContactStep,
  });

  const withHabitada = (): AlcanceInteriorismoPayload => ({
    ...shell.data,
    habitada: habitadaForInteriorismo(shell.data),
  });

  const validateStep = (index: number): string | null => {
    const data = withHabitada();
    if (index === 0) {
      if (!data.rol || !data.alcanceObra || !data.marcaBlanca || !data.materiales || !data.comunidad) {
        return 'Completa el modelo de colaboración.';
      }
      const obraErr = validateAlcanceObraStepFields(data);
      if (obraErr) return obraErr;
    }
    if (index === 1) {
      if (!data.metros || !data.docs || !data.plazo || !data.tipoLocal) {
        return 'Completa escala y proyecto.';
      }
    }
    if (index === shell.contactStep) return shell.validateContactFields();
    return null;
  };

  if (shell.submitStatus.type === 'success') {
    return <AlcanceSuccessPanel message={shell.submitStatus.message} />;
  }

  const municipioMatches = filterMunicipioSuggestions(shell.data.municipio);
  const municipioListId = municipioMatches.length > 0 ? 'alcance-interiorismo-municipio' : undefined;

  return (
    <form onSubmit={(e) => shell.handleSubmit(e, validateStep)} className="space-y-6">
      {shell.draftRestored && <AlcanceDraftBanner onDismiss={() => shell.setDraftRestored(false)} />}
      <AlcanceStepProgress step={shell.step} steps={STEPS} />

      {shell.step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField label="¿Qué rol buscáis de Reformix?" required value={shell.data.rol} options={ROL} onChange={(v) => shell.patch({ rol: v as AlcanceInteriorismoPayload['rol'] })} />
          <AlcanceSelectField label="Alcance de obra" required value={shell.data.alcanceObra} options={ALCANCE_OBRA} onChange={(v) => shell.patch({ alcanceObra: v as AlcanceInteriorismoPayload['alcanceObra'] })} />
          <AlcanceSelectField label="Marca blanca" required value={shell.data.marcaBlanca} options={MARCA} onChange={(v) => shell.patch({ marcaBlanca: v as AlcanceInteriorismoPayload['marcaBlanca'] })} />
          <AlcanceSelectField label="Materiales y acabados" required value={shell.data.materiales} options={MATERIALES} onChange={(v) => shell.patch({ materiales: v as AlcanceInteriorismoPayload['materiales'] })} />
          <AlcanceSelectField label="Gestión de comunidad" required value={shell.data.comunidad} options={COMUNIDAD} onChange={(v) => shell.patch({ comunidad: v as AlcanceInteriorismoPayload['comunidad'] })} />
          <AlcanceObraCoreFields direccion={shell.data.direccion} codigoPostal={shell.data.codigoPostal} municipio={shell.data.municipio} urgencia={shell.data.urgencia} horario={shell.data.horario} habitada={shell.data.habitada || habitadaForInteriorismo(shell.data)} municipioListId={municipioListId} municipioMatches={municipioMatches} onPatch={(p) => shell.patch(p as Partial<AlcanceInteriorismoPayload>)} />
        </div>
      )}

      {shell.step === 1 && (
        <div className="space-y-5">
          <AlcanceSelectField label="Metros aproximados" required value={shell.data.metros} options={METROS} onChange={(v) => shell.patch({ metros: v as AlcanceInteriorismoPayload['metros'] })} />
          <AlcanceSelectField label="Documentación de proyecto" required value={shell.data.docs} options={DOCS} onChange={(v) => shell.patch({ docs: v as AlcanceInteriorismoPayload['docs'] })} />
          <AlcanceSelectField label="Plazo contractual" required value={shell.data.plazo} options={PLAZO} onChange={(v) => shell.patch({ plazo: v as AlcanceInteriorismoPayload['plazo'] })} />
          <AlcanceSelectField label="Tipo de local" required value={shell.data.tipoLocal} onChange={(v) => shell.patch({ tipoLocal: v as AlcanceInteriorismoPayload['tipoLocal'], habitada: shell.data.habitada || habitadaForInteriorismo({ ...shell.data, tipoLocal: v as AlcanceInteriorismoPayload['tipoLocal'] }) })} options={TIPO_LOCAL} />
          <div>
            <AlcanceFieldLabel>Brief operativo</AlcanceFieldLabel>
            <textarea className={alcanceInputClass} rows={3} maxLength={400} value={shell.data.notas || ''} onChange={(e) => shell.patch({ notas: e.target.value.slice(0, 400) })} />
          </div>
        </div>
      )}

      {shell.step === 2 && (
        <AlcanceDocsStep hint="Memoria, planos o imágenes de referencia del estudio." files={shell.files} fileError={shell.fileError} fileInputRef={shell.fileInputRef} onFilesSelected={shell.onFilesSelected} onRemove={(i) => shell.setFiles((prev) => prev.filter((_, idx) => idx !== i))} />
      )}

      {shell.step === 3 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks serviceLabel={INTERIORISMO_SERVICE_LABEL} sections={buildInteriorismoReviewSections(withHabitada(), shell.files.map((f) => f.name))} onEditStep={(s) => shell.setStep(s)} />
          <AlcanceContactStep nombre={shell.data.nombre} apellidos={shell.data.apellidos} phone={shell.data.phone} email={shell.data.email} privacyConsent={shell.privacyConsent} privacyId="alcance-interiorismo-privacy" privacyText="y consiento el tratamiento de estos datos para preparar una propuesta de colaboración en interiorismo." turnstileSiteKey={shell.turnstileSiteKey} turnstileRef={shell.turnstileRef} turnstileError={shell.turnstileError} onPatch={(p) => shell.patch(p)} onPrivacyChange={shell.setPrivacyConsent} onMarkStarted={shell.markStarted} />
        </div>
      )}

      {shell.stepError && <p className="text-sm text-red-600">{shell.stepError}</p>}
      {shell.submitStatus.type === 'error' && <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">{shell.submitStatus.message}</div>}
      <AlcanceNavButtons step={shell.step} lastStep={STEPS.length - 1} isSubmitting={shell.isSubmitting} onBack={shell.goBack} onNext={() => shell.goNext(validateStep)} />
    </form>
  );
}