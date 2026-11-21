import Link from 'next/link';
import { buildAlcanceHubMetadata } from '@/lib/alcance-metadata';
import {
  listAlcanceHubSections,
  type AlcanceHubSection,
} from '@/lib/alcance-registry';

export const metadata = buildAlcanceHubMetadata();


export default function AlcanceProyectoHubPage() {
  const sections = listAlcanceHubSections();

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-brand-accent-light via-white to-brand-accent-neutral">
      <div
        className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-brand-primary/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-24 h-64 w-64 rounded-full bg-brand-accent/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <header className="mb-12 max-w-2xl sm:mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand-accent">
            Reformix Barcelona
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-brand-primary sm:text-5xl">
            Cuestionarios de obra
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-brand-text-body">
            Elige el cuestionario de tu servicio. Con tus respuestas preparamos
            un presupuesto cerrado con el alcance bien definido.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {sections.map((section) => (
            <HubSection key={section.id} section={section} />
          ))}
        </div>
      </div>
    </main>
  );
}

function HubSection({ section }: { section: AlcanceHubSection }) {
  return (
    <section className="flex flex-col rounded-2xl border border-brand-primary/10 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center gap-3 border-b border-brand-accent-neutral pb-4">
        <span
          className="h-8 w-1.5 shrink-0 rounded-full bg-brand-primary"
          aria-hidden
        />
        <h2 className="text-lg font-semibold text-brand-primary sm:text-xl">
          {section.title}
        </h2>
      </div>
      <ul className="flex flex-1 flex-col gap-2">
        {section.items.map((item) => (
          <li key={item.slug}>
            <Link
              href={item.path}
              className="group flex items-center justify-between gap-3 rounded-xl bg-brand-accent-neutral/70 px-4 py-3.5 text-brand-text-heading transition-all duration-200 hover:bg-brand-primary/5 hover:text-brand-primary"
            >
              <span className="font-medium leading-snug">{item.label}</span>
              <span
                className="shrink-0 text-brand-primary/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-brand-primary"
                aria-hidden
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
