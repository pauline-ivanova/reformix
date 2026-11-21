'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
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
import {
  clearAlcanceDraft,
  createDraftId,
  loadLatestAlcanceDraft,
  saveAlcanceDraftAnswers,
} from '@/lib/alcance-draft';
import {
  EMPTY_PLADUR_PAYLOAD,
  PLADUR_SERVICE_LABEL,
  PLADUR_SLUG,
  buildPladurReviewSections,
  mergePladurDraftAnswers,
  needsTamanoValor,
  showsDetalleVarios,
  toPladurDraftAnswers,
  type AlcancePladurPayload,
  type PladurDetalleVarios,
  type PladurDraftAnswers,
} from '@/lib/alcance-pladur';
import {
  MAX_ALCANCE_FILE_BYTES,
  MAX_ALCANCE_FILES,
  filterMunicipioSuggestions,
  isAlcanceMimeAllowed,
  isValidCodigoPostalES,
} from '@/lib/alcance-shared';
import { trackFormError, trackFormStart, trackFormSubmit } from '@/lib/ga4';
import { readVisitTrail, trackPageVisit } from '@/lib/visit-trail';

const STEPS = ['Tipo', 'Medidas', 'Documentos', 'Contacto'] as const;

const TRABAJO_TIPO: AlcanceSelectOption[] = [
  { value: 'tabique', label: 'Tabique' },
  { value: 'falso-techo-continuo', label: 'Falso techo continuo' },
  { value: 'falso-techo-desmontable', label: 'Falso techo desmontable' },
  { value: 'trasdosado', label: 'Trasdosado' },
  { value: 'varios', label: 'Varios' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const DETALLE_VARIOS: { value: PladurDetalleVarios; label: string }[] = [
  { value: 'tabique', label: 'Tabique' },
  { value: 'falso-techo', label: 'Falso techo' },
  { value: 'trasdosado', label: 'Trasdosado' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const AISLAMIENTO: AlcanceSelectOption[] = [
  { value: 'si-acustico', label: 'Sí, acústico' },
  { value: 'si-termico', label: 'Sí, térmico' },
  { value: 'ambos', label: 'Ambos' },
  { value: 'no', label: 'No' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const ZONA_HUMEDA: AlcanceSelectOption[] = [
  { value: 'seca', label: 'Seca' },
  { value: 'bano', label: 'Baño' },
  { value: 'cocina', label: 'Cocina' },
  { value: 'ambas', label: 'Baño y cocina' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const HUECOS: AlcanceSelectOption[] = [
  { value: 'ninguno', label: 'Ninguno' },
  { value: 'puerta', label: 'Puerta' },
  { value: 'ventana', label: 'Ventana' },
  { value: 'cristal', label: 'Cristal' },
  { value: 'varios', label: 'Varios' },
  { value: 'no-aplica', label: 'No aplica' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const TAMANO_MODO: AlcanceSelectOption[] = [
  { value: 'm2-aprox', label: 'm² aproximados' },
  { value: 'metros-lineales', label: 'Metros lineales' },
  { value: 'adjunto', label: 'Adjunto plano / croquis' },
  { value: 'medir-visita', label: 'Medir en visita' },
];

const ALTURA: AlcanceSelectOption[] = [
  { value: 'estandar', label: 'Estándar' },
  { value: 'alta', label: 'Alta' },
  { value: 'doble-altura', label: 'Doble altura' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const INSTALACIONES: AlcanceSelectOption[] = [
  { value: 'ya-pasadas', label: 'Ya pasadas' },
  { value: 'pasar-electricidad', label: 'Pasar electricidad' },
  { value: 'pasar-otras', label: 'Pasar otras instalaciones' },
  { value: 'sin-instalaciones', label: 'Sin instalaciones' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const ACABADO: AlcanceSelectOption[] = [
  { value: 'solo-montaje', label: 'Solo montaje' },
  { value: 'juntas-y-alisado', label: 'Juntas y alisado' },
  { value: 'listo-pintura', label: 'Listo para pintar' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const SI_NO_SE: AlcanceSelectOption[] = [
  { value: 'si', label: 'Sí' },
  { value: 'no', label: 'No' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcancePladurForm() {
  const [step, setStep] = useState(0);
  const [draftId, setDraftId] = useState('');
  const [data, setData] = useState<AlcancePladurPayload>(EMPTY_PLADUR_PAYLOAD);
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });
  const [stepError, setStepError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileError, setTurnstileError] = useState<string | null>(null);
  const [draftRestored, setDraftRestored] = useState(false);
  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const formStartedRef = useRef(false);
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const serviceDim = 'alcance-pladur';
  const contactStep = STEPS.length - 1;

  useEffect(() => {
    trackPageVisit();
    const existing = loadLatestAlcanceDraft(PLADUR_SLUG);
    if (existing) {
      setDraftId(existing.draftId);
      setData(
        mergePladurDraftAnswers(
          existing.answers as Partial<PladurDraftAnswers>,
        ),
      );
      setDraftRestored(true);
    } else {
      setDraftId(createDraftId());
    }
  }, []);

  useEffect(() => {
    if (!draftId) return;
    saveAlcanceDraftAnswers(
      draftId,
      toPladurDraftAnswers({ ...data, privacyConsent: false }),
      PLADUR_SLUG,
    );
  }, [data, draftId]);

  const markStarted = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    trackFormStart({ service: serviceDim });
  };

  const patch = (partial: Partial<AlcancePladurPayload>) => {
    markStarted();
    setData((prev) => ({ ...prev, ...partial }));
    setStepError(null);
  };

  const resetTurnstileWidget = () => {
    try {
      const turnstile = (
        window as Window & { turnstile?: { reset: (id?: string) => void } }
      ).turnstile;
      if (!turnstile) return;
      if (turnstileWidgetIdRef.current) turnstile.reset(turnstileWidgetIdRef.current);
      else turnstile.reset();
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (!turnstileSiteKey || step !== contactStep) return;
    if (typeof window === 'undefined') return;

    let cancelled = false;
    let ownedScript: HTMLScriptElement | null = null;

    const removeWidget = () => {
      try {
        const turnstile = (
          window as Window & { turnstile?: { remove: (id: string) => void } }
        ).turnstile;
        if (turnstile && turnstileWidgetIdRef.current) {
          turnstile.remove(turnstileWidgetIdRef.current);
        }
      } catch {
        // ignore
      }
      turnstileWidgetIdRef.current = null;
    };

    const renderTurnstile = () => {
      if (cancelled || !turnstileRef.current) return;
      try {
        const turnstile = (
          window as Window & {
            turnstile?: {
              render: (el: HTMLElement, opts: Record<string, unknown>) => string;
            };
          }
        ).turnstile;
        if (!turnstile || turnstileWidgetIdRef.current) return;
        turnstileWidgetIdRef.current = turnstile.render(turnstileRef.current, {
          sitekey: turnstileSiteKey,
          callback: (token: string) => {
            setTurnstileToken(token);
            setTurnstileError(null);
          },
          'expired-callback': () => {
            setTurnstileToken(null);
            resetTurnstileWidget();
          },
          'error-callback': () => {
            setTurnstileToken(null);
            setTurnstileError(
              'La verificación de seguridad ha caducado. Inténtalo de nuevo.',
            );
            resetTurnstileWidget();
            return true;
          },
        });
      } catch {
        setTurnstileError(
          'No se pudo cargar la verificación de seguridad. Recarga la página.',
        );
      }
    };

    removeWidget();
    setTurnstileToken(null);

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://challenges.cloudflare.com/turnstile/v0/api.js"]',
    );
    if (existingScript) {
      if ((window as Window & { turnstile?: unknown }).turnstile) renderTurnstile();
      else existingScript.addEventListener('load', renderTurnstile, { once: true });
    } else {
      ownedScript = document.createElement('script');
      ownedScript.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
      ownedScript.async = true;
      ownedScript.defer = true;
      ownedScript.onload = renderTurnstile;
      document.body.appendChild(ownedScript);
    }

    return () => {
      cancelled = true;
      if (ownedScript) ownedScript.onload = null;
      removeWidget();
    };
  }, [turnstileSiteKey, step, contactStep]);

  const validateStep = (index: number): string | null => {
    if (index === 0) {
      if (
        !data.trabajoTipo ||
        !data.aislamiento ||
        !data.zonaHumeda ||
        !data.huecos
      ) {
        return 'Completa el tipo de pladur y la zona.';
      }
    }
    if (index === 1) {
      if (!data.direccion.trim() || data.direccion.trim().length < 5) {
        return 'Indica la dirección de la obra (calle y número).';
      }
      if (!isValidCodigoPostalES(data.codigoPostal)) {
        return 'Introduce un código postal válido (5 dígitos).';
      }
      if (!data.municipio.trim()) return 'El municipio / población es obligatorio.';
      if (!data.urgencia || !data.horario || !data.habitada) {
        return 'Completa urgencia, horario y ocupación.';
      }
      if (
        !data.tamanoModo ||
        !data.alturaEspecial ||
        !data.instalaciones ||
        !data.acabado ||
        !data.ascensor
      ) {
        return 'Completa medidas y acabado.';
      }
      if (needsTamanoValor(data.tamanoModo) && !data.tamanoValor?.trim()) {
        return 'Indica el valor aproximado.';
      }
    }
    if (index === contactStep) {
      if (!data.nombre.trim() || data.nombre.trim().length < 2) {
        return 'El nombre es obligatorio.';
      }
      if (!data.apellidos.trim() || data.apellidos.trim().length < 2) {
        return 'Los apellidos son obligatorios.';
      }
      if (!data.phone.trim()) return 'El teléfono es obligatorio.';
      if (!data.email?.trim()) return 'El email es obligatorio.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        return 'Email no válido.';
      }
      if (!privacyConsent) {
        return 'Debes aceptar el tratamiento de datos.';
      }
    }
    return null;
  };

  const goNext = () => {
    const err = validateStep(step);
    if (err) {
      setStepError(err);
      return;
    }
    setStepError(null);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const goBack = () => {
    setStepError(null);
    setStep((s) => Math.max(s - 1, 0));
  };

  const onFilesSelected = (list: FileList | null) => {
    markStarted();
    if (!list) return;
    setFileError(null);
    const next = [...files];
    for (const file of Array.from(list)) {
      if (next.length >= MAX_ALCANCE_FILES) {
        setFileError(`Máximo ${MAX_ALCANCE_FILES} archivos.`);
        break;
      }
      if (file.size > MAX_ALCANCE_FILE_BYTES) {
        setFileError(`${file.name} supera 10 MB.`);
        continue;
      }
      if (!isAlcanceMimeAllowed(file.type) && !/\.heic$/i.test(file.name)) {
        setFileError(`${file.name}: usa JPG, PNG, WebP o PDF.`);
        continue;
      }
      next.push(file);
    }
    setFiles(next.slice(0, MAX_ALCANCE_FILES));
  };

  const toggleDetalle = (value: PladurDetalleVarios) => {
    markStarted();
    setData((prev) => {
      const has = prev.detalleVarios.includes(value);
      if (has) {
        return {
          ...prev,
          detalleVarios: prev.detalleVarios.filter((e) => e !== value),
        };
      }
      if (prev.detalleVarios.length >= 4) return prev;
      return { ...prev, detalleVarios: [...prev.detalleVarios, value] };
    });
    setStepError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const err = validateStep(contactStep);
    if (err) {
      setStepError(err);
      trackFormError({ service: serviceDim, errorType: 'validation' });
      return;
    }
    if (turnstileSiteKey && !turnstileToken) {
      setTurnstileError('Por favor, completa la verificación de seguridad.');
      trackFormError({ service: serviceDim, errorType: 'turnstile' });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const body = new FormData();
      body.append(
        'payload',
        JSON.stringify({
          ...data,
          service: PLADUR_SLUG,
          privacyConsent: true,
          visitTrail: readVisitTrail(),
        }),
      );
      if (turnstileToken) body.append('turnstileToken', turnstileToken);
      for (const file of files) body.append('files', file);

      const response = await fetch('/api/alcance', { method: 'POST', body });
      const result = await response.json();

      if (response.ok) {
        trackFormSubmit({ service: serviceDim });
        clearAlcanceDraft(draftId, PLADUR_SLUG);
        setSubmitStatus({
          type: 'success',
          message:
            result.message ||
            'Gracias. Te responderemos en el hilo de la solicitud o por WhatsApp.',
        });
        setFiles([]);
        formStartedRef.current = false;
      } else {
        trackFormError({ service: serviceDim, errorType: 'api' });
        setSubmitStatus({
          type: 'error',
          message: result.error || 'No se pudo enviar. Inténtalo de nuevo.',
        });
      }
    } catch {
      trackFormError({ service: serviceDim, errorType: 'network' });
      setSubmitStatus({
        type: 'error',
        message: 'Error de conexión. Inténtalo de nuevo.',
      });
    } finally {
      setIsSubmitting(false);
      resetTurnstileWidget();
      setTurnstileToken(null);
    }
  };

  if (submitStatus.type === 'success') {
    return <AlcanceSuccessPanel message={submitStatus.message} />;
  }

  const municipioMatches = filterMunicipioSuggestions(data.municipio);
  const municipioListId =
    municipioMatches.length > 0 ? 'alcance-pladur-municipio' : undefined;
  const showDetalle = showsDetalleVarios(data.trabajoTipo);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {draftRestored && (
        <AlcanceDraftBanner onDismiss={() => setDraftRestored(false)} />
      )}
      <AlcanceStepProgress step={step} steps={STEPS} />

      {step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField
            label="¿Qué necesitáis?"
            required
            value={data.trabajoTipo}
            options={TRABAJO_TIPO}
            onChange={(v) =>
              patch({
                trabajoTipo: v as AlcancePladurPayload['trabajoTipo'],
                detalleVarios: v === 'varios' ? data.detalleVarios : [],
              })
            }
          />
          {showDetalle && (
            <div>
              <AlcanceFieldLabel>¿Qué combináis?</AlcanceFieldLabel>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {DETALLE_VARIOS.map((opt) => (
                  <label
                    key={opt.value}
                    className="flex items-center gap-2 border border-gray-200 rounded-md px-3 py-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={data.detalleVarios.includes(opt.value)}
                      onChange={() => toggleDetalle(opt.value)}
                    />
                    <span className="text-sm">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
          <AlcanceSelectField
            label="¿Aislamiento (lana) en el pladur?"
            required
            value={data.aislamiento}
            options={AISLAMIENTO}
            onChange={(v) =>
              patch({
                aislamiento: v as AlcancePladurPayload['aislamiento'],
              })
            }
          />
          <AlcanceSelectField
            label="¿Zona húmeda?"
            required
            value={data.zonaHumeda}
            options={ZONA_HUMEDA}
            onChange={(v) =>
              patch({
                zonaHumeda: v as AlcancePladurPayload['zonaHumeda'],
              })
            }
          />
          <AlcanceSelectField
            label="Huecos en el tabique"
            required
            value={data.huecos}
            options={HUECOS}
            onChange={(v) =>
              patch({
                huecos: v as AlcancePladurPayload['huecos'],
              })
            }
          />
        </div>
      )}

      {step === 1 && (
        <div className="space-y-5">
          <div>
            <AlcanceFieldLabel required>Dirección de la obra</AlcanceFieldLabel>
            <input
              className={alcanceInputClass}
              value={data.direccion}
              onChange={(e) => patch({ direccion: e.target.value })}
              placeholder="Calle y número"
              autoComplete="street-address"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <AlcanceFieldLabel required>Código postal</AlcanceFieldLabel>
              <input
                className={alcanceInputClass}
                value={data.codigoPostal}
                onChange={(e) =>
                  patch({
                    codigoPostal: e.target.value.replace(/[^\d]/g, '').slice(0, 5),
                  })
                }
                placeholder="08001"
                inputMode="numeric"
                autoComplete="postal-code"
              />
            </div>
            <div>
              <AlcanceFieldLabel required>Municipio / población</AlcanceFieldLabel>
              <input
                className={alcanceInputClass}
                value={data.municipio}
                onChange={(e) => patch({ municipio: e.target.value })}
                list={municipioListId}
                autoComplete="off"
              />
              {municipioListId && (
                <datalist id={municipioListId}>
                  {municipioMatches.map((city) => (
                    <option key={city} value={city} />
                  ))}
                </datalist>
              )}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <AlcanceSelectField
              label="Urgencia"
              required
              value={data.urgencia}
              options={[
                { value: 'sin-prisa', label: 'Sin prisa' },
                { value: '2-4-semanas', label: '2–4 semanas' },
                { value: 'urgente', label: 'Urgente' },
              ]}
              onChange={(v) =>
                patch({ urgencia: v as AlcancePladurPayload['urgencia'] })
              }
            />
            <AlcanceSelectField
              label="Horario laboral posible"
              required
              value={data.horario}
              options={[
                { value: 'laboral', label: 'Sí (L–V diurno)' },
                { value: 'tardes-fds', label: 'Solo tardes / fines de semana' },
                { value: 'a-convenir', label: 'A convenir' },
                { value: 'no-lo-se', label: 'No lo sé' },
              ]}
              onChange={(v) =>
                patch({ horario: v as AlcancePladurPayload['horario'] })
              }
            />
          </div>
          <AlcanceSelectField
            label="¿Se vive en la vivienda?"
            required
            value={data.habitada}
            options={[
              { value: 'si', label: 'Sí' },
              { value: 'no', label: 'No' },
              { value: 'a-ratos', label: 'A ratos' },
            ]}
            onChange={(v) =>
              patch({ habitada: v as AlcancePladurPayload['habitada'] })
            }
          />
          <AlcanceSelectField
            label="¿Cómo conocéis el tamaño?"
            required
            value={data.tamanoModo}
            options={TAMANO_MODO}
            onChange={(v) =>
              patch({ tamanoModo: v as AlcancePladurPayload['tamanoModo'] })
            }
          />
          {needsTamanoValor(data.tamanoModo) && (
            <div>
              <AlcanceFieldLabel required>
                {data.tamanoModo === 'm2-aprox'
                  ? 'm² aproximados'
                  : 'Metros lineales'}
              </AlcanceFieldLabel>
              <input
                className={alcanceInputClass}
                value={data.tamanoValor || ''}
                onChange={(e) => patch({ tamanoValor: e.target.value })}
                placeholder={
                  data.tamanoModo === 'm2-aprox' ? 'ej. 12 m²' : 'ej. 4 ml'
                }
              />
            </div>
          )}
          <AlcanceSelectField
            label="¿Altura especial / techos muy altos?"
            required
            value={data.alturaEspecial}
            options={ALTURA}
            onChange={(v) =>
              patch({
                alturaEspecial: v as AlcancePladurPayload['alturaEspecial'],
              })
            }
          />
          <AlcanceSelectField
            label="Instalaciones en el pladur"
            required
            value={data.instalaciones}
            options={INSTALACIONES}
            onChange={(v) =>
              patch({
                instalaciones: v as AlcancePladurPayload['instalaciones'],
              })
            }
          />
          <AlcanceSelectField
            label="¿Hasta dónde llega el trabajo?"
            required
            value={data.acabado}
            options={ACABADO}
            onChange={(v) =>
              patch({ acabado: v as AlcancePladurPayload['acabado'] })
            }
          />
          <AlcanceSelectField
            label="¿Ascensor para placas?"
            required
            value={data.ascensor}
            options={SI_NO_SE}
            onChange={(v) =>
              patch({ ascensor: v as AlcancePladurPayload['ascensor'] })
            }
          />
          <div>
            <AlcanceFieldLabel>
              ¿Algo crítico (registro, local comercial, plazos)?
            </AlcanceFieldLabel>
            <textarea
              className={alcanceInputClass}
              rows={3}
              maxLength={400}
              value={data.notas || ''}
              onChange={(e) => patch({ notas: e.target.value.slice(0, 400) })}
            />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <p className="text-sm text-brand-text-body">
            Fotos del espacio o techo actual, croquis de tabique y foto del
            rellano si no hay ascensor ayudan. No es obligatorio.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="sr-only"
              accept="image/jpeg,image/png,image/webp,application/pdf,.heic,.heif"
              onChange={(e) => {
                onFilesSelected(e.target.files);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-brand-text-heading hover:bg-gray-50"
              onClick={() => fileInputRef.current?.click()}
            >
              Elegir archivos
            </button>
            <span className="text-sm text-brand-text-body">
              {files.length === 0
                ? 'Ningún archivo seleccionado'
                : `${files.length} archivo${files.length === 1 ? '' : 's'}`}
            </span>
          </div>
          {fileError && <p className="text-sm text-red-600">{fileError}</p>}
          {files.length > 0 && (
            <ul className="text-sm space-y-1">
              {files.map((f, i) => (
                <li
                  key={`${f.name}-${i}`}
                  className="flex justify-between gap-2 border border-gray-200 rounded px-3 py-2"
                >
                  <span>
                    Adjuntado · {f.name} ({Math.round(f.size / 1024)} KB)
                  </span>
                  <button
                    type="button"
                    className="text-brand-accent underline"
                    onClick={() =>
                      setFiles((prev) => prev.filter((_, idx) => idx !== i))
                    }
                  >
                    Quitar
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <AlcanceReviewBlocks
            serviceLabel={PLADUR_SERVICE_LABEL}
            sections={buildPladurReviewSections(
              data,
              files.map((f) => f.name),
            )}
            onEditStep={(s) => setStep(s)}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <AlcanceFieldLabel required>Nombre</AlcanceFieldLabel>
              <input
                className={alcanceInputClass}
                value={data.nombre}
                onChange={(e) => patch({ nombre: e.target.value })}
                autoComplete="given-name"
              />
            </div>
            <div>
              <AlcanceFieldLabel required>Apellidos</AlcanceFieldLabel>
              <input
                className={alcanceInputClass}
                value={data.apellidos}
                onChange={(e) => patch({ apellidos: e.target.value })}
                autoComplete="family-name"
              />
            </div>
          </div>
          <div>
            <AlcanceFieldLabel required>Teléfono</AlcanceFieldLabel>
            <input
              className={alcanceInputClass}
              value={data.phone}
              onChange={(e) => patch({ phone: e.target.value })}
            />
          </div>
          <div>
            <AlcanceFieldLabel required>Email</AlcanceFieldLabel>
            <input
              className={alcanceInputClass}
              type="email"
              required
              value={data.email || ''}
              onChange={(e) => patch({ email: e.target.value })}
            />
          </div>
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="alcance-pladur-privacy"
              checked={privacyConsent}
              onChange={(e) => {
                markStarted();
                setPrivacyConsent(e.target.checked);
              }}
              className="mt-1 h-4 w-4 text-brand-accent rounded"
            />
            <label
              htmlFor="alcance-pladur-privacy"
              className="text-sm text-brand-text-body"
            >
              He leído la{' '}
              <a
                href="/privacidad"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-accent hover:underline font-medium"
              >
                Política de Privacidad
              </a>{' '}
              y consiento el tratamiento de estos datos para preparar un
              presupuesto de pladur y falsos techos.{' '}
              <span className="text-red-500">*</span>
            </label>
          </div>
          {turnstileSiteKey && (
            <div>
              <div ref={turnstileRef} className="cf-challenge" />
              {turnstileError && (
                <p className="mt-1 text-sm text-red-600">{turnstileError}</p>
              )}
            </div>
          )}
        </div>
      )}

      {stepError && <p className="text-sm text-red-600">{stepError}</p>}
      {submitStatus.type === 'error' && (
        <div className="p-4 rounded-md bg-red-50 text-red-800 border border-red-200">
          {submitStatus.message}
        </div>
      )}

      <AlcanceNavButtons
        step={step}
        lastStep={STEPS.length - 1}
        isSubmitting={isSubmitting}
        onBack={goBack}
        onNext={goNext}
      />
    </form>
  );
}
