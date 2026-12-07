'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import ProjectCard from '@/app/components/blocks/ProjectCard';
import type { Project } from '@/lib/proyectos-data';
import {
  PROJECTS_PAGE_SIZE,
  type ProjectFilterId,
  getVisibleFilterGroups,
  orderProjectsForFilter,
  orderProjectsForIndex,
} from '@/lib/proyectos/filter';

type ProjectsIndexGridProps = {
  projects: Project[];
};

export default function ProjectsIndexGrid({ projects }: ProjectsIndexGridProps) {
  const ordered = useMemo(() => orderProjectsForIndex(projects), [projects]);
  const chips = useMemo(() => getVisibleFilterGroups(ordered), [ordered]);

  const [filterId, setFilterId] = useState<ProjectFilterId>('all');
  const [visibleCount, setVisibleCount] = useState(PROJECTS_PAGE_SIZE);

  const filtered = useMemo(
    () => orderProjectsForFilter(ordered, filterId),
    [ordered, filterId],
  );

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;
  const remaining = Math.max(0, filtered.length - visibleCount);

  function selectFilter(id: ProjectFilterId) {
    setFilterId(id);
    setVisibleCount(PROJECTS_PAGE_SIZE);
  }

  return (
    <div>
      <div
        className="flex flex-wrap justify-center gap-2 mb-8"
        role="group"
        aria-label="Filtrar proyectos por tipo de obra"
      >
        {chips.map((chip) => {
          const active = chip.id === filterId;
          return (
            <button
              key={chip.id}
              type="button"
              onClick={() => selectFilter(chip.id)}
              aria-pressed={active}
              className={
                active
                  ? 'rounded-lg bg-brand-primary px-3.5 py-2 text-sm font-semibold text-white shadow-sm'
                  : 'rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-sm font-semibold text-brand-text-body hover:border-brand-primary/40 hover:text-brand-primary transition-colors'
              }
            >
              {chip.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center max-w-lg mx-auto py-10">
          <p className="text-brand-text-body text-base leading-relaxed mb-5">
            Aún no hay proyectos en esta categoría. Cuéntanos tu caso y te orientamos.
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center justify-center rounded-lg bg-brand-primary px-8 py-3 text-sm font-semibold text-white shadow-md hover:shadow-lg hover:bg-brand-primary/95 transition-all duration-200"
          >
            Pedir presupuesto
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5 lg:gap-6">
            {visible.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          {hasMore ? (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() =>
                  setVisibleCount((n) => n + PROJECTS_PAGE_SIZE)
                }
                className="inline-flex items-center justify-center rounded-lg border-2 border-brand-primary px-8 py-3 text-sm font-semibold text-brand-primary hover:bg-brand-primary hover:text-white transition-colors duration-200"
              >
                {remaining <= PROJECTS_PAGE_SIZE
                  ? `Mostrar ${remaining} proyecto${remaining === 1 ? '' : 's'} más`
                  : 'Mostrar más proyectos'}
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
