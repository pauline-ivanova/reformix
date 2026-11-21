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
  EMPTY_PAPEL_PAYLOAD,
  PAPEL_SERVICE_LABEL,
  PAPEL_SLUG,
  buildPapelReviewSections,
  habitadaFromUso,
  mergePapelDraftAnswers,
  showsTipoPapel,
  toPapelDraftAnswers,
  type AlcancePapelPayload,
  type PapelDraftAnswers,
  type PapelEstancia,
  type PapelUsoDuranteObra,
} from '@/lib/alcance-papel';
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
  { value: 'colocacion-nueva', label: 'Colocación nueva' },
  { value: 'retirada-y-colocacion', label: 'Retirada + colocación' },
  { value: 'solo-retirada', label: 'Solo retirada' },
  { value: 'reparacion-parcial', label: 'Reparación parcial' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const ESTADO_BASE: AlcanceSelectOption[] = [
  { value: 'pladur-listo', label: 'Pladur listo' },
  { value: 'pintura-lisa', label: 'Pintura lisa' },
  { value: 'papel-antiguo', label: 'Papel antiguo' },
  { value: 'irregular', label: 'Irregular (gotelé, grietas, parches)' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const CORRECCION: AlcanceSelectOption[] = [
  { value: 'no-necesaria', label: 'No necesaria' },
  { value: 'imprimacion', label: 'Imprimación' },
  { value: 'alisar-parcial', label: 'Alisar parcial' },
  { value: 'alisar-completo', label: 'Alisar completo' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const APORTE: AlcanceSelectOption[] = [
  { value: 'cliente-ya-tiene', label: 'Cliente (ya tiene)' },
  { value: 'cliente-por-elegir', label: 'Cliente (por elegir)' },
  { value: 'reformix', label: 'Aporta Reformix' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const TIPO_PAPEL: AlcanceSelectOption[] = [
  { value: 'rollo-53cm', label: 'Rollo 53 cm' },
  { value: 'rollo-1m', label: 'Rollo 1 m' },
  { value: 'vinilico', label: 'Vinílico' },
  { value: 'textil-fibra', label: 'Textil / fibra' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const ZONA_HUMEDA: AlcanceSelectOption[] = [
  { value: 'no', label: 'No' },
  { value: 'si-aviso', label: 'Sí (zona salpicadura)' },
  { value: 'solo-aseo-seco', label: 'Solo aseo seco' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const TAMANO_MODO: AlcanceSelectOption[] = [
  { value: 'm2-aprox', label: 'm² aproximados' },
  { value: 'num-estancias', label: 'Nº de estancias' },
  { value: 'adjunto', label: 'Adjunto plano / croquis' },
  { value: 'medir-visita', label: 'Medir en visita' },
];

const ESTANCIAS: { value: PapelEstancia; label: string }[] = [
  { value: 'dormitorios', label: 'Dormitorios' },
  { value: 'salon', label: 'Salón' },
  { value: 'pasillo', label: 'Pasillo' },
  { value: 'recibidor', label: 'Recibidor' },
  { value: 'otro', label: 'Otro' },
];

const USO_OBRA: AlcanceSelectOption[] = [
  { value: 'vacio', label: 'Vivienda vacía' },
  { value: 'viviendo-por-estancias', label: 'Viviendo por estancias' },
  { value: 'proteccion-muebles', label: 'Con protección de muebles' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const SI_NO_SE: AlcanceSelectOption[] = [
  { value: 'si', label: 'Sí' },
  { value: 'no', label: 'No' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

export default function AlcancePapelForm() {
  const [step, setStep] = useState(0);
  const [draftId, setDraftId] = useState('');
  const [data, setData] = useState<AlcancePapelPayload>(EMPTY_PAPEL_PAYLOAD);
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
  const serviceDim = 'alcance-instalacion-papel-pintado';
  const contactStep = STEPS.length - 1;

  useEffect(() => {
    trackPageVisit();
    const existing = loadLatestAlcanceDraft(PAPEL_SLUG);
    if (existing) {
      setDraftId(existing.draftId);
      setData(
        mergePapelDraftAnswers(
          existing.answers as Partial<PapelDraftAnswers>,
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
      toPapelDraftAnswers({ ...data, privacyConsent: false }),
      PAPEL_SLUG,
    );
  }, [data, draftId]);

  const markStarted = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    trackFormStart({ service: serviceDim });
  };

  const patch = (partial: Partial<AlcancePapelPayload>) => {
    markStarted();
    setData((prev) => ({ ...prev, ...partial }));
    setStepError(null);
  };

  const setUsoDuranteObra = (value: PapelUsoDuranteObra) => {
    patch({
      usoDuranteObra: value,
      habitada: habitadaFromUso(value),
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
        !data.estadoBase ||
        !data.correccionBase ||
        !data.aportePapel ||
        !data.zonaHumeda
      ) {
        return 'Completa el alcance y la base.';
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
      if (!data.tamanoModo || !data.usoDuranteObra || !data.ascensor) {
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

  const toggleEstancia = (value: PapelEstancia) => {
    markStarted();
    setData((prev) => {
      const has = prev.estancias.includes(value);
      if (has) {
        return {
          ...prev,
          estancias: prev.estancias.filter((e) => e !== value),
        };
      }
      if (prev.estancias.length >= 6) return prev;
      return { ...prev, estancias: [...prev.estancias, value] };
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
          habitada: data.habitada || habitadaFromUso(data.usoDuranteObra),
          service: PAPEL_SLUG,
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
        clearAlcanceDraft(draftId, PAPEL_SLUG);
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
    municipioMatches.length > 0 ? 'alcance-papel-municipio' : undefined;
  const showTipo = showsTipoPapel(data.alcanceTipo);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {draftRestored && (
        <AlcanceDraftBanner onDismiss={() => setDraftRestored(false)} />
      )}
      <AlcanceStepProgress step={step} steps={STEPS} />

      {step === 0 && (
        <div className="space-y-5">
          <AlcanceSelectField
            label="¿Qué trabajo necesitáis?"
            required
            value={data.alcanceTipo}
            options={ALCANCE_TIPO}
            onChange={(v) =>
              patch({
                alcanceTipo: v as AlcancePapelPayload['alcanceTipo'],
                tipoPapel:
                  v === 'solo-retirada'
                    ? ''
                    : data.tipoPapel,
              })
            }
          />
          <AlcanceSelectField
            label="¿Cómo está la pared ahora?"
            required
            value={data.estadoBase}
            options={ESTADO_BASE}
            onChange={(v) =>
              patch({
                estadoBase: v as AlcancePapelPayload['estadoBase'],
              })
            }
          />
          <AlcanceSelectField
            label="Preparación de la base"
            required
            value={data.correccionBase}
            options={CORRECCION}
            onChange={(v) =>
              patch({
                correccionBase: v as AlcancePapelPayload['correccionBase'],
              })
            }
          />
          <AlcanceSelectField
            label="¿Quién aporta el papel?"
            required
            value={data.aportePapel}
            options={APORTE}
            onChange={(v) =>
              patch({
                aportePapel: v as AlcancePapelPayload['aportePapel'],
              })
            }
          />
          {showTipo && (
            <AlcanceSelectField
              label="Formato / tipo (si ya lo sabéis)"
              value={data.tipoPapel}
              options={TIPO_PAPEL}
              onChange={(v) =>
                patch({
                  tipoPapel: v as AlcancePapelPayload['tipoPapel'],
                })
              }
            />
          )}
          <AlcanceSelectField
            label="¿Incluye baño o cocina (zona salpicadura)?"
            required
            value={data.zonaHumeda}
            options={ZONA_HUMEDA}
            onChange={(v) =>
              patch({
                zonaHumeda: v as AlcancePapelPayload['zonaHumeda'],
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
                patch({ urgencia: v as AlcancePapelPayload['urgencia'] })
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
                patch({ horario: v as AlcancePapelPayload['horario'] })
              }
            />
          </div>
          <AlcanceSelectField
            label="¿Cómo conocéis la superficie?"
            required
            value={data.tamanoModo}
            options={TAMANO_MODO}
            onChange={(v) =>
              patch({ tamanoModo: v as AlcancePapelPayload['tamanoModo'] })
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
                  data.tamanoModo === 'm2-aprox' ? 'ej. 28 m²' : 'ej. 2'
                }
              />
            </div>
          )}
          <div>
            <AlcanceFieldLabel>Estancias a empapelar</AlcanceFieldLabel>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ESTANCIAS.map((opt) => (
                <label
                  key={opt.value}
                  className="flex items-center gap-2 border border-gray-200 rounded-md px-3 py-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={data.estancias.includes(opt.value)}
                    onChange={() => toggleEstancia(opt.value)}
                  />
                  <span className="text-sm">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
          <AlcanceSelectField
            label="Durante el trabajo"
            required
            value={data.usoDuranteObra}
            options={USO_OBRA}
            onChange={(v) => setUsoDuranteObra(v as PapelUsoDuranteObra)}
          />
          <AlcanceSelectField
            label="¿Ascensor para material?"
            required
            value={data.ascensor}
            options={SI_NO_SE}
            onChange={(v) =>
              patch({ ascensor: v as AlcancePapelPayload['ascensor'] })
            }
          />
          <div>
            <AlcanceFieldLabel>
              ¿Encuentros difíciles, techos altos, plazos?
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
            Fotos de la pared (esquinas, gotelé/papel viejo), foto o link del
            papel elegido y croquis si hay varias habitaciones ayudan. No es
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
            serviceLabel={PAPEL_SERVICE_LABEL}
            sections={buildPapelReviewSections(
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
              id="alcance-papel-privacy"
              checked={privacyConsent}
              onChange={(e) => {
                markStarted();
                setPrivacyConsent(e.target.checked);
              }}
              className="mt-1 h-4 w-4 text-brand-accent rounded"
            />
            <label
              htmlFor="alcance-papel-privacy"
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
              presupuesto de instalación de papel pintado.{' '}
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
