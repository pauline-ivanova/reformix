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
  CARPINTERIA_SERVICE_LABEL,
  CARPINTERIA_SLUG,
  EMPTY_CARPINTERIA_PAYLOAD,
  buildCarpinteriaReviewSections,
  habitadaFromViviendaCarpinteria,
  mergeCarpinteriaDraftAnswers,
  needsCarpinteriaTamanoValor,
  showsCarpinteriaNumPuertas,
  showsCarpinteriaParquetDetalle,
  toCarpinteriaDraftAnswers,
  type AlcanceCarpinteriaPayload,
  type CarpinteriaViviendaHabitada,
} from '@/lib/alcance-carpinteria';
import { filterMunicipioSuggestions } from '@/lib/alcance-shared';

const STEPS = ['Trabajo', 'Escala', 'Documentos', 'Contacto'] as const;

const TRABAJO: AlcanceSelectOption[] = [
  { value: 'puertas', label: 'Puertas' },
  { value: 'parquet', label: 'Parquet / suelo madera' },
  { value: 'armarios', label: 'Armarios' },
  { value: 'a-medida', label: 'Mobiliario a medida' },
  { value: 'varios', label: 'Varios' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const APORTE: AlcanceSelectOption[] = [
  { value: 'cliente', label: 'Cliente' },
  { value: 'reformix', label: 'Reformix' },
  { value: 'mixto', label: 'Mixto' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const RETIRADA: AlcanceSelectOption[] = [
  { value: 'no-aplica', label: 'No aplica' },
  { value: 'retirar', label: 'Retirar' },
  { value: 'retirar-y-desescombro', label: 'Retirar y desescombro' },
  { value: 'dejar', label: 'Dejar' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const PARQUET: AlcanceSelectOption[] = [
  { value: 'laminado', label: 'Laminado' },
  { value: 'madera', label: 'Madera' },
  { value: 'con-rodapie', label: 'Con rodapié' },
  { value: 'no-aplica', label: 'No aplica' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const PUERTAS: AlcanceSelectOption[] = [
  { value: '1-3', label: '1–3' },
  { value: '4-8', label: '4–8' },
  { value: 'mas-8', label: 'Más de 8' },
  { value: 'no-aplica', label: 'No aplica' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const TAMANO: AlcanceSelectOption[] = [
  { value: 'm2-aprox', label: 'm² aproximados' },
  { value: 'no-aplica', label: 'No aplica' },
  { value: 'adjunto', label: 'Adjunto plano / croquis' },
  { value: 'medir-visita', label: 'Medir en visita' },
];

export default function AlcanceCarpinteriaForm() {
  const shell = useAlcanceFormShell<AlcanceCarpinteriaPayload>({
    slug: CARPINTERIA_SLUG,
    serviceDim: 'alcance-carpinteria',
    empty: EMPTY_CARPINTERIA_PAYLOAD,
    mergeDraft: mergeCarpinteriaDraftAnswers,
    toDraft: toCarpinteriaDraftAnswers,
    validateContactStep: validateAlcanceContactStep,
  });

  const withHabitada = (): AlcanceCarpinteriaPayload => ({
    ...shell.data,
    habitada: shell.data.habitada || habitadaFromViviendaCarpinteria(shell.data.viviendaHabitada),
  });

  const validateStep = (index: number): string | null => {
    const data = withHabitada();
    if (index === 0) {
      if (!data.trabajoTipo || !data.aporte || !data.retirada) return 'Completa el tipo de carpintería.';
      const obraErr = validateAlcanceObraStepFields(data);
      if (obraErr) return obraErr;
    }
    if (index === 1) {
      if (!data.tamanoModo || !data.viviendaHabitada || !data.ascensor) return 'Completa escala y condiciones de obra.';
      if (needsCarpinteriaTamanoValor(data.tamanoModo) && !data.tamanoValor?.trim()) return 'Indica los m² aproximados.';
    }
    if (index === shell.contactStep) return shell.validateContactFields();
    return null;
  };

  if (shell.submitStatus.type === 'success') return <AlcanceSuccessPanel message={shell.submitStatus.message} />;

  const municipioMatches = filterMunicipioSuggestions(shell.data.municipio);
  const municipioListId = municipioMatches.length > 0 ? 'alcance-carpinteria-municipio' : undefined;

  return (
    <form onSubmit={(e) => shell.handleSubmit(e, validateStep)} className="space-y-6">
      {shell.draftRestored && <AlcanceDraftBanner onDismiss={() => shell.setDraftRestored(false)} />}
      <AlcanceStepProgress step={shell.step} steps={STEPS} />
      {shell.step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField label="¿Qué carpintería?" required value={shell.data.trabajoTipo} options={TRABAJO} onChange={(v) => shell.patch({ trabajoTipo: v as AlcanceCarpinteriaPayload['trabajoTipo'] })} />
          <AlcanceSelectField label="¿Quién aporta el material?" required value={shell.data.aporte} options={APORTE} onChange={(v) => shell.patch({ aporte: v as AlcanceCarpinteriaPayload['aporte'] })} />
          <AlcanceSelectField label="Lo antiguo" required value={shell.data.retirada} options={RETIRADA} onChange={(v) => shell.patch({ retirada: v as AlcanceCarpinteriaPayload['retirada'] })} />
          {showsCarpinteriaParquetDetalle(shell.data.trabajoTipo) && (
            <AlcanceSelectField label="Detalle parquet / suelo" value={shell.data.parquetDetalle} options={PARQUET} onChange={(v) => shell.patch({ parquetDetalle: v as AlcanceCarpinteriaPayload['parquetDetalle'] })} />
          )}
          {showsCarpinteriaNumPuertas(shell.data.trabajoTipo) && (
            <AlcanceSelectField label="Nº puertas aprox." value={shell.data.numPuertas} options={PUERTAS} onChange={(v) => shell.patch({ numPuertas: v as AlcanceCarpinteriaPayload['numPuertas'] })} />
          )}
          <AlcanceObraCoreFields direccion={shell.data.direccion} codigoPostal={shell.data.codigoPostal} municipio={shell.data.municipio} urgencia={shell.data.urgencia} horario={shell.data.horario} habitada={shell.data.habitada} municipioListId={municipioListId} municipioMatches={municipioMatches} onPatch={(p) => shell.patch(p as Partial<AlcanceCarpinteriaPayload>)} />
        </div>
      )}
      {shell.step === 1 && (
        <div className="space-y-5">
          <AlcanceSelectField label="Escala de suelo (si aplica)" required value={shell.data.tamanoModo} options={TAMANO} onChange={(v) => shell.patch({ tamanoModo: v as AlcanceCarpinteriaPayload['tamanoModo'] })} />
          {needsCarpinteriaTamanoValor(shell.data.tamanoModo) && (
            <div>
              <AlcanceFieldLabel required>m² aproximados</AlcanceFieldLabel>
              <input className={alcanceInputClass} value={shell.data.tamanoValor || ''} onChange={(e) => shell.patch({ tamanoValor: e.target.value })} />
            </div>
          )}
          <AlcanceSelectField label="¿Se vive en casa?" required value={shell.data.viviendaHabitada} options={VIVIENDA_HABITADA_OPTIONS} onChange={(v) => shell.patch({ viviendaHabitada: v as CarpinteriaViviendaHabitada, habitada: shell.data.habitada || habitadaFromViviendaCarpinteria(v as CarpinteriaViviendaHabitada) })} />
          <AlcanceSelectField label="¿Ascensor?" required value={shell.data.ascensor} options={SI_NO_SE_OPTIONS} onChange={(v) => shell.patch({ ascensor: v as AlcanceCarpinteriaPayload['ascensor'] })} />
          <div>
            <AlcanceFieldLabel>Notas</AlcanceFieldLabel>
            <textarea className={alcanceInputClass} rows={3} maxLength={400} value={shell.data.notas || ''} onChange={(e) => shell.patch({ notas: e.target.value.slice(0, 400) })} />
          </div>
        </div>
      )}
      {shell.step === 2 && <AlcanceDocsStep hint="Fotos de puertas, parquet o armarios." files={shell.files} fileError={shell.fileError} fileInputRef={shell.fileInputRef} onFilesSelected={shell.onFilesSelected} onRemove={(i) => shell.setFiles((prev) => prev.filter((_, idx) => idx !== i))} />}
      {shell.step === 3 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks serviceLabel={CARPINTERIA_SERVICE_LABEL} sections={buildCarpinteriaReviewSections(withHabitada(), shell.files.map((f) => f.name))} onEditStep={(s) => shell.setStep(s)} />
          <AlcanceContactStep nombre={shell.data.nombre} apellidos={shell.data.apellidos} phone={shell.data.phone} email={shell.data.email} privacyConsent={shell.privacyConsent} privacyId="alcance-carpinteria-privacy" privacyText="y consiento el tratamiento de estos datos para preparar un presupuesto de carpintería." turnstileSiteKey={shell.turnstileSiteKey} turnstileRef={shell.turnstileRef} turnstileError={shell.turnstileError} onPatch={(p) => shell.patch(p)} onPrivacyChange={shell.setPrivacyConsent} onMarkStarted={shell.markStarted} />
        </div>
      )}
      {shell.stepError && <p className="text-sm text-red-600">{shell.stepError}</p>}
      {shell.submitStatus.type === 'error' && <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">{shell.submitStatus.message}</div>}
      <AlcanceNavButtons step={shell.step} lastStep={STEPS.length - 1} isSubmitting={shell.isSubmitting} onBack={shell.goBack} onNext={() => shell.goNext(validateStep)} />
    </form>
  );
}