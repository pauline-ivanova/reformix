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
  EMPTY_PINTURA_PAYLOAD,
  PINTURA_SERVICE_LABEL,
  PINTURA_SLUG,
  buildPinturaReviewSections,
  habitadaFromVivienda,
  mergePinturaDraftAnswers,
  needsEstancias,
  toPinturaDraftAnswers,
  type AlcancePinturaPayload,
  type PinturaDraftAnswers,
  type PinturaEstancia,
  type PinturaViviendaHabitada,
} from '@/lib/alcance-pintura';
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

const ALCANCE_TIPO: AlcanceSelectOption[] = [
  { value: 'vivienda-completa', label: 'Vivienda completa' },
  { value: 'varias-estancias', label: 'Varias estancias' },
  { value: 'una-estancia', label: 'Una estancia' },
  { value: 'solo-techos', label: 'Solo techos' },
  { value: 'solo-carpinteria', label: 'Solo carpintería' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const ESTANCIAS: { value: PinturaEstancia; label: string }[] = [
  { value: 'salon', label: 'Salón' },
  { value: 'dormitorios', label: 'Dormitorios' },
  { value: 'pasillo', label: 'Pasillo' },
  { value: 'cocina', label: 'Cocina' },
  { value: 'bano', label: 'Baño' },
  { value: 'otro', label: 'Otro' },
];

const ESTADO_SOPORTE: AlcanceSelectOption[] = [
  { value: 'listo', label: 'Listo (lisas, sin obra reciente)' },
  { value: 'grietas-masilla', label: 'Grietas / necesita masilla' },
  { value: 'post-obra', label: 'Post-obra (pladur/alisado reciente)' },
  { value: 'manchas-humedad', label: 'Manchas / humedad' },
  { value: 'papel-o-temple', label: 'Papel o temple' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const PREPARACION: AlcanceSelectOption[] = [
  { value: 'completa', label: 'Completa (masilla, lijado, imprimación)' },
  { value: 'ligera', label: 'Ligera' },
  { value: 'solo-pintar', label: 'Solo pintar' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const CARPINTERIA: AlcanceSelectOption[] = [
  { value: 'no', label: 'No' },
  { value: 'puertas-y-marcos', label: 'Puertas y marcos' },
  { value: 'solo-puertas', label: 'Solo puertas' },
  { value: 'radiadores', label: 'Radiadores' },
  { value: 'puertas-y-radiadores', label: 'Puertas y radiadores' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const MATERIAL: AlcanceSelectOption[] = [
  { value: 'reformix', label: 'Aporta Reformix' },
  { value: 'cliente', label: 'Aporta el cliente' },
  { value: 'cliente-color-elegido', label: 'Cliente (color ya elegido)' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const TAMANO_MODO: AlcanceSelectOption[] = [
  { value: 'm2-aprox', label: 'm² aproximados' },
  { value: 'num-estancias', label: 'Nº de estancias' },
  { value: 'adjunto', label: 'Adjunto plano / croquis' },
  { value: 'medir-visita', label: 'Medir en visita' },
];

const VIVIENDA: AlcanceSelectOption[] = [
  { value: 'si-proteccion', label: 'Sí, con protección de muebles/suelos' },
  { value: 'vacio', label: 'Vivienda vacía' },
  { value: 'por-estancias', label: 'Por estancias / turnos' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const SI_NO_SE: AlcanceSelectOption[] = [
  { value: 'si', label: 'Sí' },
  { value: 'no', label: 'No' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcancePinturaForm() {
  const [step, setStep] = useState(0);
  const [draftId, setDraftId] = useState('');
  const [data, setData] = useState<AlcancePinturaPayload>(EMPTY_PINTURA_PAYLOAD);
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
  const serviceDim = 'alcance-pintura-interior';
  const contactStep = STEPS.length - 1;

  useEffect(() => {
    trackPageVisit();
    const existing = loadLatestAlcanceDraft(PINTURA_SLUG);
    if (existing) {
      setDraftId(existing.draftId);
      setData(
        mergePinturaDraftAnswers(
          existing.answers as Partial<PinturaDraftAnswers>,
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
      toPinturaDraftAnswers({ ...data, privacyConsent: false }),
      PINTURA_SLUG,
    );
  }, [data, draftId]);

  const markStarted = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    trackFormStart({ service: serviceDim });
  };

  const patch = (partial: Partial<AlcancePinturaPayload>) => {
    markStarted();
    setData((prev) => ({ ...prev, ...partial }));
    setStepError(null);
  };

  const setViviendaHabitada = (value: PinturaViviendaHabitada) => {
    patch({
      viviendaHabitada: value,
      habitada: habitadaFromVivienda(value),
    });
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
        !data.alcanceTipo ||
        !data.estadoSoporte ||
        !data.preparacion ||
        !data.carpinteria ||
        !data.materialPintura
      ) {
        return 'Completa el alcance y el soporte.';
      }
      if (needsEstancias(data.alcanceTipo) && data.estancias.length === 0) {
        return 'Indica las estancias a pintar.';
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
      if (!data.urgencia || !data.horario) {
        return 'Completa urgencia y horario.';
      }
      if (!data.tamanoModo || !data.viviendaHabitada || !data.ascensor) {
        return 'Completa superficie, ocupación y ascensor.';
      }
      if (
        (data.tamanoModo === 'm2-aprox' || data.tamanoModo === 'num-estancias') &&
        !data.tamanoValor?.trim()
      ) {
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
          habitada: data.habitada || habitadaFromVivienda(data.viviendaHabitada),
          service: PINTURA_SLUG,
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
        clearAlcanceDraft(draftId, PINTURA_SLUG);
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
    municipioMatches.length > 0 ? 'alcance-pintura-municipio' : undefined;
  const showEstancias = needsEstancias(data.alcanceTipo);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {draftRestored && (
        <AlcanceDraftBanner onDismiss={() => setDraftRestored(false)} />
      )}
      <AlcanceStepProgress step={step} steps={STEPS} />

      {step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField
            label="¿Qué hay que pintar?"
            required
            value={data.alcanceTipo}
            options={ALCANCE_TIPO}
            onChange={(v) =>
              patch({
                alcanceTipo: v as AlcancePinturaPayload['alcanceTipo'],
                estancias:
                  v === 'vivienda-completa' || v === 'solo-carpinteria'
                    ? []
                    : data.estancias,
              })
            }
          />
          {showEstancias && (
            <div>
              <AlcanceFieldLabel required>Estancias</AlcanceFieldLabel>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ESTANCIAS.map((opt) => (
                  <label
                    key={opt.value}
                    className="flex items-center gap-2 border border-gray-200 rounded-md px-3 py-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={data.estancias.includes(opt.value)}
                      onChange={() => {
                        markStarted();
                        setData((prev) => {
                          const has = prev.estancias.includes(opt.value);
                          return {
                            ...prev,
                            estancias: has
                              ? prev.estancias.filter((e) => e !== opt.value)
                              : [...prev.estancias, opt.value],
                          };
                        });
                        setStepError(null);
                      }}
                    />
                    <span className="text-sm">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
          <AlcanceSelectField
            label="Estado actual de paredes/techos"
            required
            value={data.estadoSoporte}
            options={ESTADO_SOPORTE}
            onChange={(v) =>
              patch({
                estadoSoporte: v as AlcancePinturaPayload['estadoSoporte'],
              })
            }
          />
          <AlcanceSelectField
            label="¿Qué preparación necesitáis?"
            required
            value={data.preparacion}
            options={PREPARACION}
            onChange={(v) =>
              patch({
                preparacion: v as AlcancePinturaPayload['preparacion'],
              })
            }
          />
          <AlcanceSelectField
            label="¿Qué carpintería se pinta?"
            required
            value={data.carpinteria}
            options={CARPINTERIA}
            onChange={(v) =>
              patch({
                carpinteria: v as AlcancePinturaPayload['carpinteria'],
              })
            }
          />
          <AlcanceSelectField
            label="¿Quién aporta la pintura?"
            required
            value={data.materialPintura}
            options={MATERIAL}
            onChange={(v) =>
              patch({
                materialPintura: v as AlcancePinturaPayload['materialPintura'],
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
                patch({ urgencia: v as AlcancePinturaPayload['urgencia'] })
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
                patch({ horario: v as AlcancePinturaPayload['horario'] })
              }
            />
          </div>
          <AlcanceSelectField
            label="¿Cómo estimáis la superficie?"
            required
            value={data.tamanoModo}
            options={TAMANO_MODO}
            onChange={(v) =>
              patch({ tamanoModo: v as AlcancePinturaPayload['tamanoModo'] })
            }
          />
          {(data.tamanoModo === 'm2-aprox' ||
            data.tamanoModo === 'num-estancias') && (
            <div>
              <AlcanceFieldLabel required>
                {data.tamanoModo === 'm2-aprox' ? 'm² aproximados' : 'Nº de estancias'}
              </AlcanceFieldLabel>
              <input
                className={alcanceInputClass}
                value={data.tamanoValor || ''}
                onChange={(e) => patch({ tamanoValor: e.target.value })}
                placeholder={
                  data.tamanoModo === 'm2-aprox' ? 'ej. 85 m²' : 'ej. 3'
                }
              />
            </div>
          )}
          <AlcanceSelectField
            label="Durante la pintura, ¿se vive en casa?"
            required
            value={data.viviendaHabitada}
            options={VIVIENDA}
            onChange={(v) =>
              setViviendaHabitada(v as PinturaViviendaHabitada)
            }
          />
          <AlcanceSelectField
            label="¿Ascensor para material?"
            required
            value={data.ascensor}
            options={SI_NO_SE}
            onChange={(v) =>
              patch({ ascensor: v as AlcancePinturaPayload['ascensor'] })
            }
          />
          <div>
            <AlcanceFieldLabel>
              ¿Algo crítico (techos altos, estuco, plazos)?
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
            Fotos de paredes/techos (defecto + vista general), plano o
            referencia de color ayudan. No es obligatorio.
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
            serviceLabel={PINTURA_SERVICE_LABEL}
            sections={buildPinturaReviewSections(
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
              id="alcance-pintura-privacy"
              checked={privacyConsent}
              onChange={(e) => {
                markStarted();
                setPrivacyConsent(e.target.checked);
              }}
              className="mt-1 h-4 w-4 text-brand-accent rounded"
            />
            <label
              htmlFor="alcance-pintura-privacy"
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
              presupuesto de pintura interior.{' '}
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
