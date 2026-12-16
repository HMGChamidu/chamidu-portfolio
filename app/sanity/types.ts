import type { PortableTextBlock } from '@portabletext/types';
import type { SanityImageLike } from '@sanity/image-url';

export type ProjectImage = SanityImageLike & {
  _type: 'image';
  alt?: string;
  _key?: string;
};

export type ProjectSummary = {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  category?: string;
  projectStatus?: string;
  technologies?: string[];
  coverImage?: ProjectImage;
  githubUrl?: string;
  liveDemoUrl?: string;
  additionalUrl?: string;
  featured?: boolean;
  displayOrder?: number;
  startDate?: string;
  completionDate?: string;
};

export type Project = ProjectSummary & {
  overview?: string;
  myRole?: string;
  problemStatement?: string;
  solution?: string;
  keyFeatures?: string[];
  challenges?: string[];
  lessonsLearned?: string;
  detailedContent?: PortableTextBlock[];
  gallery?: ProjectImage[];
  architectureImage?: ProjectImage;
};
