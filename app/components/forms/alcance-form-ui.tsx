'use client';

import type { ReactNode } from 'react';
import type { AlcanceReviewSection } from '@/lib/alcance-ops-summary';

export const alcanceInputClass =
  'w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-accent focus:border-transparent';
export const alcanceLabelClass =
  'block text-sm font-medium text-brand-text-heading mb-2';

export type AlcanceSelectOption = { value: string; label: string };

export function AlcanceFieldLabel({
  children,
  required,
}: {
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <span className={alcanceLabelClass}>
      {children}
      {required ? <span className="text-red-500"> *</span> : null}
    </span>
  );
}

export function AlcanceSelectField({
  label,
  required,
  value,
  options,
  onChange,
}: {
  label: string;
  required?: boolean;
  value: string;
  options: AlcanceSelectOption[];
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <AlcanceFieldLabel required={required}>{label}</AlcanceFieldLabel>
      <select
        className={alcanceInputClass}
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

export function AlcanceReviewBlocks({
  serviceLabel,
  sections,
  onEditStep,
}: {
  serviceLabel: string;
  sections: AlcanceReviewSection[];
  onEditStep: (step: 0 | 1 | 2 | 3) => void;
}) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-brand-text-heading">
        Resumen · {serviceLabel}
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

export function AlcanceDraftBanner({
  onDismiss,
}: {
  onDismiss: () => void;
}) {
  return (
    <div className="rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
      <p className="font-medium">Hemos recuperado tu borrador.</p>
      <p className="mt-1 text-amber-900/90">
        Por seguridad del navegador, los archivos no se restauran: vuelve a
        adjuntarlos en el paso Documentos si los necesitas.
      </p>
      <button
        type="button"
        className="mt-2 text-xs font-medium text-brand-accent hover:underline"
        onClick={onDismiss}
      >
        Entendido
      </button>
    </div>
  );
}

export function AlcanceStepProgress({
  step,
  steps,
}: {
  step: number;
  steps: readonly string[];
}) {
  return (
    <div>
      <div className="flex justify-between text-sm text-brand-text-body mb-2">
        <span>
          Paso {step + 1} de {steps.length}
        </span>
        <span className="font-medium text-brand-text-heading">{steps[step]}</span>
      </div>
      <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
        <div
          className="h-full bg-brand-accent transition-all"
          style={{ width: `${((step + 1) / steps.length) * 100}%` }}
        />
      </div>
    </div>
  );
}

export function AlcanceNavButtons({
  step,
  lastStep,
  isSubmitting,
  onBack,
  onNext,
}: {
  step: number;
  lastStep: number;
  isSubmitting?: boolean;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex gap-3">
      {step > 0 && (
        <button
          type="button"
          onClick={onBack}
          className="flex-1 rounded-md border border-gray-300 px-6 py-3 font-semibold text-brand-text-heading hover:bg-gray-50"
        >
          Atrás
        </button>
      )}
      {step < lastStep ? (
        <button
          type="button"
          onClick={onNext}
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
  );
}

export function AlcanceSuccessPanel({ message }: { message: string }) {
  return (
    <div className="rounded-md border border-green-200 bg-green-50 p-6 text-green-900">
      <h2 className="text-xl font-semibold mb-2">Alcance recibido</h2>
      <p>{message}</p>
    </div>
  );
}
