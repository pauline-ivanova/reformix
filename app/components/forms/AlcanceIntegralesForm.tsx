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
  EMPTY_INTEGRALES_PAYLOAD,
  INTEGRALES_SERVICE_LABEL,
  INTEGRALES_SLUG,
  buildIntegralesReviewSections,
  habitadaFromVivir,
  mergeIntegralesDraftAnswers,
  showsEstanciasTocadas,
  showsNumBanos,
  toIntegralesDraftAnswers,
  type AlcanceIntegralesPayload,
  type IntegralesAlcanceTipo,
  type IntegralesDraftAnswers,
  type IntegralesEstancia,
  type IntegralesHumedas,
  type IntegralesVivir,
} from '@/lib/alcance-integrales';
import {
  MAX_ALCANCE_FILE_BYTES,
  MAX_ALCANCE_FILES,
  filterMunicipioSuggestions,
  isAlcanceMimeAllowed,
  isValidCodigoPostalES,
} from '@/lib/alcance-shared';
import { trackFormError, trackFormStart, trackFormSubmit } from '@/lib/ga4';
import { readVisitTrail, trackPageVisit } from '@/lib/visit-trail';

const STEPS = ['Alcance', 'Obra', 'Documentos', 'Contacto'] as const;

const ALCANCE_TIPO: AlcanceSelectOption[] = [
  { value: 'integral-completa', label: 'Integral completa' },
  { value: 'parcial-varias-estancias', label: 'Parcial (varias estancias)' },
  { value: 'redistribucion-foco', label: 'Redistribución (tirar/abrir)' },
  { value: 'acabados-sin-tirar', label: 'Acabados sin tirar tabiques' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const METROS_PISO: AlcanceSelectOption[] = [
  { value: 'hasta-60', label: 'Hasta 60 m²' },
  { value: '60-80', label: '60–80 m²' },
  { value: '80-100', label: '80–100 m²' },
  { value: '100-120', label: '100–120 m²' },
  { value: 'mas-120', label: 'Más de 120 m²' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const REDISTRIBUCION: AlcanceSelectOption[] = [
  { value: 'no', label: 'No' },
  { value: 'abrir-cocina', label: 'Abrir cocina' },
  { value: 'tirar-tabiques', label: 'Tirar tabiques' },
  { value: 'cambiar-mucho', label: 'Cambiar mucho' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const INCLUYE_HUMEDAS: AlcanceSelectOption[] = [
  { value: 'cocina-y-banos', label: 'Cocina y baños' },
  { value: 'solo-cocina', label: 'Solo cocina' },
  { value: 'solo-banos', label: 'Solo baños' },
  { value: 'ninguna', label: 'Ninguna' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const NUM_BANOS: AlcanceSelectOption[] = [
  { value: '0', label: '0' },
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3+', label: '3+' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const ESTANCIAS: { value: IntegralesEstancia; label: string }[] = [
  { value: 'cocina', label: 'Cocina' },
  { value: 'banos', label: 'Baños' },
  { value: 'salon', label: 'Salón' },
  { value: 'dormitorios', label: 'Dormitorios' },
  { value: 'pasillo', label: 'Pasillo' },
  { value: 'otro', label: 'Otro' },
];

const MATERIALES: AlcanceSelectOption[] = [
  { value: 'reformix-llave', label: 'Reformix llave en mano' },
  { value: 'cliente-mixto', label: 'Cliente mixto' },
  { value: 'cliente-casi-todo', label: 'Cliente casi todo' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const ESTADO_VIVIENDA: AlcanceSelectOption[] = [
  { value: 'vacio', label: 'Vacío' },
  { value: 'habitado', label: 'Habitado' },
  { value: 'obra-empezada', label: 'Obra empezada' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const VIVIR_DURANTE: AlcanceSelectOption[] = [
  { value: 'no', label: 'No' },
  { value: 'si', label: 'Sí' },
  { value: 'parcial-fases', label: 'Parcial / por fases' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const PLANO: AlcanceSelectOption[] = [
  { value: 'si-adjunto', label: 'Sí (adjunto)' },
  { value: 'solo-fotos', label: 'Solo fotos' },
  { value: 'medir-visita', label: 'Medir en visita' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const SI_NO_SE: AlcanceSelectOption[] = [
  { value: 'si', label: 'Sí' },
  { value: 'no', label: 'No' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcanceIntegralesForm() {
  const [step, setStep] = useState(0);
  const [draftId, setDraftId] = useState('');
  const [data, setData] = useState<AlcanceIntegralesPayload>(
    EMPTY_INTEGRALES_PAYLOAD,
  );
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
  const serviceDim = 'alcance-reformas-integrales-pisos';
  const contactStep = STEPS.length - 1;

  useEffect(() => {
    trackPageVisit();
    const existing = loadLatestAlcanceDraft(INTEGRALES_SLUG);
    if (existing) {
      setDraftId(existing.draftId);
      setData(
        mergeIntegralesDraftAnswers(
          existing.answers as Partial<IntegralesDraftAnswers>,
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
      toIntegralesDraftAnswers({ ...data, privacyConsent: false }),
      INTEGRALES_SLUG,
    );
  }, [data, draftId]);

  const markStarted = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    trackFormStart({ service: serviceDim });
  };

  const patch = (partial: Partial<AlcanceIntegralesPayload>) => {
    markStarted();
    setData((prev) => ({ ...prev, ...partial }));
    setStepError(null);
  };

  const setVivirDuranteObra = (value: IntegralesVivir) => {
    patch({
      vivirDuranteObra: value,
      habitada: habitadaFromVivir(value),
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
        !data.metrosPiso ||
        !data.redistribucion ||
        !data.incluyeHumedas ||
        !data.materiales
      ) {
        return 'Completa el alcance del piso.';
      }
      if (
        showsEstanciasTocadas(data.alcanceTipo) &&
        data.estanciasTocadas.length === 0
      ) {
        return 'Indica las estancias que entran en la reforma.';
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
      if (
        !data.estadoVivienda ||
        !data.vivirDuranteObra ||
        !data.plano ||
        !data.ascensor ||
        !data.descarga
      ) {
        return 'Completa obra y convivencia.';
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

  const toggleEstancia = (value: IntegralesEstancia) => {
    markStarted();
    setData((prev) => {
      const has = prev.estanciasTocadas.includes(value);
      if (has) {
        return {
          ...prev,
          estanciasTocadas: prev.estanciasTocadas.filter((e) => e !== value),
        };
      }
      if (prev.estanciasTocadas.length >= 6) return prev;
      return {
        ...prev,
        estanciasTocadas: [...prev.estanciasTocadas, value],
      };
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
          habitada:
            data.habitada || habitadaFromVivir(data.vivirDuranteObra),
          service: INTEGRALES_SLUG,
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
        clearAlcanceDraft(draftId, INTEGRALES_SLUG);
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
    municipioMatches.length > 0 ? 'alcance-integrales-municipio' : undefined;
  const showEstancias = showsEstanciasTocadas(data.alcanceTipo);
  const showNumBanosField = showsNumBanos(data.incluyeHumedas);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {draftRestored && (
        <AlcanceDraftBanner onDismiss={() => setDraftRestored(false)} />
      )}
      <AlcanceStepProgress step={step} steps={STEPS} />

      {step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField
            label="¿Qué tipo de reforma buscáis?"
            required
            value={data.alcanceTipo}
            options={ALCANCE_TIPO}
            onChange={(v) => {
              const next = v as IntegralesAlcanceTipo;
              patch({
                alcanceTipo: next,
                estanciasTocadas: showsEstanciasTocadas(next)
                  ? data.estanciasTocadas
                  : [],
              });
            }}
          />
          <AlcanceSelectField
            label="m² aprox. del piso"
            required
            value={data.metrosPiso}
            options={METROS_PISO}
            onChange={(v) =>
              patch({ metrosPiso: v as AlcanceIntegralesPayload['metrosPiso'] })
            }
          />
          <AlcanceSelectField
            label="¿Se cambia la distribución?"
            required
            value={data.redistribucion}
            options={REDISTRIBUCION}
            onChange={(v) =>
              patch({
                redistribucion: v as AlcanceIntegralesPayload['redistribucion'],
              })
            }
          />
          <AlcanceSelectField
            label="¿Entran cocina y/o baños en esta reforma?"
            required
            value={data.incluyeHumedas}
            options={INCLUYE_HUMEDAS}
            onChange={(v) => {
              const next = v as IntegralesHumedas;
              patch({
                incluyeHumedas: next,
                numBanos: showsNumBanos(next) ? data.numBanos : '',
              });
            }}
          />
          {showNumBanosField && (
            <AlcanceSelectField
              label="¿Cuántos baños / aseos se tocan?"
              value={data.numBanos}
              options={NUM_BANOS}
              onChange={(v) =>
                patch({
                  numBanos: v as AlcanceIntegralesPayload['numBanos'],
                })
              }
            />
          )}
          {showEstancias && (
            <div>
              <AlcanceFieldLabel required>¿Qué estancias entran?</AlcanceFieldLabel>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ESTANCIAS.map((opt) => (
                  <label
                    key={opt.value}
                    className="flex items-center gap-2 border border-gray-200 rounded-md px-3 py-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={data.estanciasTocadas.includes(opt.value)}
                      onChange={() => toggleEstancia(opt.value)}
                    />
                    <span className="text-sm">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
          <AlcanceSelectField
            label="¿Quién aporta materiales principales?"
            required
            value={data.materiales}
            options={MATERIALES}
            onChange={(v) =>
              patch({
                materiales: v as AlcanceIntegralesPayload['materiales'],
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
                patch({ urgencia: v as AlcanceIntegralesPayload['urgencia'] })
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
                patch({ horario: v as AlcanceIntegralesPayload['horario'] })
              }
            />
          </div>
          <AlcanceSelectField
            label="Estado actual del piso"
            required
            value={data.estadoVivienda}
            options={ESTADO_VIVIENDA}
            onChange={(v) =>
              patch({
                estadoVivienda: v as AlcanceIntegralesPayload['estadoVivienda'],
              })
            }
          />
          <AlcanceSelectField
            label="¿Pensáis vivir en el piso durante la obra?"
            required
            value={data.vivirDuranteObra}
            options={VIVIR_DURANTE}
            onChange={(v) => setVivirDuranteObra(v as IntegralesVivir)}
          />
          <AlcanceSelectField
            label="¿Tenéis plano o croquis?"
            required
            value={data.plano}
            options={PLANO}
            onChange={(v) =>
              patch({ plano: v as AlcanceIntegralesPayload['plano'] })
            }
          />
          <AlcanceSelectField
            label="¿Ascensor para escombros?"
            required
            value={data.ascensor}
            options={SI_NO_SE}
            onChange={(v) =>
              patch({ ascensor: v as AlcanceIntegralesPayload['ascensor'] })
            }
          />
          <AlcanceSelectField
            label="¿Descarga / contenedor cerca?"
            required
            value={data.descarga}
            options={SI_NO_SE}
            onChange={(v) =>
              patch({ descarga: v as AlcanceIntegralesPayload['descarga'] })
            }
          />
          <div>
            <AlcanceFieldLabel>
              ¿Algo crítico (comunidad estricta, plazos de mudanza, estructura)?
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
            Fotos generales (salón, cocina, baño, pasillo), plano o croquis si
            lo tenéis y nota de comunidad o licencia si ya la tenéis ayudan. No es
            obligatorio.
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
            serviceLabel={INTEGRALES_SERVICE_LABEL}
            sections={buildIntegralesReviewSections(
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
              id="alcance-integrales-privacy"
              checked={privacyConsent}
              onChange={(e) => {
                markStarted();
                setPrivacyConsent(e.target.checked);
              }}
              className="mt-1 h-4 w-4 text-brand-accent rounded"
            />
            <label
              htmlFor="alcance-integrales-privacy"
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
              presupuesto de reforma integral del piso.{' '}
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