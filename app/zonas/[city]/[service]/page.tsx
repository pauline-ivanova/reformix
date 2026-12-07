import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import GeoServiceView from '@/app/components/zonas/GeoServiceView';
import JsonLd from '@/app/components/common/JsonLd';
import { generateStandardMetadata } from '@/lib/metadata-utils';
import { buildGeoServiceJsonLd } from '@/lib/schema/zonas';
import {
  cityGeoMeta,
  entityDisplayName,
  getAllLandingCells,
  getGeoServicePageModel,
  getGeoStatus,
} from '@/lib/zonas';

type PageProps = {
  params: Promise<{ city: string; service: string }>;
};

export async function generateStaticParams() {
  return getAllLandingCells().map((cell) => ({
    city: cell.citySlug,
    service: cell.serviceSlug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city: citySlug, service: serviceSlug } = await params;
  if (getGeoStatus(citySlug, serviceSlug) !== 'landing') {
    return { title: 'Página no encontrada' };
  }
  const model = getGeoServicePageModel(citySlug, serviceSlug);
  if (!model) return { title: 'Página no encontrada' };

  const title =
    model.content?.metaTitle ??
    `${model.service.label} en ${model.city.name} | Reformix`;
  const description =
    model.content?.metaDescription ??
    `${model.service.label} en ${model.city.name}: presupuesto cerrado, alcance por escrito y garantía. Pide tu consulta sin compromiso.`;
  return {
    title,
    description,
    ...generateStandardMetadata({
      title,
      description,
      url: `https://www.reformix.barcelona/zonas/${model.city.slug}/${model.service.slug}`,
      pagePath: `/zonas/${model.city.slug}/${model.service.slug}`,
      keywords: [
        `${model.service.label} ${model.city.name}`,
        `${model.service.slug} ${model.city.name}`,
        `reformas ${model.city.name}`,
      ],
      geo: cityGeoMeta(model.city),
    }),
  };
}

export default async function GeoServicePage({ params }: PageProps) {
  const { city: citySlug, service: serviceSlug } = await params;
  if (getGeoStatus(citySlug, serviceSlug) !== 'landing') notFound();

  const model = getGeoServicePageModel(citySlug, serviceSlug);
  if (!model) notFound();

  const { city, service, content } = model;
  const description =
    content?.metaDescription ??
    `${service.label} en ${city.name}: presupuesto cerrado, alcance por escrito y garantía.`;

  const geoSchema = buildGeoServiceJsonLd({
    cityName: city.name,
    citySlug: city.slug,
    serviceLabel: service.label,
    serviceSlug: service.slug,
    description,
    faq: content?.faq,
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
      <JsonLd data={geoSchema} />
      <GeoServiceView model={viewModel} />
    </>
  );
}
