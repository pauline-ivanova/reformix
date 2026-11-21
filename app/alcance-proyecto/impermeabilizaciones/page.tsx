import AlcanceImpermeabilizacionesForm from '@/app/components/forms/AlcanceImpermeabilizacionesForm';
import { buildAlcanceLeafMetadata } from '@/lib/alcance-metadata';

export const metadata = buildAlcanceLeafMetadata('impermeabilizaciones');


export default function AlcancePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-stone-100 via-white to-stone-50">
      <div className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
        <header className="mb-8 space-y-3">
          <p className="text-sm font-medium uppercase tracking-wide text-brand-accent">
            Reformix Barcelona
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-brand-text-heading">
            Cuestionario · Impermeabilizaciones
          </h1>
          <p className="text-brand-text-body text-base sm:text-lg">
            Responde estas preguntas para preparar el presupuesto. Te llevará unos minutos.
          </p>
        </header>
        <div className="rounded-xl border border-stone-200 bg-white p-5 sm:p-8 shadow-sm">
          <AlcanceImpermeabilizacionesForm />
        </div>
      </div>
    </main>
  );
}
