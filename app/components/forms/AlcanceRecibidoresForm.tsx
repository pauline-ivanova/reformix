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
  validateAlcanceObraStepFields,
} from '@/app/components/forms/alcance-obra-core-fields';
import {
  useAlcanceFormShell,
  validateAlcanceContactStep,
} from '@/app/components/forms/use-alcance-form-shell';
import {
  EMPTY_RECIBIDORES_PAYLOAD,
  RECIBIDORES_SERVICE_LABEL,
  RECIBIDORES_SLUG,
  buildRecibidoresReviewSections,
  mergeRecibidoresDraftAnswers,
  needsTamanoValor,
  toRecibidoresDraftAnswers,
  type AlcanceRecibidoresPayload,
} from '@/lib/alcance-recibidores';
import { filterMunicipioSuggestions } from '@/lib/alcance-shared';

const STEPS = ['Alcance', 'Medidas', 'Documentos', 'Contacto'] as const;

const ZONA: AlcanceSelectOption[] = [
  { value: 'recibidor', label: 'Recibidor' },
  { value: 'pasillo', label: 'Pasillo' },
  { value: 'ambos', label: 'Ambos' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ALCANCE_TIPO: AlcanceSelectOption[] = [
  { value: 'acabados', label: 'Acabados' },
  { value: 'almacenaje-foco', label: 'Almacenaje como foco' },
  { value: 'acabados-y-almacenaje', label: 'Acabados y almacenaje' },
  { value: 'solo-suelo', label: 'Solo suelo' },
  { value: 'solo-luz', label: 'Solo iluminación' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ALMACENAJE: AlcanceSelectOption[] = [
  { value: 'no', label: 'No' },
  { value: 'armario-estrecho', label: 'Armario estrecho' },
  { value: 'pladur-nicho', label: 'Pladur / nicho' },
  { value: 'banco-zapatero', label: 'Banco / zapatero' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const SUELO: AlcanceSelectOption[] = [
  { value: 'mantener', label: 'Mantener' },
  { value: 'cambiar', label: 'Cambiar' },
  { value: 'nivelar-y-cambiar', label: 'Nivelar y cambiar' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ILUM: AlcanceSelectOption[] = [
  { value: 'mantener', label: 'Mantener' },
  { value: 'nueva-general', label: 'Nueva iluminación general' },
  { value: 'espejo-con-luz', label: 'Espejo con luz' },
  { value: 'nueva-y-espejo', label: 'Nueva iluminación y espejo' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const CUADRO: AlcanceSelectOption[] = [
  { value: 'no-hay', label: 'No hay cuadro visible' },
  { value: 'dejar', label: 'Dejar visible' },
  { value: 'ocultar-pladur', label: 'Ocultar con pladur' },
  { value: 'rematar-puerta', label: 'Rematar en puerta' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const MATERIALES: AlcanceSelectOption[] = [
  { value: 'reformix', label: 'Reformix' },
  { value: 'cliente', label: 'Cliente' },
  { value: 'mixto', label: 'Mixto' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const TAMANO_MODO: AlcanceSelectOption[] = [
  { value: 'm2-aprox', label: 'm² aproximados' },
  { value: 'metros-lineales', label: 'Metros lineales' },
  { value: 'adjunto', label: 'Adjunto plano / croquis' },
  { value: 'medir-visita', label: 'Medir en visita' },
];
const ANCHO: AlcanceSelectOption[] = [
  { value: 'menos-90', label: 'Menos de 90 cm' },
  { value: '90-110', label: '90–110 cm' },
  { value: 'mas-110', label: 'Más de 110 cm' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcanceRecibidoresForm() {
  const shell = useAlcanceFormShell<AlcanceRecibidoresPayload>({
    slug: RECIBIDORES_SLUG,
    serviceDim: 'alcance-reformas-recibidores',
    empty: EMPTY_RECIBIDORES_PAYLOAD,
    mergeDraft: mergeRecibidoresDraftAnswers,
    toDraft: toRecibidoresDraftAnswers,
    validateContactStep: validateAlcanceContactStep,
  });

  const validateStep = (index: number): string | null => {
    const { data } = shell;
    if (index === 0) {
      if (!data.zona || !data.alcanceTipo || !data.almacenaje || !data.suelo || !data.ilum || !data.cuadro || !data.materiales) {
        return 'Completa el alcance del recibidor.';
      }
      const obraErr = validateAlcanceObraStepFields(data);
      if (obraErr) return obraErr;
    }
    if (index === 1) {
      if (!data.tamanoModo || !data.anchoPasillo || !data.ascensor) {
        return 'Completa medidas y acceso.';
      }
      if (needsTamanoValor(data.tamanoModo) && !data.tamanoValor?.trim()) {
        return 'Indica el valor aproximado (m² o metros lineales).';
      }
    }
    if (index === shell.contactStep) return shell.validateContactFields();
    return null;
  };

  if (shell.submitStatus.type === 'success') {
    return <AlcanceSuccessPanel message={shell.submitStatus.message} />;
  }

  const municipioMatches = filterMunicipioSuggestions(shell.data.municipio);
  const municipioListId = municipioMatches.length > 0 ? 'alcance-recibidores-municipio' : undefined;
  const tamanoLabel = shell.data.tamanoModo === 'metros-lineales' ? 'Metros lineales aprox.' : 'm² aproximados';

  return (
    <form onSubmit={(e) => shell.handleSubmit(e, validateStep)} className="space-y-6">
      {shell.draftRestored && <AlcanceDraftBanner onDismiss={() => shell.setDraftRestored(false)} />}
      <AlcanceStepProgress step={shell.step} steps={STEPS} />

      {shell.step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField label="Zona" required value={shell.data.zona} options={ZONA} onChange={(v) => shell.patch({ zona: v as AlcanceRecibidoresPayload['zona'] })} />
          <AlcanceSelectField label="Tipo de reforma" required value={shell.data.alcanceTipo} options={ALCANCE_TIPO} onChange={(v) => shell.patch({ alcanceTipo: v as AlcanceRecibidoresPayload['alcanceTipo'] })} />
          <AlcanceSelectField label="Almacenaje" required value={shell.data.almacenaje} options={ALMACENAJE} onChange={(v) => shell.patch({ almacenaje: v as AlcanceRecibidoresPayload['almacenaje'] })} />
          <AlcanceSelectField label="Suelo" required value={shell.data.suelo} options={SUELO} onChange={(v) => shell.patch({ suelo: v as AlcanceRecibidoresPayload['suelo'] })} />
          <AlcanceSelectField label="Iluminación" required value={shell.data.ilum} options={ILUM} onChange={(v) => shell.patch({ ilum: v as AlcanceRecibidoresPayload['ilum'] })} />
          <AlcanceSelectField label="Cuadro eléctrico" required value={shell.data.cuadro} options={CUADRO} onChange={(v) => shell.patch({ cuadro: v as AlcanceRecibidoresPayload['cuadro'] })} />
          <AlcanceSelectField label="Materiales" required value={shell.data.materiales} options={MATERIALES} onChange={(v) => shell.patch({ materiales: v as AlcanceRecibidoresPayload['materiales'] })} />
          <AlcanceObraCoreFields direccion={shell.data.direccion} codigoPostal={shell.data.codigoPostal} municipio={shell.data.municipio} urgencia={shell.data.urgencia} horario={shell.data.horario} habitada={shell.data.habitada} municipioListId={municipioListId} municipioMatches={municipioMatches} onPatch={(p) => shell.patch(p as Partial<AlcanceRecibidoresPayload>)} />
        </div>
      )}

      {shell.step === 1 && (
        <div className="space-y-5">
          <AlcanceSelectField label="¿Cómo estimáis el tamaño?" required value={shell.data.tamanoModo} options={TAMANO_MODO} onChange={(v) => shell.patch({ tamanoModo: v as AlcanceRecibidoresPayload['tamanoModo'] })} />
          {needsTamanoValor(shell.data.tamanoModo) && (
            <div>
              <AlcanceFieldLabel required>{tamanoLabel}</AlcanceFieldLabel>
              <input className={alcanceInputClass} value={shell.data.tamanoValor || ''} onChange={(e) => shell.patch({ tamanoValor: e.target.value })} />
            </div>
          )}
          <AlcanceSelectField label="Ancho del pasillo" required value={shell.data.anchoPasillo} options={ANCHO} onChange={(v) => shell.patch({ anchoPasillo: v as AlcanceRecibidoresPayload['anchoPasillo'] })} />
          <AlcanceSelectField label="¿Ascensor?" required value={shell.data.ascensor} options={SI_NO_SE_OPTIONS} onChange={(v) => shell.patch({ ascensor: v as AlcanceRecibidoresPayload['ascensor'] })} />
          <div>
            <AlcanceFieldLabel>¿Algo crítico?</AlcanceFieldLabel>
            <textarea className={alcanceInputClass} rows={3} maxLength={400} value={shell.data.notas || ''} onChange={(e) => shell.patch({ notas: e.target.value.slice(0, 400) })} />
          </div>
        </div>
      )}

      {shell.step === 2 && (
        <AlcanceDocsStep hint="Fotos del recibidor o pasillo; plano si tenéis." files={shell.files} fileError={shell.fileError} fileInputRef={shell.fileInputRef} onFilesSelected={shell.onFilesSelected} onRemove={(i) => shell.setFiles((prev) => prev.filter((_, idx) => idx !== i))} />
      )}

      {shell.step === 3 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks serviceLabel={RECIBIDORES_SERVICE_LABEL} sections={buildRecibidoresReviewSections(shell.data, shell.files.map((f) => f.name))} onEditStep={(s) => shell.setStep(s)} />
          <AlcanceContactStep nombre={shell.data.nombre} apellidos={shell.data.apellidos} phone={shell.data.phone} email={shell.data.email} privacyConsent={shell.privacyConsent} privacyId="alcance-recibidores-privacy" privacyText="y consiento el tratamiento de estos datos para preparar un presupuesto de reforma de recibidor." turnstileSiteKey={shell.turnstileSiteKey} turnstileRef={shell.turnstileRef} turnstileError={shell.turnstileError} onPatch={(p) => shell.patch(p)} onPrivacyChange={shell.setPrivacyConsent} onMarkStarted={shell.markStarted} />
        </div>
      )}

      {shell.stepError && <p className="text-sm text-red-600">{shell.stepError}</p>}
      {shell.submitStatus.type === 'error' && <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">{shell.submitStatus.message}</div>}
      <AlcanceNavButtons step={shell.step} lastStep={STEPS.length - 1} isSubmitting={shell.isSubmitting} onBack={shell.goBack} onNext={() => shell.goNext(validateStep)} />
    </form>
  );
}