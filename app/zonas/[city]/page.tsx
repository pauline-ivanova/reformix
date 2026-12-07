import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CityHubView from '@/app/components/zonas/CityHubView';
import JsonLd from '@/app/components/common/JsonLd';
import { generateStandardMetadata } from '@/lib/metadata-utils';
import { buildCityHubJsonLd } from '@/lib/schema/zonas';
import {
  cityGeoMeta,
  entityDisplayName,
  getCitySlugs,
  getHubPageModel,
  hubFaqItems,
  hubMetaDescription,
  hubMetaKeywords,
  hubMetaTitle,
} from '@/lib/zonas';

type PageProps = {
  params: Promise<{ city: string }>;
};

export async function generateStaticParams() {
  return getCitySlugs().map((city) => ({ city }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city: citySlug } = await params;
  const model = getHubPageModel(citySlug);
  if (!model) return { title: 'Zona no encontrada' };

  const copyCity = {
    slug: model.city.slug,
    name: model.city.name,
    comarca: model.city.comarca,
  };
  const title = hubMetaTitle(model.city.name);
  const description = hubMetaDescription(copyCity);

  return {
    title,
    description,
    ...generateStandardMetadata({
      title,
      description,
      url: `https://www.reformix.barcelona/zonas/${model.city.slug}`,
      pagePath: `/zonas/${model.city.slug}`,
      keywords: hubMetaKeywords(copyCity),
      geo: cityGeoMeta(model.city),
    }),
  };
}

export default async function CityHubPage({ params }: PageProps) {
  const { city: citySlug } = await params;
  const model = getHubPageModel(citySlug);
  if (!model) notFound();

  const { city, services } = model;
  const copyCity = {
    slug: city.slug,
    name: city.name,
    comarca: city.comarca,
  };
  const description = hubMetaDescription(copyCity);

  const hubSchema = buildCityHubJsonLd({
    cityName: city.name,
    citySlug: city.slug,
    description,
    services: services.map((s) => ({ name: s.label, url: s.href })),
    faq: hubFaqItems(copyCity),
  });

  const viewModel = {
    ...model,
    entities: model.entities.map((entity) => ({
      ...entity,
      name: entityDisplayName(entity),
    })),
  };

  return (
    <>
      <JsonLd data={hubSchema} />
      <CityHubView model={viewModel} />
    </>
  );
}
