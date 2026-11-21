import ServiceAreas from '@/app/components/blocks/ServiceAreas';
import WhereWeWork from '@/app/components/blocks/WhereWeWork';

type ServiceGeoFooterProps = {
  /**
   * Leaf service slug for «Dónde trabajamos».
   * Omit on category hubs / homepage.
   */
  leafServiceSlug?: string;
  title?: string;
  intro?: string;
};

/** Shared closing geo block: optional WhereWeWork + ServiceAreas from registry. */
export default function ServiceGeoFooter({
  leafServiceSlug,
  title,
  intro,
}: ServiceGeoFooterProps) {
  return (
    <>
      {leafServiceSlug ? <WhereWeWork serviceSlug={leafServiceSlug} /> : null}
      <ServiceAreas title={title} intro={intro} />
    </>
  );
}
