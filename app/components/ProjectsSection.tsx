'use client';

import ProjectCard from './ProjectCard';
import type { ProjectSummary } from '@/app/sanity/types';

export default function ProjectsSection({ projects }: { projects: ProjectSummary[] }) {
  if (projects.length === 0) {
    return <p className="projects-empty">No projects have been published yet.</p>;
  }

  const numberedProjects = projects.map((project, index) => ({
    project,
    number: index + 1,
  }));
  const featuredProjects = numberedProjects.filter(({ project }) => project.featured);
  const regularProjects = numberedProjects.filter(({ project }) => !project.featured);

  return (
    <>
      {featuredProjects.length > 0 && (
        <div className="featured-grid" data-reveal>
          {featuredProjects.map(({ project, number }) => (
            <ProjectCard
              key={project._id}
              project={project}
              featured
              number={number}
              total={projects.length}
            />
          ))}
        </div>
      )}
      {regularProjects.length > 0 && (
        <div className="project-grid" data-reveal>
          {regularProjects.map(({ project, number }) => (
            <ProjectCard
              key={project._id}
              project={project}
              number={number}
              total={projects.length}
            />
          ))}
        </div>
      )}
    </>
  );
}
