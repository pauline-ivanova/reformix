'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  clearAlcanceDraft,
  createDraftId,
  loadLatestAlcanceDraft,
  saveAlcanceDraftAnswers,
} from '@/lib/alcance-draft';
import {
  MAX_ALCANCE_FILE_BYTES,
  MAX_ALCANCE_FILES,
  isAlcanceMimeAllowed,
} from '@/lib/alcance-shared';
import { trackFormError, trackFormStart, trackFormSubmit } from '@/lib/ga4';
import { readVisitTrail, trackPageVisit } from '@/lib/visit-trail';

type ContactFields = {
  nombre: string;
  apellidos: string;
  phone: string;
  email?: string;
  privacyConsent: boolean;
};

export function useAlcanceFormShell<T extends ContactFields>(opts: {
  slug: string;
  serviceDim: string;
  empty: T;
  mergeDraft: (answers: Partial<T>) => T;
  toDraft: (data: T) => Partial<T>;
  validateContactStep: (data: T, privacyConsent: boolean) => string | null;
}) {
  const [step, setStep] = useState(0);
  const [draftId, setDraftId] = useState('');
  const [data, setData] = useState<T>(opts.empty);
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
  const contactStep = 3;

  useEffect(() => {
    trackPageVisit();
    const existing = loadLatestAlcanceDraft(opts.slug);
    if (existing) {
      setDraftId(existing.draftId);
      setData(opts.mergeDraft(existing.answers as Partial<T>));
      setDraftRestored(true);
    } else {
      setDraftId(createDraftId());
    }
  }, [opts.slug]);

  useEffect(() => {
    if (!draftId) return;
    saveAlcanceDraftAnswers(
      draftId,
      opts.toDraft({ ...data, privacyConsent: false } as T),
      opts.slug,
    );
  }, [data, draftId, opts.slug, opts.toDraft]);

  const markStarted = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    trackFormStart({ service: opts.serviceDim });
  };

  const patch = (partial: Partial<T>) => {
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

  const goNext = (validateStep: (index: number) => string | null) => {
    const err = validateStep(step);
    if (err) {
      setStepError(err);
      return;
    }
    setStepError(null);
    setStep((s) => Math.min(s + 1, contactStep));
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

  const handleSubmit = (
    e: FormEvent,
    validateStep: (index: number) => string | null,
  ) => {
    e.preventDefault();
    const err = validateStep(contactStep);
    if (err) {
      setStepError(err);
      trackFormError({ service: opts.serviceDim, errorType: 'validation' });
      return;
    }
    if (turnstileSiteKey && !turnstileToken) {
      setTurnstileError('Por favor, completa la verificación de seguridad.');
      trackFormError({ service: opts.serviceDim, errorType: 'turnstile' });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    void (async () => {
      try {
        const body = new FormData();
        body.append(
          'payload',
          JSON.stringify({
            ...data,
            service: opts.slug,
            privacyConsent: true,
            visitTrail: readVisitTrail(),
          }),
        );
        if (turnstileToken) body.append('turnstileToken', turnstileToken);
        for (const file of files) body.append('files', file);

        const response = await fetch('/api/alcance', { method: 'POST', body });
        const result = await response.json();

        if (response.ok) {
          trackFormSubmit({ service: opts.serviceDim });
          clearAlcanceDraft(draftId, opts.slug);
          setSubmitStatus({
            type: 'success',
            message:
              result.message ||
              'Gracias. Te responderemos en el hilo de la solicitud o por WhatsApp.',
          });
          setFiles([]);
          formStartedRef.current = false;
        } else {
          trackFormError({ service: opts.serviceDim, errorType: 'api' });
          setSubmitStatus({
            type: 'error',
            message: result.error || 'No se pudo enviar. Inténtalo de nuevo.',
          });
        }
      } catch {
        trackFormError({ service: opts.serviceDim, errorType: 'network' });
        setSubmitStatus({
          type: 'error',
          message: 'Error de conexión. Inténtalo de nuevo.',
        });
      } finally {
        setIsSubmitting(false);
        resetTurnstileWidget();
        setTurnstileToken(null);
      }
    })();
  };

  return {
    step,
    setStep,
    data,
    patch,
    files,
    setFiles,
    fileError,
    onFilesSelected,
    privacyConsent,
    setPrivacyConsent,
    isSubmitting,
    submitStatus,
    stepError,
    draftRestored,
    setDraftRestored,
    turnstileRef,
    turnstileError,
    turnstileSiteKey,
    fileInputRef,
    markStarted,
    goNext,
    goBack,
    handleSubmit,
    contactStep,
    validateContactFields: () =>
      opts.validateContactStep(data, privacyConsent),
  };
}

export function validateAlcanceContactStep(
  data: ContactFields,
  privacyConsent: boolean,
  privacyMissingMessage = 'Debes aceptar el tratamiento de datos.',
): string | null {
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
  if (!privacyConsent) return privacyMissingMessage;
  return null;
}