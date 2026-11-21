'use client';

import type { Ref, RefObject } from 'react';
import {
  AlcanceFieldLabel,
  alcanceInputClass,
} from '@/app/components/forms/alcance-form-ui';

export function AlcanceContactStep({
  nombre,
  apellidos,
  phone,
  email,
  privacyConsent,
  privacyId,
  privacyText,
  turnstileSiteKey,
  turnstileRef,
  turnstileError,
  onPatch,
  onPrivacyChange,
  onMarkStarted,
}: {
  nombre: string;
  apellidos: string;
  phone: string;
  email?: string;
  privacyConsent: boolean;
  privacyId: string;
  privacyText: string;
  turnstileSiteKey?: string;
  turnstileRef: RefObject<HTMLDivElement | null>;
  turnstileError: string | null;
  onPatch: (fields: {
    nombre?: string;
    apellidos?: string;
    phone?: string;
    email?: string;
  }) => void;
  onPrivacyChange: (checked: boolean) => void;
  onMarkStarted: () => void;
}) {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <AlcanceFieldLabel required>Nombre</AlcanceFieldLabel>
          <input
            className={alcanceInputClass}
            value={nombre}
            onChange={(e) => onPatch({ nombre: e.target.value })}
            autoComplete="given-name"
          />
        </div>
        <div>
          <AlcanceFieldLabel required>Apellidos</AlcanceFieldLabel>
          <input
            className={alcanceInputClass}
            value={apellidos}
            onChange={(e) => onPatch({ apellidos: e.target.value })}
            autoComplete="family-name"
          />
        </div>
      </div>
      <div>
        <AlcanceFieldLabel required>Teléfono</AlcanceFieldLabel>
        <input
          className={alcanceInputClass}
          value={phone}
          onChange={(e) => onPatch({ phone: e.target.value })}
        />
      </div>
      <div>
        <AlcanceFieldLabel required>Email</AlcanceFieldLabel>
        <input
          className={alcanceInputClass}
          type="email"
          required
          value={email || ''}
          onChange={(e) => onPatch({ email: e.target.value })}
        />
      </div>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id={privacyId}
          checked={privacyConsent}
          onChange={(e) => {
            onMarkStarted();
            onPrivacyChange(e.target.checked);
          }}
          className="mt-1 h-4 w-4 text-brand-accent rounded"
        />
        <label htmlFor={privacyId} className="text-sm text-brand-text-body">
          He leído la{' '}
          <a
            href="/privacidad"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-accent hover:underline font-medium"
          >
            Política de Privacidad
          </a>{' '}
          {privacyText}{' '}
          <span className="text-red-500">*</span>
        </label>
      </div>
      {turnstileSiteKey && (
        <div>
          <div ref={turnstileRef as Ref<HTMLDivElement>} className="cf-challenge" />
          {turnstileError && (
            <p className="mt-1 text-sm text-red-600">{turnstileError}</p>
          )}
        </div>
      )}
    </div>
  );
}