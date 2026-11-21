import Link from 'next/link';
import { getWhereWeWorkLinks } from '@/lib/zonas';

type WhereWeWorkProps = {
  /** Leaf service slug — shows cities with matrix status `landing`. */
  serviceSlug: string;
  title?: string;
  intro?: string;
};

/**
 * Pillar block «Dónde trabajamos» — only geo-service landings (not covered hubs).
 */
export default function WhereWeWork({
  serviceSlug,
  title = 'Dónde trabajamos',
  intro = 'Páginas locales de este servicio en los municipios donde publicamos ficha específica.',
}: WhereWeWorkProps) {
  const links = getWhereWeWorkLinks(serviceSlug);
  if (links.length === 0) return null;

  return (
    <section className="py-12 bg-brand-accent-neutral relative z-20">
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-2xl md:text-3xl font-bold text-brand-text-heading mb-3 text-center">
          {title}
        </h2>
        {intro && (
          <p className="text-brand-text-body text-center mb-8 max-w-2xl mx-auto leading-relaxed">
            {intro}
          </p>
        )}
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          {links.map((link) => (
            <li key={link.citySlug}>
              <Link
                href={link.href}
                className="text-brand-secondary font-semibold underline-offset-4 hover:underline"
              >
                {link.cityName}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
