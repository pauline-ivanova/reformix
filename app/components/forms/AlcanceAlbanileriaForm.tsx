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
  ALBANILERIA_SERVICE_LABEL,
  ALBANILERIA_SLUG,
  EMPTY_ALBANILERIA_PAYLOAD,
  buildAlbanileriaReviewSections,
  habitadaFromViviendaAlbanileria,
  mergeAlbanileriaDraftAnswers,
  needsAlbanileriaTamanoValor,
  toAlbanileriaDraftAnswers,
  type AlcanceAlbanileriaPayload,
  type AlbanileriaViviendaHabitada,
} from '@/lib/alcance-albanileria';
import { filterMunicipioSuggestions } from '@/lib/alcance-shared';

const STEPS = ['Trabajo', 'Escala', 'Documentos', 'Contacto'] as const;

const TRABAJO: AlcanceSelectOption[] = [
  { value: 'tabiques', label: 'Tabiques' },
  { value: 'abrir-hueco', label: 'Abrir hueco' },
  { value: 'derribo', label: 'Derribo' },
  { value: 'nivelacion', label: 'Nivelación' },
  { value: 'revestir', label: 'Revestir' },
  { value: 'varios', label: 'Varios' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const RESIDUOS: AlcanceSelectOption[] = [
  { value: 'con-desescombro', label: 'Con desescombro' },
  { value: 'cliente-gestiona', label: 'Cliente gestiona' },
  { value: 'ya-retirado', label: 'Ya retirado' },
  { value: 'no-aplica', label: 'No aplica' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const OFICIOS: AlcanceSelectOption[] = [
  { value: 'ninguno', label: 'Ninguno' },
  { value: 'fontaneria', label: 'Fontanería' },
  { value: 'electricidad', label: 'Electricidad' },
  { value: 'ambos', label: 'Ambos' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ESTRUCTURA: AlcanceSelectOption[] = [
  { value: 'no', label: 'No' },
  { value: 'posible', label: 'Posible muro de carga' },
  { value: 'si-confirmado', label: 'Sí, confirmado' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const MATERIALES: AlcanceSelectOption[] = [
  { value: 'reformix', label: 'Reformix' },
  { value: 'cliente', label: 'Cliente' },
  { value: 'mixto', label: 'Mixto' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const TAMANO: AlcanceSelectOption[] = [
  { value: 'm2-aprox', label: 'm² aproximados' },
  { value: 'metros-lineales', label: 'Metros lineales' },
  { value: 'adjunto', label: 'Adjunto plano / croquis' },
  { value: 'medir-visita', label: 'Medir en visita' },
];

export default function AlcanceAlbanileriaForm() {
  const shell = useAlcanceFormShell<AlcanceAlbanileriaPayload>({
    slug: ALBANILERIA_SLUG,
    serviceDim: 'alcance-albanileria',
    empty: EMPTY_ALBANILERIA_PAYLOAD,
    mergeDraft: mergeAlbanileriaDraftAnswers,
    toDraft: toAlbanileriaDraftAnswers,
    validateContactStep: validateAlcanceContactStep,
  });

  const withHabitada = (): AlcanceAlbanileriaPayload => ({
    ...shell.data,
    habitada: shell.data.habitada || habitadaFromViviendaAlbanileria(shell.data.viviendaHabitada),
  });

  const validateStep = (index: number): string | null => {
    const data = withHabitada();
    if (index === 0) {
      if (!data.trabajoTipo || !data.residuos || !data.oficios || !data.estructura || !data.materiales) return 'Completa el trabajo de albañilería.';
      const obraErr = validateAlcanceObraStepFields(data);
      if (obraErr) return obraErr;
    }
    if (index === 1) {
      if (!data.tamanoModo || !data.viviendaHabitada || !data.ascensor) return 'Completa escala y condiciones de obra.';
      if (needsAlbanileriaTamanoValor(data.tamanoModo) && !data.tamanoValor?.trim()) return 'Indica el valor aproximado.';
    }
    if (index === shell.contactStep) return shell.validateContactFields();
    return null;
  };

  if (shell.submitStatus.type === 'success') return <AlcanceSuccessPanel message={shell.submitStatus.message} />;

  const municipioMatches = filterMunicipioSuggestions(shell.data.municipio);
  const municipioListId = municipioMatches.length > 0 ? 'alcance-albanileria-municipio' : undefined;
  const tamanoLabel = shell.data.tamanoModo === 'metros-lineales' ? 'Metros lineales aprox.' : 'm² aproximados';

  return (
    <form onSubmit={(e) => shell.handleSubmit(e, validateStep)} className="space-y-6">
      {shell.draftRestored && <AlcanceDraftBanner onDismiss={() => shell.setDraftRestored(false)} />}
      <AlcanceStepProgress step={shell.step} steps={STEPS} />
      {shell.step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField label="¿Qué albañilería?" required value={shell.data.trabajoTipo} options={TRABAJO} onChange={(v) => shell.patch({ trabajoTipo: v as AlcanceAlbanileriaPayload['trabajoTipo'] })} />
          <AlcanceSelectField label="Residuos / desescombro" required value={shell.data.residuos} options={RESIDUOS} onChange={(v) => shell.patch({ residuos: v as AlcanceAlbanileriaPayload['residuos'] })} />
          <AlcanceSelectField label="Coordinación con otros oficios" required value={shell.data.oficios} options={OFICIOS} onChange={(v) => shell.patch({ oficios: v as AlcanceAlbanileriaPayload['oficios'] })} />
          <AlcanceSelectField label="¿Afecta muro de carga / estructura?" required value={shell.data.estructura} options={ESTRUCTURA} onChange={(v) => shell.patch({ estructura: v as AlcanceAlbanileriaPayload['estructura'] })} />
          <AlcanceSelectField label="¿Quién aporta materiales?" required value={shell.data.materiales} options={MATERIALES} onChange={(v) => shell.patch({ materiales: v as AlcanceAlbanileriaPayload['materiales'] })} />
          <AlcanceObraCoreFields direccion={shell.data.direccion} codigoPostal={shell.data.codigoPostal} municipio={shell.data.municipio} urgencia={shell.data.urgencia} horario={shell.data.horario} habitada={shell.data.habitada} municipioListId={municipioListId} municipioMatches={municipioMatches} onPatch={(p) => shell.patch(p as Partial<AlcanceAlbanileriaPayload>)} />
        </div>
      )}
      {shell.step === 1 && (
        <div className="space-y-5">
          <AlcanceSelectField label="¿Cómo conocéis el tamaño?" required value={shell.data.tamanoModo} options={TAMANO} onChange={(v) => shell.patch({ tamanoModo: v as AlcanceAlbanileriaPayload['tamanoModo'] })} />
          {needsAlbanileriaTamanoValor(shell.data.tamanoModo) && (
            <div>
              <AlcanceFieldLabel required>{tamanoLabel}</AlcanceFieldLabel>
              <input className={alcanceInputClass} value={shell.data.tamanoValor || ''} onChange={(e) => shell.patch({ tamanoValor: e.target.value })} />
            </div>
          )}
          <AlcanceSelectField label="¿Se vive en casa?" required value={shell.data.viviendaHabitada} options={VIVIENDA_HABITADA_OPTIONS} onChange={(v) => shell.patch({ viviendaHabitada: v as AlbanileriaViviendaHabitada, habitada: shell.data.habitada || habitadaFromViviendaAlbanileria(v as AlbanileriaViviendaHabitada) })} />
          <AlcanceSelectField label="¿Ascensor para escombros?" required value={shell.data.ascensor} options={SI_NO_SE_OPTIONS} onChange={(v) => shell.patch({ ascensor: v as AlcanceAlbanileriaPayload['ascensor'] })} />
          <div>
            <AlcanceFieldLabel>¿Algo crítico (vecinos, plazos, obra abierta)?</AlcanceFieldLabel>
            <textarea className={alcanceInputClass} rows={3} maxLength={400} value={shell.data.notas || ''} onChange={(e) => shell.patch({ notas: e.target.value.slice(0, 400) })} />
          </div>
        </div>
      )}
      {shell.step === 2 && <AlcanceDocsStep hint="Fotos de la zona de obra; plano si hay." files={shell.files} fileError={shell.fileError} fileInputRef={shell.fileInputRef} onFilesSelected={shell.onFilesSelected} onRemove={(i) => shell.setFiles((prev) => prev.filter((_, idx) => idx !== i))} />}
      {shell.step === 3 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks serviceLabel={ALBANILERIA_SERVICE_LABEL} sections={buildAlbanileriaReviewSections(withHabitada(), shell.files.map((f) => f.name))} onEditStep={(s) => shell.setStep(s)} />
          <AlcanceContactStep nombre={shell.data.nombre} apellidos={shell.data.apellidos} phone={shell.data.phone} email={shell.data.email} privacyConsent={shell.privacyConsent} privacyId="alcance-albanileria-privacy" privacyText="y consiento el tratamiento de estos datos para preparar un presupuesto de albañilería." turnstileSiteKey={shell.turnstileSiteKey} turnstileRef={shell.turnstileRef} turnstileError={shell.turnstileError} onPatch={(p) => shell.patch(p)} onPrivacyChange={shell.setPrivacyConsent} onMarkStarted={shell.markStarted} />
        </div>
      )}
      {shell.stepError && <p className="text-sm text-red-600">{shell.stepError}</p>}
      {shell.submitStatus.type === 'error' && <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">{shell.submitStatus.message}</div>}
      <AlcanceNavButtons step={shell.step} lastStep={STEPS.length - 1} isSubmitting={shell.isSubmitting} onBack={shell.goBack} onNext={() => shell.goNext(validateStep)} />
    </form>
  );
}