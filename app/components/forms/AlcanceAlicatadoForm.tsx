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
  ALICATADO_SERVICE_LABEL,
  ALICATADO_SLUG,
  EMPTY_ALICATADO_PAYLOAD,
  buildAlicatadoReviewSections,
  mergeAlicatadoDraftAnswers,
  toAlicatadoDraftAnswers,
  type AlcanceAlicatadoPayload,
  type AlicatadoDraftAnswers,
} from '@/lib/alcance-alicatado';
import {
  MAX_ALCANCE_FILE_BYTES,
  MAX_ALCANCE_FILES,
  filterMunicipioSuggestions,
  isAlcanceMimeAllowed,
  isValidCodigoPostalES,
} from '@/lib/alcance-shared';
import { trackFormError, trackFormStart, trackFormSubmit } from '@/lib/ga4';
import { readVisitTrail, trackPageVisit } from '@/lib/visit-trail';

const STEPS = ['Alcance', 'Medidas', 'Documentos', 'Contacto'] as const;

const SUPERFICIE: AlcanceSelectOption[] = [
  { value: 'paredes', label: 'Paredes' },
  { value: 'suelo', label: 'Suelo' },
  { value: 'paredes-y-suelo', label: 'Paredes y suelo' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const ZONA: AlcanceSelectOption[] = [
  { value: 'bano', label: 'Baño' },
  { value: 'cocina', label: 'Cocina' },
  { value: 'ambas', label: 'Baño y cocina' },
  { value: 'otra-seca', label: 'Otra zona seca' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const SOPORTE: AlcanceSelectOption[] = [
  { value: 'derribo-reformix', label: 'Derribo Reformix (+ escombros)' },
  { value: 'derribo-cliente', label: 'Derribo cliente' },
  { value: 'sobre-antiguo', label: 'Sobre azulejo / suelo antiguo' },
  { value: 'soporte-nuevo', label: 'Soporte nuevo (obra reciente)' },
  { value: 'ya-retirado', label: 'Ya retirado' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const IMPERMEABILIZACION: AlcanceSelectOption[] = [
  { value: 'plato-ducha', label: 'Plato de ducha / pendientes' },
  { value: 'dudas-humedad', label: 'Dudas de humedad' },
  { value: 'no-necesaria', label: 'No necesaria' },
  { value: 'no-aplica', label: 'No aplica' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const FORMATO: AlcanceSelectOption[] = [
  { value: 'estandar', label: 'Estándar' },
  { value: 'gran-formato', label: 'Gran formato' },
  { value: 'rectificado', label: 'Rectificado' },
  { value: 'mosaico', label: 'Mosaico' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const APORTE_MATERIAL: AlcanceSelectOption[] = [
  { value: 'reformix', label: 'Aporta Reformix' },
  { value: 'cliente', label: 'Aporta el cliente' },
  { value: 'mixto', label: 'Mixto' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const TAMANO_MODO: AlcanceSelectOption[] = [
  { value: 'm2-aprox', label: 'm² aproximados' },
  { value: 'adjunto', label: 'Adjunto plano / croquis' },
  { value: 'medir-visita', label: 'Medir en visita' },
];

const SI_NO_SE: AlcanceSelectOption[] = [
  { value: 'si', label: 'Sí' },
  { value: 'no', label: 'No' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcanceAlicatadoForm() {
  const [step, setStep] = useState(0);
  const [draftId, setDraftId] = useState('');
  const [data, setData] = useState<AlcanceAlicatadoPayload>(EMPTY_ALICATADO_PAYLOAD);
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
  const serviceDim = 'alcance-alicatado';
  const contactStep = STEPS.length - 1;

  useEffect(() => {
    trackPageVisit();
    const existing = loadLatestAlcanceDraft(ALICATADO_SLUG);
    if (existing) {
      setDraftId(existing.draftId);
      setData(
        mergeAlicatadoDraftAnswers(
          existing.answers as Partial<AlicatadoDraftAnswers>,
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
      toAlicatadoDraftAnswers({ ...data, privacyConsent: false }),
      ALICATADO_SLUG,
    );
  }, [data, draftId]);

  const markStarted = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    trackFormStart({ service: serviceDim });
  };

  const patch = (partial: Partial<AlcanceAlicatadoPayload>) => {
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
        !data.superficie ||
        !data.zona ||
        !data.soporte ||
        !data.impermeabilizacion
      ) {
        return 'Completa el alcance y el soporte.';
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
        !data.formato ||
        !data.aporteMaterial ||
        !data.tamanoModo ||
        !data.ascensor ||
        !data.descarga
      ) {
        return 'Completa material y medidas.';
      }
      if (data.tamanoModo === 'm2-aprox' && !data.tamanoValor?.trim()) {
        return 'Indica los m² aproximados.';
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
          service: ALICATADO_SLUG,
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
        clearAlcanceDraft(draftId, ALICATADO_SLUG);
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
    municipioMatches.length > 0 ? 'alcance-alicatado-municipio' : undefined;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {draftRestored && (
        <AlcanceDraftBanner onDismiss={() => setDraftRestored(false)} />
      )}
      <AlcanceStepProgress step={step} steps={STEPS} />

      {step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField
            label="¿Qué hay que alicatar?"
            required
            value={data.superficie}
            options={SUPERFICIE}
            onChange={(v) =>
              patch({
                superficie: v as AlcanceAlicatadoPayload['superficie'],
              })
            }
          />
          <AlcanceSelectField
            label="¿En qué zona?"
            required
            value={data.zona}
            options={ZONA}
            onChange={(v) =>
              patch({ zona: v as AlcanceAlicatadoPayload['zona'] })
            }
          />
          <AlcanceSelectField
            label="¿Qué pasa con el revestimiento / suelo actual?"
            required
            value={data.soporte}
            options={SOPORTE}
            onChange={(v) =>
              patch({ soporte: v as AlcanceAlicatadoPayload['soporte'] })
            }
          />
          <AlcanceSelectField
            label="Impermeabilización / pendientes"
            required
            value={data.impermeabilizacion}
            options={IMPERMEABILIZACION}
            onChange={(v) =>
              patch({
                impermeabilizacion:
                  v as AlcanceAlicatadoPayload['impermeabilizacion'],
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
                patch({ urgencia: v as AlcanceAlicatadoPayload['urgencia'] })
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
                patch({ horario: v as AlcanceAlicatadoPayload['horario'] })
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
              patch({ habitada: v as AlcanceAlicatadoPayload['habitada'] })
            }
          />
          <AlcanceSelectField
            label="Formato del material"
            required
            value={data.formato}
            options={FORMATO}
            onChange={(v) =>
              patch({ formato: v as AlcanceAlicatadoPayload['formato'] })
            }
          />
          <AlcanceSelectField
            label="¿Quién aporta azulejos / suelo?"
            required
            value={data.aporteMaterial}
            options={APORTE_MATERIAL}
            onChange={(v) =>
              patch({
                aporteMaterial: v as AlcanceAlicatadoPayload['aporteMaterial'],
              })
            }
          />
          <AlcanceSelectField
            label="¿Cómo conocéis los m²?"
            required
            value={data.tamanoModo}
            options={TAMANO_MODO}
            onChange={(v) =>
              patch({ tamanoModo: v as AlcanceAlicatadoPayload['tamanoModo'] })
            }
          />
          {data.tamanoModo === 'm2-aprox' && (
            <div>
              <AlcanceFieldLabel required>m² aproximados</AlcanceFieldLabel>
              <input
                className={alcanceInputClass}
                value={data.tamanoValor || ''}
                onChange={(e) => patch({ tamanoValor: e.target.value })}
                placeholder="ej. 12 m²"
              />
            </div>
          )}
          <AlcanceSelectField
            label="¿Ascensor para material y escombros?"
            required
            value={data.ascensor}
            options={SI_NO_SE}
            onChange={(v) =>
              patch({ ascensor: v as AlcanceAlicatadoPayload['ascensor'] })
            }
          />
          <AlcanceSelectField
            label="¿Descarga cerca?"
            required
            value={data.descarga}
            options={SI_NO_SE}
            onChange={(v) =>
              patch({ descarga: v as AlcanceAlicatadoPayload['descarga'] })
            }
          />
          <div>
            <AlcanceFieldLabel>
              ¿Cortes especiales, desnivel, plazos?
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
            Fotos del estado actual (juntas, desniveles, humedad), ficha o foto
            del material si lo aportáis vosotros y croquis con medidas ayudan. No
            es obligatorio.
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
            serviceLabel={ALICATADO_SERVICE_LABEL}
            sections={buildAlicatadoReviewSections(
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
              id="alcance-alicatado-privacy"
              checked={privacyConsent}
              onChange={(e) => {
                markStarted();
                setPrivacyConsent(e.target.checked);
              }}
              className="mt-1 h-4 w-4 text-brand-accent rounded"
            />
            <label
              htmlFor="alcance-alicatado-privacy"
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
              presupuesto de alicatado y solados.{' '}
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