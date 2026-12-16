import { sanityFetch } from './client';
import { PROJECTS_QUERY, PROJECT_BY_SLUG_QUERY } from './queries';
import type { Project, ProjectSummary } from './types';

export function getProjects() {
  return sanityFetch<ProjectSummary[]>(PROJECTS_QUERY);
}

export function getProjectBySlug(slug: string) {
  return sanityFetch<Project | null>(PROJECT_BY_SLUG_QUERY, { slug });
}
