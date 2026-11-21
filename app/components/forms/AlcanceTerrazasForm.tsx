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
  EMPTY_TERRAZAS_PAYLOAD,
  TERRAZAS_SERVICE_LABEL,
  TERRAZAS_SLUG,
  buildTerrazasReviewSections,
  mergeTerrazasDraftAnswers,
  needsTamanoValor,
  toTerrazasDraftAnswers,
  type AlcanceTerrazasPayload,
  type TerrazasExtra,
} from '@/lib/alcance-terrazas';
import { filterMunicipioSuggestions } from '@/lib/alcance-shared';

const STEPS = ['Alcance', 'Medidas', 'Documentos', 'Contacto'] as const;

const TIPO_ESPACIO: AlcanceSelectOption[] = [
  { value: 'terraza', label: 'Terraza' },
  { value: 'balcon', label: 'Balcón' },
  { value: 'ambos', label: 'Ambos' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ALCANCE_TIPO: AlcanceSelectOption[] = [
  { value: 'integral', label: 'Integral' },
  { value: 'solo-impermeab', label: 'Solo impermeabilización' },
  { value: 'solo-suelo', label: 'Solo suelo' },
  { value: 'cerramiento-foco', label: 'Cerramiento como foco' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const IMPERMEAB: AlcanceSelectOption[] = [
  { value: 'necesaria', label: 'Necesaria' },
  { value: 'dudas-filtraciones', label: 'Dudas / filtraciones' },
  { value: 'ya-hecha', label: 'Ya hecha' },
  { value: 'no-necesaria', label: 'No necesaria' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const SUELO: AlcanceSelectOption[] = [
  { value: 'ceramica', label: 'Cerámica' },
  { value: 'composite', label: 'Composite / tarima exterior' },
  { value: 'cesped', label: 'Césped artificial' },
  { value: 'mantener', label: 'Mantener' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const EXTRAS: { value: TerrazasExtra; label: string }[] = [
  { value: 'barandilla', label: 'Barandilla' },
  { value: 'cerramiento', label: 'Cerramiento' },
  { value: 'punto-agua', label: 'Punto de agua' },
  { value: 'punto-luz', label: 'Punto de luz' },
  { value: 'toldo', label: 'Toldo' },
  { value: 'ninguno', label: 'Ninguno' },
];
const MATERIALES: AlcanceSelectOption[] = [
  { value: 'reformix', label: 'Reformix' },
  { value: 'cliente', label: 'Cliente' },
  { value: 'mixto', label: 'Mixto' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const TAMANO_MODO: AlcanceSelectOption[] = [
  { value: 'm2-aprox', label: 'm² aproximados' },
  { value: 'adjunto', label: 'Adjunto plano / croquis' },
  { value: 'medir-visita', label: 'Medir en visita' },
];
const ACCESO: AlcanceSelectOption[] = [
  { value: 'ascensor', label: 'Ascensor' },
  { value: 'solo-escalera', label: 'Solo escalera' },
  { value: 'grua-fachada', label: 'Grúa / fachada' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcanceTerrazasForm() {
  const shell = useAlcanceFormShell<AlcanceTerrazasPayload>({
    slug: TERRAZAS_SLUG,
    serviceDim: 'alcance-reformas-terrazas-balcones',
    empty: EMPTY_TERRAZAS_PAYLOAD,
    mergeDraft: mergeTerrazasDraftAnswers,
    toDraft: toTerrazasDraftAnswers,
    validateContactStep: validateAlcanceContactStep,
  });

  const toggleExtra = (value: TerrazasExtra) => {
    shell.markStarted();
    const { extras } = shell.data;
    if (value === 'ninguno') {
      shell.patch({ extras: ['ninguno'] });
      return;
    }
    const withoutNinguno = extras.filter((e) => e !== 'ninguno');
    shell.patch({
      extras: withoutNinguno.includes(value)
        ? withoutNinguno.filter((e) => e !== value)
        : [...withoutNinguno, value].slice(0, 6),
    });
  };

  const validateStep = (index: number): string | null => {
    const { data } = shell;
    if (index === 0) {
      if (!data.tipoEspacio || !data.alcanceTipo || !data.impermeab || !data.suelo || !data.materiales) {
        return 'Completa el alcance de la terraza o balcón.';
      }
      const obraErr = validateAlcanceObraStepFields(data);
      if (obraErr) return obraErr;
    }
    if (index === 1) {
      if (!data.tamanoModo || !data.acceso) {
        return 'Completa medidas y acceso.';
      }
      if (needsTamanoValor(data.tamanoModo) && !data.tamanoValor?.trim()) {
        return 'Indica los m² aproximados.';
      }
    }
    if (index === shell.contactStep) return shell.validateContactFields();
    return null;
  };

  if (shell.submitStatus.type === 'success') {
    return <AlcanceSuccessPanel message={shell.submitStatus.message} />;
  }

  const municipioMatches = filterMunicipioSuggestions(shell.data.municipio);
  const municipioListId = municipioMatches.length > 0 ? 'alcance-terrazas-municipio' : undefined;

  return (
    <form onSubmit={(e) => shell.handleSubmit(e, validateStep)} className="space-y-6">
      {shell.draftRestored && <AlcanceDraftBanner onDismiss={() => shell.setDraftRestored(false)} />}
      <AlcanceStepProgress step={shell.step} steps={STEPS} />

      {shell.step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField label="Espacio" required value={shell.data.tipoEspacio} options={TIPO_ESPACIO} onChange={(v) => shell.patch({ tipoEspacio: v as AlcanceTerrazasPayload['tipoEspacio'] })} />
          <AlcanceSelectField label="Tipo de reforma" required value={shell.data.alcanceTipo} options={ALCANCE_TIPO} onChange={(v) => shell.patch({ alcanceTipo: v as AlcanceTerrazasPayload['alcanceTipo'] })} />
          <AlcanceSelectField label="Impermeabilización" required value={shell.data.impermeab} options={IMPERMEAB} onChange={(v) => shell.patch({ impermeab: v as AlcanceTerrazasPayload['impermeab'] })} />
          <AlcanceSelectField label="Suelo" required value={shell.data.suelo} options={SUELO} onChange={(v) => shell.patch({ suelo: v as AlcanceTerrazasPayload['suelo'] })} />
          <div>
            <AlcanceFieldLabel>Extras</AlcanceFieldLabel>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {EXTRAS.map((opt) => (
                <label key={opt.value} className="flex items-center gap-2 border border-gray-200 rounded-md px-3 py-2 cursor-pointer">
                  <input type="checkbox" checked={shell.data.extras.includes(opt.value)} onChange={() => toggleExtra(opt.value)} />
                  <span className="text-sm">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
          <AlcanceSelectField label="Materiales" required value={shell.data.materiales} options={MATERIALES} onChange={(v) => shell.patch({ materiales: v as AlcanceTerrazasPayload['materiales'] })} />
          <AlcanceObraCoreFields direccion={shell.data.direccion} codigoPostal={shell.data.codigoPostal} municipio={shell.data.municipio} urgencia={shell.data.urgencia} horario={shell.data.horario} habitada={shell.data.habitada} municipioListId={municipioListId} municipioMatches={municipioMatches} onPatch={(p) => shell.patch(p as Partial<AlcanceTerrazasPayload>)} />
        </div>
      )}

      {shell.step === 1 && (
        <div className="space-y-5">
          <AlcanceSelectField label="¿Cómo estimáis el tamaño?" required value={shell.data.tamanoModo} options={TAMANO_MODO} onChange={(v) => shell.patch({ tamanoModo: v as AlcanceTerrazasPayload['tamanoModo'] })} />
          {needsTamanoValor(shell.data.tamanoModo) && (
            <div>
              <AlcanceFieldLabel required>m² aproximados</AlcanceFieldLabel>
              <input className={alcanceInputClass} value={shell.data.tamanoValor || ''} onChange={(e) => shell.patch({ tamanoValor: e.target.value })} />
            </div>
          )}
          <AlcanceSelectField label="Acceso de materiales" required value={shell.data.acceso} options={ACCESO} onChange={(v) => shell.patch({ acceso: v as AlcanceTerrazasPayload['acceso'] })} />
          <div>
            <AlcanceFieldLabel>¿Algo crítico (comunidad, filtraciones)?</AlcanceFieldLabel>
            <textarea className={alcanceInputClass} rows={3} maxLength={400} value={shell.data.notas || ''} onChange={(e) => shell.patch({ notas: e.target.value.slice(0, 400) })} />
          </div>
        </div>
      )}

      {shell.step === 2 && (
        <AlcanceDocsStep hint="Fotos de la terraza o balcón; indicios de filtración si hay." files={shell.files} fileError={shell.fileError} fileInputRef={shell.fileInputRef} onFilesSelected={shell.onFilesSelected} onRemove={(i) => shell.setFiles((prev) => prev.filter((_, idx) => idx !== i))} />
      )}

      {shell.step === 3 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks serviceLabel={TERRAZAS_SERVICE_LABEL} sections={buildTerrazasReviewSections(shell.data, shell.files.map((f) => f.name))} onEditStep={(s) => shell.setStep(s)} />
          <AlcanceContactStep nombre={shell.data.nombre} apellidos={shell.data.apellidos} phone={shell.data.phone} email={shell.data.email} privacyConsent={shell.privacyConsent} privacyId="alcance-terrazas-privacy" privacyText="y consiento el tratamiento de estos datos para preparar un presupuesto de terraza o balcón." turnstileSiteKey={shell.turnstileSiteKey} turnstileRef={shell.turnstileRef} turnstileError={shell.turnstileError} onPatch={(p) => shell.patch(p)} onPrivacyChange={shell.setPrivacyConsent} onMarkStarted={shell.markStarted} />
        </div>
      )}

      {shell.stepError && <p className="text-sm text-red-600">{shell.stepError}</p>}
      {shell.submitStatus.type === 'error' && <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">{shell.submitStatus.message}</div>}
      <AlcanceNavButtons step={shell.step} lastStep={STEPS.length - 1} isSubmitting={shell.isSubmitting} onBack={shell.goBack} onNext={() => shell.goNext(validateStep)} />
    </form>
  );
}