import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PortableText } from '@portabletext/react';
import { connection } from 'next/server';
import { notFound } from 'next/navigation';
import { urlFor } from '@/app/sanity/image';
import { getProjectBySlug } from '@/app/sanity/projects';
import type { Project } from '@/app/sanity/types';

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

function ArrowUpRight() {
  return (
    <span aria-hidden="true" className="arrow">
      ↗
    </span>
  );
}

function formatProjectDate(value?: string) {
  if (!value) return null;

  return new Intl.DateTimeFormat('en', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${value}T00:00:00Z`));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  await connection();
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: 'Project not found' };
  }

  const image = project.coverImage?.asset
    ? urlFor(project.coverImage).width(1200).height(630).fit('crop').auto('format').url()
    : undefined;

  return {
    title: `${project.title} — Chamidu Sandeepa`,
    description: project.shortDescription,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      type: 'article',
      ...(image ? { images: [image] } : {}),
    },
  };
}

function TextSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="project-detail-section">
      <p className="section-index">{title}</p>
      <div className="project-detail-copy">{children}</div>
    </section>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { label: 'GitHub Repository', href: project.githubUrl },
    { label: 'Live Demo', href: project.liveDemoUrl },
    { label: 'Additional Link', href: project.additionalUrl },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  if (links.length === 0) return null;

  return (
    <div className="project-detail-links">
      {links.map(({ label, href }) => (
        <a
          className="button button-primary"
          href={href}
          target="_blank"
          rel="noreferrer"
          key={href}
        >
          {label} <ArrowUpRight />
        </a>
      ))}
    </div>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  await connection();
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  const startDate = formatProjectDate(project.startDate);
  const completionDate = formatProjectDate(project.completionDate);

  return (
    <main className="project-detail-page">
      <header className="project-detail-header section-shell">
        <Link className="brand" href="/">
          <span>CS</span>
          <i>.</i>
        </Link>
        <Link className="text-link" href="/#work">
          Back to selected work <ArrowUpRight />
        </Link>
      </header>

      <article className="project-detail section-shell">
        <div className="project-detail-heading">
          <Link className="project-detail-back" href="/#work">
            ← Selected work
          </Link>
          <p className="eyebrow">{project.category || 'Project'}</p>
          <h1>{project.title}</h1>
          <p className="project-detail-description">{project.shortDescription}</p>
          {project.projectStatus && (
            <p className="project-detail-status">{project.projectStatus}</p>
          )}
          <ProjectLinks project={project} />
          {(startDate || completionDate) && (
            <p className="project-detail-dates">
              {startDate && <span>Started {startDate}</span>}
              {completionDate && <span>Completed {completionDate}</span>}
            </p>
          )}
        </div>

        {project.coverImage?.asset && (
          <figure className="project-detail-cover">
            <Image
              src={urlFor(project.coverImage)
                .width(1800)
                .height(1000)
                .fit('crop')
                .auto('format')
                .url()}
              alt={project.coverImage.alt || project.title}
              width={1800}
              height={1000}
              priority
              sizes="(max-width: 760px) 100vw, 90vw"
            />
          </figure>
        )}

        {project.overview && (
          <TextSection title="Overview">
            <p>{project.overview}</p>
          </TextSection>
        )}

        {project.technologies && project.technologies.length > 0 && (
          <TextSection title="Technologies">
            <div className="tag-list">
              {project.technologies.map((technology) => (
                <span className="tag" key={technology}>
                  {technology}
                </span>
              ))}
            </div>
          </TextSection>
        )}

        {project.myRole && (
          <TextSection title="My role">
            <p>{project.myRole}</p>
          </TextSection>
        )}

        {project.problemStatement && (
          <TextSection title="Problem">
            <p>{project.problemStatement}</p>
          </TextSection>
        )}

        {project.solution && (
          <TextSection title="Solution">
            <p>{project.solution}</p>
          </TextSection>
        )}

        {project.keyFeatures && project.keyFeatures.length > 0 && (
          <TextSection title="Key features">
            <ul>
              {project.keyFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </TextSection>
        )}

        {project.challenges && project.challenges.length > 0 && (
          <TextSection title="Challenges">
            <ul>
              {project.challenges.map((challenge) => (
                <li key={challenge}>{challenge}</li>
              ))}
            </ul>
          </TextSection>
        )}

        {project.lessonsLearned && (
          <TextSection title="Lessons learned">
            <p>{project.lessonsLearned}</p>
          </TextSection>
        )}

        {project.detailedContent && project.detailedContent.length > 0 && (
          <TextSection title="Case study">
            <PortableText value={project.detailedContent} />
          </TextSection>
        )}

        {project.gallery?.some((image) => image.asset) && (
          <section className="project-detail-section">
            <p className="section-index">Gallery</p>
            <div className="project-detail-gallery">
              {project.gallery
                .filter((image) => image.asset)
                .map((image, index) => (
                  <figure key={image._key || `${project.slug}-${index}`}>
                    <Image
                      src={urlFor(image).width(1200).height(850).fit('crop').auto('format').url()}
                      alt={image.alt || `${project.title} screenshot ${index + 1}`}
                      width={1200}
                      height={850}
                      sizes="(max-width: 760px) 100vw, 50vw"
                    />
                  </figure>
                ))}
            </div>
          </section>
        )}

        {project.architectureImage?.asset && (
          <section className="project-detail-section">
            <p className="section-index">Architecture</p>
            <figure className="project-detail-architecture">
              <Image
                src={urlFor(project.architectureImage)
                  .width(1600)
                  .height(1100)
                  .fit('max')
                  .auto('format')
                  .url()}
                alt={project.architectureImage.alt || `${project.title} architecture`}
                width={1600}
                height={1100}
                sizes="(max-width: 760px) 100vw, 90vw"
              />
            </figure>
          </section>
        )}
      </article>
    </main>
  );
}
