import { MapPinIcon } from '@heroicons/react/24/solid';
import { cardGridColsClass } from '@/app/components/zonas/cardGridCols';

type DistrictItem = {
  name: string;
  barrios?: string[];
  note: string;
};

type Props = {
  title: string;
  intro: string;
  items: DistrictItem[];
  backgroundClassName?: string;
};

function iconWrap() {
  return (
    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary/10 text-brand-primary">
      <MapPinIcon className="w-8 h-8" />
    </div>
  );
}

/**
 * Official district hubs + selected barrios (no barrio URLs).
 * Used by city hub and geo-service landings.
 */
export default function DistrictsSection({
  title,
  intro,
  items,
  backgroundClassName = 'bg-white',
}: Props) {
  if (items.length === 0) return null;

  return (
    <section className={`py-20 md:py-24 ${backgroundClassName}`}>
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-text-heading mb-4">
            {title}
          </h2>
          <p className="text-lg text-brand-text-body">{intro}</p>
        </div>
        <div
          className={`grid ${cardGridColsClass(items.length)} gap-6 md:gap-8`}
        >
          {items.map((item) => (
            <div
              key={item.name}
              className="h-full rounded-lg border border-brand-accent-neutral bg-brand-accent-neutral/30 p-6 text-left hover:shadow-md transition-shadow"
            >
              <div className="mb-4 flex items-start gap-3">
                <span className="shrink-0 text-brand-primary">{iconWrap()}</span>
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold text-brand-text-heading">
                    {item.name}
                  </h3>
                  {item.barrios && item.barrios.length > 0 && (
                    <p className="mt-2 text-sm text-brand-text-body/80 leading-relaxed">
                      {item.barrios.join(' · ')}
                    </p>
                  )}
                </div>
              </div>
              <p className="text-brand-text-body leading-relaxed">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
