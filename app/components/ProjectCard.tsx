'use client';

import Image from 'next/image';
import Link from 'next/link';
import { urlFor } from '@/app/sanity/image';
import type { ProjectSummary } from '@/app/sanity/types';

function ArrowUpRight() {
  return (
    <span aria-hidden="true" className="arrow">
      ↗
    </span>
  );
}

export default function ProjectCard({
  project,
  featured = false,
  number,
  total,
}: {
  project: ProjectSummary;
  featured?: boolean;
  number: number;
  total: number;
}) {
  const coverImageUrl = project.coverImage?.asset
    ? urlFor(project.coverImage)
        .width(featured ? 1200 : 800)
        .height(featured ? 750 : 500)
        .fit('max')
        .auto('format')
        .quality(82)
        .url()
    : undefined;

  return (
    <article className={`project-card ${featured ? 'project-featured' : 'project-regular'}`}>
      <div className="project-visual-wrap">
        <Link
          className="project-media-link"
          href={`/projects/${project.slug}`}
          aria-label={`View ${project.title} project details`}
        >
          {coverImageUrl ? (
            <Image
              src={coverImageUrl}
              alt={project.coverImage?.alt || project.title}
              fill
              sizes={
                featured
                  ? '(max-width: 760px) 100vw, 52vw'
                  : '(max-width: 760px) 100vw, (max-width: 1050px) 50vw, 33vw'
              }
              className="project-cover-image"
            />
          ) : (
            <div className="project-placeholder" aria-hidden="true">
              <span className="project-placeholder-mark">
                CS / {String(number).padStart(2, '0')}
              </span>
              <span className="project-placeholder-label">PROJECT COVER NOT PROVIDED</span>
            </div>
          )}
        </Link>
        <span className="project-number">
          {String(number).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
      <div className="project-info">
        <div className="project-heading">
          <div>
            <p className="eyebrow">{project.category || 'Project'}</p>
            <h3>
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
            </h3>
          </div>
          <Link
            className="round-link"
            href={`/projects/${project.slug}`}
            aria-label={`Read the ${project.title} case study`}
          >
            <ArrowUpRight />
          </Link>
        </div>
        <p className="project-description">{project.shortDescription}</p>
        {project.technologies && project.technologies.length > 0 && (
          <div className="tag-list">
            {project.technologies.map((technology) => (
              <span className="tag" key={technology}>
                {technology}
              </span>
            ))}
          </div>
        )}
        <div className="project-links">
          {project.githubUrl && (
            <a
              className="text-link"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              GitHub Repository <ArrowUpRight />
            </a>
          )}
          {project.liveDemoUrl && (
            <a
              className="text-link"
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
            >
              Live Demo <ArrowUpRight />
            </a>
          )}
          {project.additionalUrl && (
            <a className="text-link" href={project.additionalUrl} target="_blank" rel="noreferrer">
              Additional Link <ArrowUpRight />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
