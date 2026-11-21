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
  EMPTY_IMPERMEABILIZACIONES_PAYLOAD,
  IMPERMEABILIZACIONES_SERVICE_LABEL,
  IMPERMEABILIZACIONES_SLUG,
  buildImpermeabilizacionesReviewSections,
  mergeImpermeabilizacionesDraftAnswers,
  needsImpermeabilizacionesTamanoValor,
  toImpermeabilizacionesDraftAnswers,
  type AlcanceImpermeabilizacionesPayload,
} from '@/lib/alcance-impermeabilizaciones';
import { filterMunicipioSuggestions } from '@/lib/alcance-shared';

const STEPS = ['Zona', 'Escala', 'Documentos', 'Contacto'] as const;

const ZONA: AlcanceSelectOption[] = [
  { value: 'terraza', label: 'Terraza' },
  { value: 'cubierta', label: 'Cubierta' },
  { value: 'muro', label: 'Muro' },
  { value: 'interior', label: 'Interior' },
  { value: 'varios', label: 'Varios' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const MOTIVO: AlcanceSelectOption[] = [
  { value: 'filtracion-activa', label: 'Filtración activa' },
  { value: 'prevencion', label: 'Prevención' },
  { value: 'antes-de-suelo', label: 'Antes de poner suelo nuevo' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const SOBRE_ANTIGUA: AlcanceSelectOption[] = [
  { value: 'no-hay', label: 'No hay sistema antiguo' },
  { value: 'dejar-sobre', label: 'Dejar sobre el antiguo' },
  { value: 'retirar', label: 'Retirar antiguo' },
  { value: 'parcial', label: 'Parcial' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const ACABADO: AlcanceSelectOption[] = [
  { value: 'sin-pavimento', label: 'Sin pavimento nuevo' },
  { value: 'con-pavimento', label: 'Con pavimento nuevo' },
  { value: 'solo-proteccion', label: 'Solo protección' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const SISTEMA: AlcanceSelectOption[] = [
  { value: 'lamina', label: 'Lámina' },
  { value: 'liquida', label: 'Líquida' },
  { value: 'asesorar', label: 'Asesorarme' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const TAMANO: AlcanceSelectOption[] = [
  { value: 'm2-aprox', label: 'm² aproximados' },
  { value: 'adjunto', label: 'Adjunto plano / croquis' },
  { value: 'medir-visita', label: 'Medir en visita' },
];
const ACCESO: AlcanceSelectOption[] = [
  { value: 'facil', label: 'Fácil' },
  { value: 'dificil', label: 'Difícil' },
  { value: 'altura-andamio', label: 'Altura (andamio)' },
  { value: 'no-lo-se', label: 'No lo sé' },
];
const TIPO: AlcanceSelectOption[] = [
  { value: 'piso', label: 'Piso' },
  { value: 'casa', label: 'Casa' },
  { value: 'comunidad', label: 'Comunidad' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcanceImpermeabilizacionesForm() {
  const shell = useAlcanceFormShell<AlcanceImpermeabilizacionesPayload>({
    slug: IMPERMEABILIZACIONES_SLUG,
    serviceDim: 'alcance-impermeabilizaciones',
    empty: EMPTY_IMPERMEABILIZACIONES_PAYLOAD,
    mergeDraft: mergeImpermeabilizacionesDraftAnswers,
    toDraft: toImpermeabilizacionesDraftAnswers,
    validateContactStep: validateAlcanceContactStep,
  });

  const validateStep = (index: number): string | null => {
    const { data } = shell;
    if (index === 0) {
      if (!data.zona || !data.motivo || !data.sobreAntigua || !data.acabado) {
        return 'Completa la zona y el motivo.';
      }
      const obraErr = validateAlcanceObraStepFields(data);
      if (obraErr) return obraErr;
    }
    if (index === 1) {
      if (!data.tamanoModo || !data.acceso || !data.tipoInmueble) {
        return 'Completa escala y acceso.';
      }
      if (
        needsImpermeabilizacionesTamanoValor(data.tamanoModo) &&
        !data.tamanoValor?.trim()
      ) {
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
  const municipioListId =
    municipioMatches.length > 0
      ? 'alcance-impermeabilizaciones-municipio'
      : undefined;

  return (
    <form
      onSubmit={(e) => shell.handleSubmit(e, validateStep)}
      className="space-y-6"
    >
      {shell.draftRestored && (
        <AlcanceDraftBanner onDismiss={() => shell.setDraftRestored(false)} />
      )}
      <AlcanceStepProgress step={shell.step} steps={STEPS} />

      {shell.step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField
            label="¿Dónde impermeabilizar?"
            required
            value={shell.data.zona}
            options={ZONA}
            onChange={(v) =>
              shell.patch({
                zona: v as AlcanceImpermeabilizacionesPayload['zona'],
              })
            }
          />
          <AlcanceSelectField
            label="Motivo"
            required
            value={shell.data.motivo}
            options={MOTIVO}
            onChange={(v) =>
              shell.patch({
                motivo: v as AlcanceImpermeabilizacionesPayload['motivo'],
              })
            }
          />
          <AlcanceSelectField
            label="Sistema antiguo"
            required
            value={shell.data.sobreAntigua}
            options={SOBRE_ANTIGUA}
            onChange={(v) =>
              shell.patch({
                sobreAntigua:
                  v as AlcanceImpermeabilizacionesPayload['sobreAntigua'],
              })
            }
          />
          <AlcanceSelectField
            label="Acabado después"
            required
            value={shell.data.acabado}
            options={ACABADO}
            onChange={(v) =>
              shell.patch({
                acabado: v as AlcanceImpermeabilizacionesPayload['acabado'],
              })
            }
          />
          <AlcanceSelectField
            label="Sistema preferido (si lo sabéis)"
            value={shell.data.sistema}
            options={SISTEMA}
            onChange={(v) =>
              shell.patch({
                sistema: v as AlcanceImpermeabilizacionesPayload['sistema'],
              })
            }
          />
          <AlcanceObraCoreFields
            direccion={shell.data.direccion}
            codigoPostal={shell.data.codigoPostal}
            municipio={shell.data.municipio}
            urgencia={shell.data.urgencia}
            horario={shell.data.horario}
            habitada={shell.data.habitada}
            municipioListId={municipioListId}
            municipioMatches={municipioMatches}
            onPatch={(p) =>
              shell.patch(p as Partial<AlcanceImpermeabilizacionesPayload>)
            }
          />
        </div>
      )}

      {shell.step === 1 && (
        <div className="space-y-5">
          <AlcanceSelectField
            label="¿Cómo conocéis los m²?"
            required
            value={shell.data.tamanoModo}
            options={TAMANO}
            onChange={(v) =>
              shell.patch({
                tamanoModo:
                  v as AlcanceImpermeabilizacionesPayload['tamanoModo'],
              })
            }
          />
          {needsImpermeabilizacionesTamanoValor(shell.data.tamanoModo) && (
            <div>
              <AlcanceFieldLabel required>m² aproximados</AlcanceFieldLabel>
              <input
                className={alcanceInputClass}
                value={shell.data.tamanoValor || ''}
                onChange={(e) => shell.patch({ tamanoValor: e.target.value })}
              />
            </div>
          )}
          <AlcanceSelectField
            label="Acceso a la zona"
            required
            value={shell.data.acceso}
            options={ACCESO}
            onChange={(v) =>
              shell.patch({
                acceso: v as AlcanceImpermeabilizacionesPayload['acceso'],
              })
            }
          />
          <AlcanceSelectField
            label="Inmueble"
            required
            value={shell.data.tipoInmueble}
            options={TIPO}
            onChange={(v) =>
              shell.patch({
                tipoInmueble:
                  v as AlcanceImpermeabilizacionesPayload['tipoInmueble'],
              })
            }
          />
          <div>
            <AlcanceFieldLabel>
              ¿Algo crítico (vecinos, plazos, comunidad)?
            </AlcanceFieldLabel>
            <textarea
              className={alcanceInputClass}
              rows={3}
              maxLength={400}
              value={shell.data.notas || ''}
              onChange={(e) =>
                shell.patch({ notas: e.target.value.slice(0, 400) })
              }
            />
          </div>
        </div>
      )}

      {shell.step === 2 && (
        <AlcanceDocsStep
          hint="Fotos de manchas o zona húmeda; croquis de m² si los tenéis."
          files={shell.files}
          fileError={shell.fileError}
          fileInputRef={shell.fileInputRef}
          onFilesSelected={shell.onFilesSelected}
          onRemove={(i) =>
            shell.setFiles((prev) => prev.filter((_, idx) => idx !== i))
          }
        />
      )}

      {shell.step === 3 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks
            serviceLabel={IMPERMEABILIZACIONES_SERVICE_LABEL}
            sections={buildImpermeabilizacionesReviewSections(
              shell.data,
              shell.files.map((f) => f.name),
            )}
            onEditStep={(s) => shell.setStep(s)}
          />
          <AlcanceContactStep
            nombre={shell.data.nombre}
            apellidos={shell.data.apellidos}
            phone={shell.data.phone}
            email={shell.data.email}
            privacyConsent={shell.privacyConsent}
            privacyId="alcance-impermeabilizaciones-privacy"
            privacyText="y consiento el tratamiento de estos datos para preparar un presupuesto de impermeabilizaciones."
            turnstileSiteKey={shell.turnstileSiteKey}
            turnstileRef={shell.turnstileRef}
            turnstileError={shell.turnstileError}
            onPatch={(p) => shell.patch(p)}
            onPrivacyChange={shell.setPrivacyConsent}
            onMarkStarted={shell.markStarted}
          />
        </div>
      )}

      {shell.stepError && (
        <p className="text-sm text-red-600">{shell.stepError}</p>
      )}
      {shell.submitStatus.type === 'error' && (
        <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">
          {shell.submitStatus.message}
        </div>
      )}

      <AlcanceNavButtons
        step={shell.step}
        lastStep={STEPS.length - 1}
        isSubmitting={shell.isSubmitting}
        onBack={shell.goBack}
        onNext={() => shell.goNext(validateStep)}
      />
    </form>
  );
}