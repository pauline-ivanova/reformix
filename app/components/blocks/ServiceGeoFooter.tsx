import ProjectsTeaser from '@/app/components/blocks/ProjectsTeaser';
import ServiceAreas from '@/app/components/blocks/ServiceAreas';
import {
  getLeafServiceBySlug,
  getProyectosForService,
  proyectosForPageSection,
} from '@/lib/zonas';

type ServiceGeoFooterProps = {
  /**
   * Leaf service slug for ProjectsTeaser (≥ MIN_PROYECTOS_SECTION).
   * Omit on category hubs / homepage.
   */
  leafServiceSlug?: string;
  title?: string;
  intro?: string;
};

/** Shared closing block: optional service proyectos teaser + ServiceAreas. */
export default function ServiceGeoFooter({
  leafServiceSlug,
  title,
  intro,
}: ServiceGeoFooterProps) {
  const service = leafServiceSlug
    ? getLeafServiceBySlug(leafServiceSlug)
    : undefined;
  const proyectos = leafServiceSlug
    ? proyectosForPageSection(getProyectosForService(leafServiceSlug))
    : [];

  return (
    <>
      {proyectos.length > 0 ? (
        <ProjectsTeaser
          projects={proyectos}
          title={
            service
              ? `Proyectos de ${service.label.toLowerCase()}`
              : 'Proyectos realizados'
          }
          subtitle="Obras reales documentadas en Barcelona y Vallès Occidental."
        />
      ) : null}
      <ServiceAreas title={title} intro={intro} />
    </>
  );
}
