const projectCardFields = `
  _id,
  title,
  "slug": slug.current,
  shortDescription,
  category,
  projectStatus,
  technologies,
  coverImage {
    _type,
    alt,
    crop,
    hotspot,
    asset->{_id, url, metadata{dimensions, lqip}}
  },
  githubUrl,
  liveDemoUrl,
  additionalUrl,
  featured,
  displayOrder,
  startDate,
  completionDate
`;

export const PROJECTS_QUERY = `*[
  _type == "project" &&
  defined(slug.current) &&
  !(_id in path("drafts.**"))
] | order(featured desc, displayOrder asc, title asc) {${projectCardFields}}`;

export const PROJECT_BY_SLUG_QUERY = `*[
  _type == "project" &&
  slug.current == $slug &&
  !(_id in path("drafts.**"))
][0]{
  ${projectCardFields},
  overview,
  myRole,
  problemStatement,
  solution,
  keyFeatures,
  challenges,
  lessonsLearned,
  detailedContent,
  gallery[]{
    _key,
    _type,
    alt,
    crop,
    hotspot,
    asset->{_id, url, metadata{dimensions, lqip}}
  },
  architectureImage{
    _type,
    alt,
    crop,
    hotspot,
    asset->{_id, url, metadata{dimensions, lqip}}
  }
}`;
