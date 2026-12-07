import Link from 'next/link';
import {
  ArrowRightIcon,
  BuildingOffice2Icon,
  CalendarDaysIcon,
  ClipboardDocumentCheckIcon,
  HomeIcon,
  MapPinIcon,
  ShieldCheckIcon,
  TruckIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/solid';
import AboutSection from '@/app/components/blocks/AboutSection';
import CTA from '@/app/components/blocks/CTA';
import FAQTwoColumn from '@/app/components/blocks/FAQTwoColumn';
import FeatureGrid from '@/app/components/blocks/FeatureGrid';
import Hero from '@/app/components/blocks/Hero';
import ProjectsTeaser from '@/app/components/blocks/ProjectsTeaser';
import SmartLink from '@/app/components/common/SmartLink';
import { cardGridColsClass } from '@/app/components/zonas/cardGridCols';
import DistrictsSection from '@/app/components/zonas/DistrictsSection';
import type {
  HubPageModel,
  LeafServiceGroupId,
  LocalEntity,
} from '@/lib/zonas';
import {
  HUB_CONTACT_HREF,
  LEAF_SERVICE_GROUP_LABELS,
  LEAF_SERVICE_GROUP_ORDER,
  MIN_PROYECTOS_SECTION,
  entityDisplayName,
  groupHubServicesForDisplay,
} from '@/lib/zonas';
import { hubProjectsSubtitle, hubTrustFeatures } from '@/lib/zonas/geo-ui-copy';
import {
  hubAboutText,
  hubCtaDescription,
  hubFaqItems,
  hubFaqTitle,
  hubHeroSubtitle,
  hubLocalCuesSubtitle,
  hubServicesSubtitle,
  hubServicesTitle,
} from '@/lib/zonas/hub-ui-copy';
import { hubServiceTeaser } from '@/lib/zonas/hub-service-teasers';

function iconWrap(Icon: typeof HomeIcon) {
  return (
    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary/10 text-brand-primary">
      <Icon className="w-8 h-8" />
    </div>
  );
}

function entityIcon(entity: LocalEntity) {
  switch (entity.type) {
    case 'municipal':
    case 'permits-rules':
      return iconWrap(ClipboardDocumentCheckIcon);
    case 'logistics':
      return iconWrap(TruckIcon);
    case 'housing-stock':
    case 'neighborhood':
      return iconWrap(BuildingOffice2Icon);
    case 'first-party':
      return iconWrap(HomeIcon);
    default:
      return iconWrap(MapPinIcon);
  }
}

function entityHrefLabel(url: string): string {
  if (url.startsWith('/proyectos')) return 'Ver proyecto';
  return 'Más información';
}

function groupIcon(groupId: LeafServiceGroupId) {
  switch (groupId) {
    case 'montaje':
      return WrenchScrewdriverIcon;
    case 'integrales':
      return HomeIcon;
    case 'estancia':
      return BuildingOffice2Icon;
    case 'tecnicos':
      return ClipboardDocumentCheckIcon;
    case 'comerciales':
      return TruckIcon;
    default:
      return MapPinIcon;
  }
}

type Props = {
  model: HubPageModel;
};

/**
 * City hub: contractor + service catalog for one municipio.
 * Funnel: hero → trust → about → services → districts → proyectos → local cues → FAQ → CTA.
 */
export default function CityHubView({ model }: Props) {
  const { city, services, districts, proyectos } = model;
  // Prefer Spanish card titles in HTML + RSC payload (official Catalan stays in registry).
  const entities = model.entities.map((entity) => ({
    ...entity,
    name: entityDisplayName(entity),
  }));
  const contactHref = HUB_CONTACT_HREF;
  const copyCity = {
    slug: city.slug,
    name: city.name,
    comarca: city.comarca,
  };
  const faqItems = hubFaqItems(copyCity);

  // Montaje folds into técnicos on hub (Header parity) — no standalone H3;
  // append last inside técnicos, same as the nav submenu.
  const byGroup = groupHubServicesForDisplay(services);

  const trustFeatures = hubTrustFeatures(city.name).map((item, index) => {
    const icons = [
      ClipboardDocumentCheckIcon,
      CalendarDaysIcon,
      MapPinIcon,
      ShieldCheckIcon,
    ] as const;
    return {
      ...item,
      icon: iconWrap(icons[index]),
    };
  });

  const localFeatures = entities.map((entity) => ({
    title: entity.name,
    description: entity.relationship,
    icon: entityIcon(entity),
    url: entity.url,
  }));

  return (
    <>
      <Hero
        title={`Reformas en ${city.name}`}
        titleLines={['Reformas', `en ${city.name}`]}
        subtitle={hubHeroSubtitle(copyCity)}
        primaryCTA={{ text: 'Solicitar presupuesto', href: contactHref }}
        secondaryCTA={{ text: 'Ver zonas de servicio', href: '/zonas' }}
        backgroundImage="/images/reformas-barcelona-salon-hero.webp"
        imageAlt={`Reformas en ${city.name}`}
        overlayOpacity="strong"
      />

      <FeatureGrid
        features={trustFeatures}
        columns={4}
        disableFeatureHeadings
        paddingClassName="py-16 md:py-20"
        equalCardHeights
      />

      <AboutSection
        logoPath="/images/reformix-logo-vertical-white.webp"
        text={hubAboutText(copyCity)}
      />

      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-text-heading mb-4">
              {hubServicesTitle(city.name)}
            </h2>
            <p className="text-lg text-brand-text-body leading-relaxed">
              {hubServicesSubtitle(copyCity)}
            </p>
          </div>

          <div className="space-y-12 md:space-y-16">
            {LEAF_SERVICE_GROUP_ORDER.map((groupId) => {
              const items = byGroup.get(groupId);
              if (!items?.length) return null;
              const GroupIcon = groupIcon(groupId);

              return (
                <div key={groupId}>
                  <div className="flex items-center gap-3 mb-5 md:mb-6">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-brand-primary/10 text-brand-primary shrink-0">
                      <GroupIcon className="w-5 h-5" />
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold text-brand-text-heading">
                      {LEAF_SERVICE_GROUP_LABELS[groupId]}
                    </h3>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                    {items.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={service.href}
                          className="group flex h-full items-center justify-between gap-3 rounded-lg border border-brand-accent-neutral bg-brand-accent-neutral/20 px-4 py-4 text-left transition-all duration-200 hover:border-brand-secondary hover:bg-white hover:shadow-md"
                        >
                          <span className="min-w-0">
                            <span className="block font-semibold text-brand-text-heading group-hover:text-brand-secondary transition-colors">
                              {service.label}
                            </span>
                            <span className="mt-1 block text-sm text-brand-text-body/80">
                              {hubServiceTeaser(service.slug, copyCity)}
                            </span>
                          </span>
                          <ArrowRightIcon className="w-5 h-5 shrink-0 text-brand-primary/50 group-hover:text-brand-secondary transition-colors" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {districts && (
        <DistrictsSection
          title={districts.title}
          intro={districts.intro}
          items={districts.items}
          backgroundClassName="bg-brand-accent-neutral/40"
        />
      )}

      {proyectos.length >= MIN_PROYECTOS_SECTION && (
        <ProjectsTeaser
          projects={proyectos}
          title={`Proyectos en ${city.name}`}
          subtitle={hubProjectsSubtitle(city.name)}
          ctaText="Ver todos los proyectos"
          ctaHref="/proyectos"
        />
      )}

      {localFeatures.length > 0 && (
        <section className="py-20 md:py-24 bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-brand-text-heading mb-4">
                Condiciones de obra en {city.name}
              </h2>
              <p className="text-lg text-brand-text-body">
                {hubLocalCuesSubtitle({
                  slug: city.slug,
                  name: city.name,
                  comarca: city.comarca,
                })}
              </p>
            </div>
            <div
              className={`grid ${cardGridColsClass(localFeatures.length)} gap-8`}
            >
              {localFeatures.map((item) => (
                <div
                  key={item.title}
                  className="h-full text-center md:text-left p-6 rounded-lg border border-transparent hover:shadow-md transition-shadow bg-brand-accent-neutral/30"
                >
                  <div className="mb-6 flex justify-center md:justify-start">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-brand-text-heading">
                    {item.title}
                  </h3>
                  <p className="text-brand-text-body leading-relaxed">
                    {item.description}
                  </p>
                  {item.url && (
                    <p className="mt-3">
                      <SmartLink
                        href={item.url}
                        className="text-brand-secondary font-medium underline-offset-2 hover:underline"
                      >
                        {entityHrefLabel(item.url)}
                      </SmartLink>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <FAQTwoColumn
        title={hubFaqTitle(city.name)}
        titleLines={['Preguntas frecuentes', `sobre reformas en ${city.name}`]}
        items={faqItems}
      />

      <CTA
        title={`Solicitar presupuesto en ${city.name}`}
        description={hubCtaDescription(copyCity)}
        buttonText="Pedir presupuesto"
        buttonHref={contactHref}
        features={['Presupuesto cerrado', 'Alcance por escrito', 'Sin compromiso']}
      />
    </>
  );
}
