import Link from 'next/link';
import type { Metadata } from 'next';
import CTA from '@/app/components/blocks/CTA';
import { generateStandardMetadata } from '@/lib/metadata-utils';
import { getServiceAreaGroups } from '@/lib/zonas';

export const metadata: Metadata = {
  title: 'Zonas de servicio | Reformix Barcelona',
  description:
    'Municipios donde trabajamos: Barcelona, Área Metropolitana y Vallès Occidental. Entra en la página de tu ciudad.',
  ...generateStandardMetadata({
    title: 'Zonas de servicio | Reformix Barcelona',
    description:
      'Municipios donde trabajamos: Barcelona, Área Metropolitana y Vallès Occidental. Entra en la página de tu ciudad.',
    url: 'https://www.reformix.barcelona/zonas',
    pagePath: '/zonas',
    keywords: [
      'zonas de servicio Reformix',
      'reformas Barcelona',
      'reformas Vallès Occidental',
      'montaje muebles Sabadell',
    ],
  }),
};

export default function ZonasIndexPage() {
  const groups = getServiceAreaGroups();

  return (
    <>
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-brand-text-heading mb-6 leading-tight">
            Zonas de servicio
          </h1>
          <p className="text-lg text-brand-text-body leading-relaxed max-w-2xl mx-auto">
            Con base en Sabadell, cubrimos el Vallès Occidental y Barcelona con su área
            metropolitana. Elige tu municipio para ver los trabajos disponibles y pedir
            presupuesto.
          </p>
        </div>
      </section>

      <section className="pb-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl space-y-12">
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="text-2xl font-bold text-brand-text-heading mb-4">
                {group.title}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {group.cities.map((city) => (
                  <li key={city.slug}>
                    <Link
                      href={city.href}
                      className="block rounded-lg border border-gray-200 px-4 py-3 text-brand-text-heading font-medium hover:border-brand-secondary hover:text-brand-secondary transition-colors"
                    >
                      {city.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <CTA
        title="¿No ves tu municipio?"
        description="Escríbenos: valoramos desplazamientos cercanos a nuestra zona habitual."
        buttonText="Pedir presupuesto"
        buttonHref="/contacto"
        features={['Respuesta rápida', 'Sin compromiso']}
      />
    </>
  );
}
