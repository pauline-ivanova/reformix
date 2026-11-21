'use client';

import { FormEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import {
  clearAlcanceDraft,
  createDraftId,
  loadLatestAlcanceDraft,
  saveAlcanceDraftAnswers,
} from '@/lib/alcance-draft';
import {
  COCINAS_SERVICE_LABEL,
  COCINAS_SLUG,
  EMPTY_COCINAS_PAYLOAD,
  buildCocinasReviewSections,
  mergeCocinasDraftAnswers,
  toCocinasDraftAnswers,
  type AlcanceCocinasPayload,
  type CocinasAcabado,
  type CocinasDraftAnswers,
} from '@/lib/alcance-cocinas';
import {
  MAX_ALCANCE_FILE_BYTES,
  MAX_ALCANCE_FILES,
  filterMunicipioSuggestions,
  isAlcanceMimeAllowed,
  isValidCodigoPostalES,
  type AlcanceReviewSection,
} from '@/lib/alcance-summary';
import { trackFormError, trackFormStart, trackFormSubmit } from '@/lib/ga4';
import { readVisitTrail, trackPageVisit } from '@/lib/visit-trail';

const STEPS = [
  'Alcance',
  'Técnica',
  'Medidas',
  'Documentos',
  'Contacto',
] as const;

const inputClass =
  'w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-accent focus:border-transparent';
const labelClass = 'block text-sm font-medium text-brand-text-heading mb-2';

type Opt = { value: string; label: string };

const ALCANCE_TIPO: Opt[] = [
  { value: 'integral', label: 'Integral (vaciar + instalaciones + muebles/acabados)' },
  { value: 'parcial-acabados', label: 'Parcial acabados (muebles se quedan)' },
  { value: 'muebles-encimera', label: 'Cambio de muebles ± encimera' },
  { value: 'solo-instalaciones', label: 'Solo instalaciones (sin muebles nuevos)' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const CAMBIO_LAYOUT: Opt[] = [
  { value: 'igual', label: 'Se mantiene la distribución' },
  { value: 'mover-agua', label: 'Mover agua (fregadero / lavavajillas / tomas)' },
  { value: 'abrir-salon', label: 'Abrir al salón / derribo' },
  { value: 'redistribuir', label: 'Redistribuir layout completo' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const MUEBLES_PLAN: Opt[] = [
  { value: 'nuevos-reformix', label: 'Muebles nuevos con Reformix' },
  { value: 'nuevos-cliente', label: 'Muebles nuevos del cliente' },
  { value: 'reutilizar', label: 'Reutilizar los actuales' },
  { value: 'no-aplica', label: 'No aplica' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const MATERIALES: Opt[] = [
  { value: 'reformix', label: 'Aporta Reformix' },
  { value: 'cliente', label: 'Aporta el cliente' },
  { value: 'mixto', label: 'Mixto' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const ENCIMERA: Opt[] = [
  { value: 'no-cambia', label: 'No cambia' },
  { value: 'laminada', label: 'Laminada (montaje con muebles)' },
  { value: 'piedra-cuarzo', label: 'Piedra / cuarzo (marmolista)' },
  { value: 'porcelanico', label: 'Porcelánico' },
  { value: 'no-lo-se', label: 'No lo sé' },
  { value: 'no-aplica', label: 'No aplica' },
];

const FONTANERIA: Opt[] = [
  { value: 'no-tocar', label: 'No tocar' },
  { value: 'mismas-tomas', label: 'Mismas tomas (solo conectar)' },
  { value: 'mover-tomas', label: 'Mover tomas' },
  { value: 'rehacer', label: 'Rehacer' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const ELECTRICIDAD: Opt[] = [
  { value: 'no-tocar', label: 'No tocar' },
  { value: 'mas-tomas', label: 'Más tomas' },
  { value: 'adaptar-placa-horno', label: 'Adaptar placa / horno' },
  { value: 'rehacer-zona', label: 'Rehacer zona' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const GAS: Opt[] = [
  { value: 'gas', label: 'Gas' },
  { value: 'induccion-vitro', label: 'Inducción / vitro' },
  { value: 'mixto', label: 'Mixto' },
  { value: 'no-lo-se', label: 'No lo sé' },
  { value: 'no-aplica', label: 'No aplica' },
];

const EXTRACCION: Opt[] = [
  { value: 'conducto-ok', label: 'Conducto existente OK' },
  { value: 'nuevo-conducto', label: 'Nuevo conducto' },
  { value: 'recirculacion', label: 'Recirculación' },
  { value: 'sin-campana', label: 'Sin campana' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const ACABADOS: { value: CocinasAcabado; label: string }[] = [
  { value: 'alicatado', label: 'Alicatado' },
  { value: 'suelo', label: 'Suelo' },
  { value: 'pintura', label: 'Pintura' },
  { value: 'pladur', label: 'Pladur' },
  { value: 'ninguno', label: 'Ninguno' },
];

const TAMANO_MODO: Opt[] = [
  { value: 'm2-aprox', label: 'm² aproximados' },
  { value: 'metros-lineales', label: 'Metros lineales de frente' },
  { value: 'adjunto', label: 'Adjunto plano / croquis' },
  { value: 'medir-visita', label: 'Medir en visita' },
];

const DURANTE_OBRA: Opt[] = [
  { value: 'sin-cocina-ok', label: 'Sin cocina OK durante la obra' },
  { value: 'provisional', label: 'Placa/micro provisional en otro sitio' },
  { value: 'otra-vivienda', label: 'Otra vivienda' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

const SI_NO_SE: Opt[] = [
  { value: 'si', label: 'Sí' },
  { value: 'no', label: 'No' },
  { value: 'no-lo-se', label: 'No lo sé' },
];

function FieldLabel({
  children,
  required,
}: {
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <span className={labelClass}>
      {children}
      {required ? <span className="text-red-500"> *</span> : null}
    </span>
  );
}

function SelectField({
  label,
  required,
  value,
  options,
  onChange,
}: {
  label: string;
  required?: boolean;
  value: string;
  options: Opt[];
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <FieldLabel required={required}>{label}</FieldLabel>
      <select
        className={inputClass}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Selecciona</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function ReviewBlocks({
  sections,
  onEditStep,
}: {
  sections: AlcanceReviewSection[];
  onEditStep: (step: 0 | 1 | 2 | 3) => void;
}) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-brand-text-heading">
        Resumen · {COCINAS_SERVICE_LABEL}
      </p>
      {sections.map((section) => (
        <section
          key={section.id}
          className="rounded-md border border-gray-200 bg-white overflow-hidden"
        >
          <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-gray-50/80 border-b border-gray-200">
            <h3 className="text-sm font-semibold text-brand-text-heading">
              {section.title}
            </h3>
            <button
              type="button"
              className="shrink-0 text-xs font-medium text-brand-accent hover:underline"
              onClick={() => onEditStep(section.step)}
            >
              Editar
            </button>
          </div>
          <dl className="divide-y divide-gray-100">
            {section.rows.map((row) => (
              <div
                key={`${section.id}-${row.label}`}
                className="grid grid-cols-1 sm:grid-cols-[12rem_1fr] gap-0.5 sm:gap-4 px-4 py-2.5"
              >
                <dt className="text-xs sm:text-sm text-brand-text-body">
                  {row.label}
                </dt>
                <dd className="text-sm text-brand-text-heading font-medium break-words">
                  {row.href ? (
                    <a
                      href={row.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-accent hover:underline font-medium"
                    >
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}

export default function AlcanceCocinasForm() {
  const [step, setStep] = useState(0);
  const [draftId, setDraftId] = useState('');
  const [data, setData] = useState<AlcanceCocinasPayload>(EMPTY_COCINAS_PAYLOAD);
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
  const serviceDim = 'alcance-reformas-cocinas';

  useEffect(() => {
    trackPageVisit();
    const existing = loadLatestAlcanceDraft(COCINAS_SLUG);
    if (existing) {
      setDraftId(existing.draftId);
      setData(
        mergeCocinasDraftAnswers(
          existing.answers as Partial<CocinasDraftAnswers>,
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
      toCocinasDraftAnswers({ ...data, privacyConsent: false }),
      COCINAS_SLUG,
    );
  }, [data, draftId]);

  const markStarted = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    trackFormStart({ service: serviceDim });
  };

  const patch = (partial: Partial<AlcanceCocinasPayload>) => {
    markStarted();
    setData((prev) => ({ ...prev, ...partial }));
    setStepError(null);
  };

  const toggleAcabado = (value: CocinasAcabado) => {
    markStarted();
    setData((prev) => {
      if (value === 'ninguno') {
        return { ...prev, acabados: ['ninguno'] };
      }
      const withoutNinguno = prev.acabados.filter((a) => a !== 'ninguno');
      const has = withoutNinguno.includes(value);
      return {
        ...prev,
        acabados: has
          ? withoutNinguno.filter((a) => a !== value)
          : [...withoutNinguno, value],
      };
    });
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
    if (!turnstileSiteKey || step !== 4) return;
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
  }, [turnstileSiteKey, step]);

  const validateStep = (index: number): string | null => {
    if (index === 0) {
      if (!data.alcanceTipo || !data.cambioLayout || !data.mueblesPlan) {
        return 'Completa el alcance de la cocina.';
      }
      if (data.mueblesPlan === 'nuevos-cliente' && !data.marcaMuebles?.trim()) {
        return 'Indica la marca o tienda de los muebles.';
      }
      if (!data.materialesCliente) {
        return 'Indica quién aporta materiales.';
      }
    }
    if (index === 1) {
      if (
        !data.encimera ||
        !data.fontaneriaAlcance ||
        !data.electricidadAlcance ||
        !data.cocinaGas ||
        !data.extraccion
      ) {
        return 'Completa la técnica de cocina.';
      }
      if (data.acabados.length === 0) {
        return 'Indica los acabados (o «ninguno»).';
      }
      if (data.acabados.includes('ninguno') && data.acabados.length > 1) {
        return 'Si eliges «ninguno», no combines con otros acabados.';
      }
    }
    if (index === 2) {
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
      if (!data.tamanoModo || !data.cocinaDuranteObra) {
        return 'Completa tamaño y uso durante la obra.';
      }
      if (
        (data.tamanoModo === 'm2-aprox' ||
          data.tamanoModo === 'metros-lineales') &&
        !data.tamanoValor?.trim()
      ) {
        return 'Indica el valor aproximado del tamaño.';
      }
      if (!data.ascensor || !data.descarga) {
        return 'Indica ascensor y descarga.';
      }
    }
    if (index === 4) {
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
    const err = validateStep(4);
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
          service: COCINAS_SLUG,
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
        clearAlcanceDraft(draftId, COCINAS_SLUG);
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
    return (
      <div className="rounded-md border border-green-200 bg-green-50 p-6 text-green-900">
        <h2 className="text-xl font-semibold mb-2">Alcance recibido</h2>
        <p>{submitStatus.message}</p>
      </div>
    );
  }

  const municipioMatches = filterMunicipioSuggestions(data.municipio);
  const municipioListId =
    municipioMatches.length > 0 ? 'alcance-cocinas-municipio' : undefined;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {draftRestored && (
        <div className="rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          <p className="font-medium">Hemos recuperado tu borrador.</p>
          <p className="mt-1 text-amber-900/90">
            Por seguridad del navegador, los archivos no se restauran: vuelve a
            adjuntarlos en el paso Documentos si los necesitas.
          </p>
          <button
            type="button"
            className="mt-2 text-xs font-medium text-brand-accent hover:underline"
            onClick={() => setDraftRestored(false)}
          >
            Entendido
          </button>
        </div>
      )}

      <div>
        <div className="flex justify-between text-sm text-brand-text-body mb-2">
          <span>
            Paso {step + 1} de {STEPS.length}
          </span>
          <span className="font-medium text-brand-text-heading">{STEPS[step]}</span>
        </div>
        <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
          <div
            className="h-full bg-brand-accent transition-all"
            style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
          />
        </div>
      </div>

      {step === 0 && (
        <div className="space-y-5">
          <SelectField
            label="¿Qué tipo de reforma de cocina buscas?"
            required
            value={data.alcanceTipo}
            options={ALCANCE_TIPO}
            onChange={(v) =>
              patch({ alcanceTipo: v as AlcanceCocinasPayload['alcanceTipo'] })
            }
          />
          <SelectField
            label="¿Se mantiene la distribución actual?"
            required
            value={data.cambioLayout}
            options={CAMBIO_LAYOUT}
            onChange={(v) =>
              patch({
                cambioLayout: v as AlcanceCocinasPayload['cambioLayout'],
              })
            }
          />
          <SelectField
            label="¿Qué pasa con los muebles de cocina?"
            required
            value={data.mueblesPlan}
            options={MUEBLES_PLAN}
            onChange={(v) =>
              patch({
                mueblesPlan: v as AlcanceCocinasPayload['mueblesPlan'],
              })
            }
          />
          {data.mueblesPlan === 'nuevos-cliente' && (
            <div>
              <FieldLabel required>Marca / tienda de los muebles</FieldLabel>
              <input
                className={inputClass}
                value={data.marcaMuebles || ''}
                onChange={(e) => patch({ marcaMuebles: e.target.value })}
                placeholder="IKEA, Santos, Leroy…"
              />
            </div>
          )}
          <SelectField
            label="¿Quién aporta encimera, electrodomésticos y acabados?"
            required
            value={data.materialesCliente}
            options={MATERIALES}
            onChange={(v) =>
              patch({
                materialesCliente:
                  v as AlcanceCocinasPayload['materialesCliente'],
              })
            }
          />
        </div>
      )}

      {step === 1 && (
        <div className="space-y-5">
          <SelectField
            label="Encimera"
            required
            value={data.encimera}
            options={ENCIMERA}
            onChange={(v) =>
              patch({ encimera: v as AlcanceCocinasPayload['encimera'] })
            }
          />
          <SelectField
            label="Fontanería en la cocina"
            required
            value={data.fontaneriaAlcance}
            options={FONTANERIA}
            onChange={(v) =>
              patch({
                fontaneriaAlcance:
                  v as AlcanceCocinasPayload['fontaneriaAlcance'],
              })
            }
          />
          <SelectField
            label="Electricidad en la cocina"
            required
            value={data.electricidadAlcance}
            options={ELECTRICIDAD}
            onChange={(v) =>
              patch({
                electricidadAlcance:
                  v as AlcanceCocinasPayload['electricidadAlcance'],
              })
            }
          />
          <SelectField
            label="¿Cocinas con gas o vitro/inducción?"
            required
            value={data.cocinaGas}
            options={GAS}
            onChange={(v) =>
              patch({ cocinaGas: v as AlcanceCocinasPayload['cocinaGas'] })
            }
          />
          <SelectField
            label="Campana / extracción"
            required
            value={data.extraccion}
            options={EXTRACCION}
            onChange={(v) =>
              patch({ extraccion: v as AlcanceCocinasPayload['extraccion'] })
            }
          />
          <div>
            <FieldLabel required>Acabados que entran (pared / suelo)</FieldLabel>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ACABADOS.map((opt) => (
                <label
                  key={opt.value}
                  className="flex items-center gap-2 border border-gray-200 rounded-md px-3 py-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={data.acabados.includes(opt.value)}
                    onChange={() => toggleAcabado(opt.value)}
                  />
                  <span className="text-sm">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <div>
            <FieldLabel required>Dirección de la obra</FieldLabel>
            <input
              className={inputClass}
              value={data.direccion}
              onChange={(e) => patch({ direccion: e.target.value })}
              placeholder="Calle y número"
              autoComplete="street-address"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <FieldLabel required>Código postal</FieldLabel>
              <input
                className={inputClass}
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
              <FieldLabel required>Municipio / población</FieldLabel>
              <input
                className={inputClass}
                value={data.municipio}
                onChange={(e) => patch({ municipio: e.target.value })}
                placeholder="Empieza a escribir…"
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
            <SelectField
              label="Urgencia"
              required
              value={data.urgencia}
              options={[
                { value: 'sin-prisa', label: 'Sin prisa' },
                { value: '2-4-semanas', label: '2–4 semanas' },
                { value: 'urgente', label: 'Urgente' },
              ]}
              onChange={(v) =>
                patch({ urgencia: v as AlcanceCocinasPayload['urgencia'] })
              }
            />
            <SelectField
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
                patch({ horario: v as AlcanceCocinasPayload['horario'] })
              }
            />
            <SelectField
              label="¿Se vive en la vivienda durante la obra?"
              required
              value={data.habitada}
              options={[
                { value: 'si', label: 'Sí' },
                { value: 'no', label: 'No' },
                { value: 'a-ratos', label: 'A ratos' },
              ]}
              onChange={(v) =>
                patch({ habitada: v as AlcanceCocinasPayload['habitada'] })
              }
            />
          </div>
          <SelectField
            label="¿Cómo conoces el tamaño?"
            required
            value={data.tamanoModo}
            options={TAMANO_MODO}
            onChange={(v) =>
              patch({ tamanoModo: v as AlcanceCocinasPayload['tamanoModo'] })
            }
          />
          {(data.tamanoModo === 'm2-aprox' ||
            data.tamanoModo === 'metros-lineales') && (
            <div>
              <FieldLabel required>Valor aproximado</FieldLabel>
              <input
                className={inputClass}
                value={data.tamanoValor || ''}
                onChange={(e) => patch({ tamanoValor: e.target.value })}
                placeholder={
                  data.tamanoModo === 'm2-aprox' ? 'ej. 9 m²' : 'ej. 3,5 ml'
                }
              />
            </div>
          )}
          <SelectField
            label="Durante la obra, ¿cómo cocináis?"
            required
            value={data.cocinaDuranteObra}
            options={DURANTE_OBRA}
            onChange={(v) =>
              patch({
                cocinaDuranteObra:
                  v as AlcanceCocinasPayload['cocinaDuranteObra'],
              })
            }
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              label="¿Hay ascensor para escombros y material?"
              required
              value={data.ascensor}
              options={SI_NO_SE}
              onChange={(v) =>
                patch({ ascensor: v as AlcanceCocinasPayload['ascensor'] })
              }
            />
            <SelectField
              label="¿Se puede descargar cerca?"
              required
              value={data.descarga}
              options={SI_NO_SE}
              onChange={(v) =>
                patch({ descarga: v as AlcanceCocinasPayload['descarga'] })
              }
            />
          </div>
          <div>
            <FieldLabel>¿Algo crítico que debamos saber?</FieldLabel>
            <textarea
              className={inputClass}
              rows={3}
              maxLength={400}
              value={data.notas || ''}
              onChange={(e) => patch({ notas: e.target.value.slice(0, 400) })}
              placeholder="Solo riesgo u limitación (comunidad, obra ya empezada…)"
            />
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <p className="text-sm text-brand-text-body">
            Fotos del estado actual (ángulo general + fregadero + toma campana),
            plano/croquis o packing list de muebles ayudan a preparar el
            presupuesto. No es obligatorio.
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
          <p className="text-xs text-brand-text-body">
            Hasta {MAX_ALCANCE_FILES} archivos · máx. 10 MB cada uno (JPG, PNG,
            WebP, PDF).
          </p>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-5">
          <ReviewBlocks
            sections={buildCocinasReviewSections(
              data,
              files.map((f) => f.name),
            )}
            onEditStep={(s) => setStep(s)}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <FieldLabel required>Nombre</FieldLabel>
              <input
                className={inputClass}
                value={data.nombre}
                onChange={(e) => patch({ nombre: e.target.value })}
                autoComplete="given-name"
              />
            </div>
            <div>
              <FieldLabel required>Apellidos</FieldLabel>
              <input
                className={inputClass}
                value={data.apellidos}
                onChange={(e) => patch({ apellidos: e.target.value })}
                autoComplete="family-name"
              />
            </div>
          </div>
          <div>
            <FieldLabel required>Teléfono</FieldLabel>
            <input
              className={inputClass}
              value={data.phone}
              onChange={(e) => patch({ phone: e.target.value })}
              placeholder="642 029 572"
            />
          </div>
          <div>
            <FieldLabel required>Email</FieldLabel>
            <input
              className={inputClass}
              type="email"
              required
              value={data.email || ''}
              onChange={(e) => patch({ email: e.target.value })}
              placeholder="tu@email.com"
            />
          </div>
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="alcance-cocinas-privacy"
              checked={privacyConsent}
              onChange={(e) => {
                markStarted();
                setPrivacyConsent(e.target.checked);
              }}
              className="mt-1 h-4 w-4 text-brand-accent rounded"
            />
            <label
              htmlFor="alcance-cocinas-privacy"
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
              presupuesto de reforma de cocina.{' '}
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

      <div className="flex gap-3">
        {step > 0 && (
          <button
            type="button"
            onClick={goBack}
            className="flex-1 rounded-md border border-gray-300 px-6 py-3 font-semibold text-brand-text-heading hover:bg-gray-50"
          >
            Atrás
          </button>
        )}
        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={goNext}
            className="flex-1 rounded-md bg-brand-accent px-6 py-3 font-semibold text-white hover:bg-brand-accent-hover"
          >
            Continuar
          </button>
        ) : (
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 rounded-md bg-brand-accent px-6 py-3 font-semibold text-white hover:bg-brand-accent-hover disabled:opacity-50"
          >
            {isSubmitting ? 'Enviando…' : 'Enviar alcance'}
          </button>
        )}
      </div>
    </form>
  );
}
