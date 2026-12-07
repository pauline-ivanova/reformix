import {
  BuildingOffice2Icon,
  CalendarDaysIcon,
  ClipboardDocumentCheckIcon,
  HomeIcon,
  KeyIcon,
  MapPinIcon,
  ShieldCheckIcon,
  SparklesIcon,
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
import type { GeoServicePageModel, LocalEntity } from '@/lib/zonas';
import {
  entityDisplayName,
  entityRelationshipForService,
  MIN_PROYECTOS_SECTION,
} from '@/lib/zonas';
import { getPillarHero } from '@/lib/zonas/pillar-heroes';
import {
  geoCommercialSectionSubtitle,
  geoCommercialSectionTitle,
  geoDistrictsIntro,
  geoDistrictsTitle,
  geoLocalCuesSubtitle,
  geoLocalCuesTitle,
  geoProjectsSubtitle,
  geoTrustFeatures,
  geoWorkAreasPillarCta,
  geoWorkAreasSubtitle,
  geoWorkAreasTitle,
} from '@/lib/zonas/geo-ui-copy';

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

const WORK_AREA_ICONS = [HomeIcon, WrenchScrewdriverIcon, SparklesIcon] as const;

type Props = {
  model: GeoServicePageModel;
};

/**
 * Geo-service landing: service × city.
 * Funnel: what we do (+ pillar link) → local nuances → districts → proof → cues → FAQ → CTA.
 * Process lives on the service pillar, not here.
 */
export default function GeoServiceView({ model }: Props) {
  const { city, service, hubHref, pillarHref, proyectos, content } = model;
  // Prefer Spanish card titles in HTML + RSC payload (official Catalan stays in registry).
  const entities = model.entities.map((entity) => ({
    ...entity,
    name: entityDisplayName(entity),
  }));
  const contactHref = `/contacto?service=${encodeURIComponent(service.slug)}`;
  const hero = getPillarHero(service.slug);

  const heroSubtitle =
    content?.intro?.[0] ??
    `${service.label} en ${city.name}: presupuesto cerrado, alcance por escrito y garantía sobre lo ejecutado.`;

  const aboutText =
    content?.intro?.[1] ??
    `Coordinamos visita, documentación y obra en ${city.name}: acceso, finca y el trámite que corresponda entran en el alcance antes de empezar.`;

  const trustFeatures = geoTrustFeatures(city.name).map((item, index) => {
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

  const workAreaFeatures =
    content?.workAreas?.map((area, index) => ({
      title: area.heading,
      description: area.body,
      icon: iconWrap(WORK_AREA_ICONS[index % WORK_AREA_ICONS.length]),
    })) ?? [];

  const sectionFeatures =
    content?.sections?.map((section) => ({
      title: section.heading,
      description: section.body,
      icon: iconWrap(KeyIcon),
    })) ?? [];

  const localFeatures = entities.map((entity) => ({
    title: entity.name,
    description: entityRelationshipForService(entity, service.slug),
    icon: entityIcon(entity),
    url: entity.url,
  }));

  const faqItems = content?.faq ?? [];
  const districtItems = content?.districts?.items ?? [];
  const districtsTitle =
    content?.districts?.title ??
    geoDistrictsTitle(service.label, city.name);
  const districtsIntro =
    content?.districts?.intro ?? geoDistrictsIntro(city.name);

  return (
    <>
      <Hero
        title={`${service.label} en ${city.name}`}
        titleLines={[service.label, `en ${city.name}`]}
        subtitle={heroSubtitle}
        primaryCTA={{ text: 'Solicitar presupuesto', href: contactHref }}
        secondaryCTA={{ text: `Servicios en ${city.name}`, href: hubHref }}
        backgroundImage={hero?.src}
        imageAlt={hero?.alt ?? `${service.label} en ${city.name}`}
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
        text={aboutText}
      />

      {workAreaFeatures.length > 0 && (
        <FeatureGrid
          title={geoWorkAreasTitle(service.slug, city.name)}
          subtitle={content?.workAreasIntro ?? geoWorkAreasSubtitle()}
          features={workAreaFeatures}
          columns={workAreaFeatures.length >= 3 ? 3 : 2}
          backgroundClassName="bg-white"
          paddingClassName="py-20 md:py-24"
          equalCardHeights
          footerCta={{
            text: geoWorkAreasPillarCta(service.label),
            href: pillarHref,
          }}
        />
      )}

      {sectionFeatures.length > 0 && (
        <FeatureGrid
          title={geoCommercialSectionTitle(service.slug, city.name)}
          subtitle={content?.sectionsIntro ?? geoCommercialSectionSubtitle()}
          features={sectionFeatures}
          columns={2}
          backgroundClassName="bg-brand-accent-neutral/60"
          paddingClassName="py-20 md:py-24"
          equalCardHeights
        />
      )}

      {districtItems.length > 0 && (
        <DistrictsSection
          title={districtsTitle}
          intro={districtsIntro}
          items={districtItems}
        />
      )}

      {proyectos.length >= MIN_PROYECTOS_SECTION && (
        <ProjectsTeaser
          projects={proyectos}
          title={`Proyectos en ${city.name}`}
          subtitle={geoProjectsSubtitle(city.name)}
          ctaText="Ver todos los proyectos"
          ctaHref="/proyectos"
        />
      )}

      {localFeatures.length > 0 && (
        <section className="py-20 md:py-24 bg-brand-accent-neutral/60">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-brand-text-heading mb-4">
                {geoLocalCuesTitle(service.slug, city.name)}
              </h2>
              <p className="text-lg text-brand-text-body">
                {geoLocalCuesSubtitle(service.slug)}
              </p>
            </div>
            <div
              className={`grid ${cardGridColsClass(localFeatures.length)} gap-8`}
            >
              {localFeatures.map((item) => (
                <div
                  key={item.title}
                  className="h-full text-center md:text-left p-6 rounded-lg border border-transparent hover:shadow-md transition-shadow"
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

      {faqItems.length > 0 && (
        <FAQTwoColumn
          title="Preguntas frecuentes sobre este encargo"
          titleLines={['Preguntas frecuentes', 'sobre este encargo']}
          items={faqItems}
        />
      )}

      <CTA
        title="Pedir presupuesto"
        description={`Cuéntanos el alcance de ${service.label.toLowerCase()} en ${city.name}: te proponemos el siguiente paso.`}
        buttonText="Pedir presupuesto"
        buttonHref={contactHref}
        features={[
          'Presupuesto cerrado',
          'Alcance por escrito',
          'Sin compromiso',
        ]}
      />
    </>
  );
}
