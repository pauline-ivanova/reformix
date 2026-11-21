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
  EMPTY_ELECTRICIDAD_PAYLOAD,
  ELECTRICIDAD_SERVICE_LABEL,
  ELECTRICIDAD_SLUG,
  buildElectricidadReviewSections,
  habitadaFromViviendaElectricidad,
  mergeElectricidadDraftAnswers,
  toElectricidadDraftAnswers,
  type AlcanceElectricidadPayload,
  type ElectricidadCarga,
  type ElectricidadViviendaHabitada,
} from '@/lib/alcance-electricidad';
import { filterMunicipioSuggestions } from '@/lib/alcance-shared';

const STEPS = ['Alcance', 'Obra', 'Documentos', 'Contacto'] as const;

const TRABAJO: AlcanceSelectOption[] = [
  { value: 'mas-puntos', label: 'Más puntos / enchufes' },
  { value: 'renovar-parcial', label: 'Renovación parcial' },
  { value: 'renovar-completa', label: 'Renovación completa' },
  { value: 'cuadro', label: 'Cuadro eléctrico' },
  { value: 'boletin-cie', label: 'Boletín (CIE)' },
  { value: 'boletin-y-obra', label: 'Boletín + obra' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ZONA: AlcanceSelectOption[] = [
  { value: 'estancia', label: 'Una estancia' },
  { value: 'cocina', label: 'Cocina' },
  { value: 'piso', label: 'Piso completo' },
  { value: 'local', label: 'Local' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const CARGAS: { value: ElectricidadCarga; label: string }[] = [
  { value: 'induccion', label: 'Cocina inducción' },
  { value: 'carga-vehiculo', label: 'Carga vehículo (VE)' },
  { value: 'aire', label: 'Aire acondicionado' },
  { value: 'ninguna', label: 'Ninguna' },
];
const RETIRADA: AlcanceSelectOption[] = [
  { value: 'dejar', label: 'Dejar instalación antigua' },
  { value: 'retirar-parcial', label: 'Retirar parcial' },
  { value: 'retirar-completa', label: 'Retirar completa' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const METROS: AlcanceSelectOption[] = [
  { value: '1-estancia', label: '1 estancia' },
  { value: 'varias', label: 'Varias estancias' },
  { value: 'piso-completo', label: 'Piso completo' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const OBRA_PARALELA: AlcanceSelectOption[] = [
  { value: 'si-integral', label: 'Sí, reforma integral' },
  { value: 'si-parcial', label: 'Sí, reforma parcial' },
  { value: 'no', label: 'No' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcanceElectricidadForm() {
  const shell = useAlcanceFormShell<AlcanceElectricidadPayload>({
    slug: ELECTRICIDAD_SLUG,
    serviceDim: 'alcance-electricidad',
    empty: EMPTY_ELECTRICIDAD_PAYLOAD,
    mergeDraft: mergeElectricidadDraftAnswers,
    toDraft: toElectricidadDraftAnswers,
    validateContactStep: validateAlcanceContactStep,
  });

  const toggleCarga = (value: ElectricidadCarga) => {
    shell.markStarted();
    const { cargas } = shell.data;
    if (value === 'ninguna') {
      shell.patch({ cargas: ['ninguna'] });
      return;
    }
    const base = cargas.filter((c) => c !== 'ninguna');
    shell.patch({
      cargas: base.includes(value)
        ? base.filter((c) => c !== value)
        : [...base, value].slice(0, 4),
    });
  };

  const withHabitada = (): AlcanceElectricidadPayload => ({
    ...shell.data,
    habitada:
      shell.data.habitada ||
      habitadaFromViviendaElectricidad(shell.data.viviendaHabitada),
  });

  const validateStep = (index: number): string | null => {
    const data = withHabitada();
    if (index === 0) {
      if (!data.trabajoTipo || !data.zona || !data.retirada) {
        return 'Completa el alcance eléctrico.';
      }
      const obraErr = validateAlcanceObraStepFields(data);
      if (obraErr) return obraErr;
    }
    if (index === 1) {
      if (!data.metrosOEstancias || !data.viviendaHabitada || !data.obraParalela || !data.ascensor) {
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
  const municipioListId = municipioMatches.length > 0 ? 'alcance-electricidad-municipio' : undefined;

  return (
    <form onSubmit={(e) => shell.handleSubmit(e, validateStep)} className="space-y-6">
      {shell.draftRestored && <AlcanceDraftBanner onDismiss={() => shell.setDraftRestored(false)} />}
      <AlcanceStepProgress step={shell.step} steps={STEPS} />

      {shell.step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField label="¿Qué necesitáis?" required value={shell.data.trabajoTipo} options={TRABAJO} onChange={(v) => shell.patch({ trabajoTipo: v as AlcanceElectricidadPayload['trabajoTipo'] })} />
          <AlcanceSelectField label="Zona principal" required value={shell.data.zona} options={ZONA} onChange={(v) => shell.patch({ zona: v as AlcanceElectricidadPayload['zona'] })} />
          <div>
            <AlcanceFieldLabel>Cargas previstas</AlcanceFieldLabel>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CARGAS.map((opt) => (
                <label key={opt.value} className="flex items-center gap-2 border border-gray-200 rounded-md px-3 py-2 cursor-pointer">
                  <input type="checkbox" checked={shell.data.cargas.includes(opt.value)} onChange={() => toggleCarga(opt.value)} />
                  <span className="text-sm">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
          <AlcanceSelectField label="Instalación antigua" required value={shell.data.retirada} options={RETIRADA} onChange={(v) => shell.patch({ retirada: v as AlcanceElectricidadPayload['retirada'] })} />
          <AlcanceObraCoreFields direccion={shell.data.direccion} codigoPostal={shell.data.codigoPostal} municipio={shell.data.municipio} urgencia={shell.data.urgencia} horario={shell.data.horario} habitada={shell.data.habitada} municipioListId={municipioListId} municipioMatches={municipioMatches} onPatch={(p) => shell.patch(p as Partial<AlcanceElectricidadPayload>)} />
        </div>
      )}

      {shell.step === 1 && (
        <div className="space-y-5">
          <AlcanceSelectField label="Alcance por estancias" required value={shell.data.metrosOEstancias} options={METROS} onChange={(v) => shell.patch({ metrosOEstancias: v as AlcanceElectricidadPayload['metrosOEstancias'] })} />
          <AlcanceSelectField label="¿Se vive en casa?" required value={shell.data.viviendaHabitada} options={VIVIENDA_HABITADA_OPTIONS} onChange={(v) => shell.patch({ viviendaHabitada: v as ElectricidadViviendaHabitada, habitada: shell.data.habitada || habitadaFromViviendaElectricidad(v as ElectricidadViviendaHabitada) })} />
          <AlcanceSelectField label="¿Hay otra obra en paralelo?" required value={shell.data.obraParalela} options={OBRA_PARALELA} onChange={(v) => shell.patch({ obraParalela: v as AlcanceElectricidadPayload['obraParalela'] })} />
          <AlcanceSelectField label="¿Ascensor?" required value={shell.data.ascensor} options={SI_NO_SE_OPTIONS} onChange={(v) => shell.patch({ ascensor: v as AlcanceElectricidadPayload['ascensor'] })} />
          <div>
            <AlcanceFieldLabel>¿Algo crítico (comunidad, boletín)?</AlcanceFieldLabel>
            <textarea className={alcanceInputClass} rows={3} maxLength={400} value={shell.data.notas || ''} onChange={(e) => shell.patch({ notas: e.target.value.slice(0, 400) })} />
          </div>
        </div>
      )}

      {shell.step === 2 && (
        <AlcanceDocsStep hint="Foto del cuadro y zonas de trabajo; plano eléctrico si lo tenéis." files={shell.files} fileError={shell.fileError} fileInputRef={shell.fileInputRef} onFilesSelected={shell.onFilesSelected} onRemove={(i) => shell.setFiles((prev) => prev.filter((_, idx) => idx !== i))} />
      )}

      {shell.step === 3 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks serviceLabel={ELECTRICIDAD_SERVICE_LABEL} sections={buildElectricidadReviewSections(withHabitada(), shell.files.map((f) => f.name))} onEditStep={(s) => shell.setStep(s)} />
          <AlcanceContactStep nombre={shell.data.nombre} apellidos={shell.data.apellidos} phone={shell.data.phone} email={shell.data.email} privacyConsent={shell.privacyConsent} privacyId="alcance-electricidad-privacy" privacyText="y consiento el tratamiento de estos datos para preparar un presupuesto de electricidad." turnstileSiteKey={shell.turnstileSiteKey} turnstileRef={shell.turnstileRef} turnstileError={shell.turnstileError} onPatch={(p) => shell.patch(p)} onPrivacyChange={shell.setPrivacyConsent} onMarkStarted={shell.markStarted} />
        </div>
      )}

      {shell.stepError && <p className="text-sm text-red-600">{shell.stepError}</p>}
      {shell.submitStatus.type === 'error' && <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">{shell.submitStatus.message}</div>}
      <AlcanceNavButtons step={shell.step} lastStep={STEPS.length - 1} isSubmitting={shell.isSubmitting} onBack={shell.goBack} onNext={() => shell.goNext(validateStep)} />
    </form>
  );
}