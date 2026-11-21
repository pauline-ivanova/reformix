import Link from 'next/link';
import { ReactNode } from 'react';

interface Feature {
  title: string;
  description: string;
  icon?: ReactNode;
}

interface FeatureGridProps {
  title?: string | ReactNode;
  subtitle?: string;
  features: Feature[];
  columns?: 2 | 3 | 4;
  backgroundClassName?: string;
  paddingClassName?: string;
  disableFeatureHeadings?: boolean;
  /** Stretch cards to equal height within a row (helps uneven copy). */
  equalCardHeights?: boolean;
  /** Optional CTA under the grid (e.g. link to service pillar). */
  footerCta?: { text: string; href: string };
}

export default function FeatureGrid({
  title,
  subtitle,
  features,
  columns = 4,
  backgroundClassName = "bg-white",
  paddingClassName = "py-16",
  disableFeatureHeadings = false,
  equalCardHeights = false,
  footerCta,
}: FeatureGridProps) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <section className={`relative ${paddingClassName} ${backgroundClassName} overflow-hidden border-0 outline-none`}>
      <div className="container mx-auto px-4 max-w-7xl">
        {title && (
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-brand-text-heading">
            {title}
          </h2>
        )}
        {subtitle && (
          <p className="text-lg text-center text-brand-text-body mb-12 max-w-3xl mx-auto">
            {subtitle}
          </p>
        )}
        <div className={`grid grid-cols-1 ${gridCols[columns]} gap-8 ${equalCardHeights ? 'items-stretch' : ''}`}>
          {features.map((feature, index) => (
            <div
              key={index}
              className={`text-center p-6 rounded-lg hover:shadow-md transition-shadow ${equalCardHeights ? 'h-full flex flex-col' : ''}`}
            >
              {feature.icon && (
                <div className="mb-6 flex justify-center">
                  {feature.icon}
                </div>
              )}
              {disableFeatureHeadings ? (
                <p className="text-xl font-semibold mb-3 text-brand-text-heading">
                  {feature.title}
                </p>
              ) : title ? (
                <h3 className="text-xl font-semibold mb-3 text-brand-text-heading">
                  {feature.title}
                </h3>
              ) : (
                <h2 className="text-xl font-semibold mb-3 text-brand-text-heading">
                  {feature.title}
                </h2>
              )}
              <p className={`text-brand-text-body leading-relaxed ${equalCardHeights ? 'flex-1' : ''}`}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
        {footerCta && (
          <div className="mt-10 md:mt-12 text-center">
            <Link
              href={footerCta.href}
              className="inline-flex items-center justify-center rounded-lg border-2 border-brand-primary px-8 py-3 text-sm font-semibold text-brand-primary hover:bg-brand-primary hover:text-white transition-colors duration-200"
            >
              {footerCta.text}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

