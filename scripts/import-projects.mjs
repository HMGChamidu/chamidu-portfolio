import {readFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {createClient} from '@sanity/client'
import nextEnv from '@next/env'

const {loadEnvConfig} = nextEnv
loadEnvConfig(process.cwd())

const args = new Set(process.argv.slice(2))
const allowedArgs = new Set(['--apply', '--dry-run', '--replace'])

for (const arg of args) {
  if (!allowedArgs.has(arg)) {
    throw new Error(`Unknown option: ${arg}`)
  }
}

const apply = args.has('--apply')
const replace = args.has('--replace')

if (apply && args.has('--dry-run')) {
  throw new Error('Choose either --apply or --dry-run, not both.')
}

if (replace && !apply) {
  throw new Error('--replace requires --apply.')
}

const sourcePath = fileURLToPath(
  new URL('../migration/projects.json', import.meta.url),
)
const sourceProjects = JSON.parse(await readFile(sourcePath, 'utf8'))

const projectDocuments = sourceProjects.map((project) => {
  const document = {
    _id: `project-${project.slug}`,
    _type: 'project',
    title: project.title,
    slug: {_type: 'slug', current: project.slug},
    shortDescription: project.description,
    category: project.category,
    technologies: project.technologies,
    featured: project.featured,
    displayOrder: project.displayOrder,
  }

  if (project.githubUrl) document.githubUrl = project.githubUrl
  if (project.liveDemoUrl) document.liveDemoUrl = project.liveDemoUrl

  return document
})

const seenIds = new Set()
const seenSlugs = new Set()

for (const document of projectDocuments) {
  if (!document.title || !document.slug.current || !document.shortDescription) {
    throw new Error(`Project ${document._id} is missing a required field.`)
  }

  if (seenIds.has(document._id) || seenSlugs.has(document.slug.current)) {
    throw new Error(`Duplicate migration ID or slug: ${document.slug.current}`)
  }

  if (!Number.isInteger(document.displayOrder) || document.displayOrder < 0) {
    throw new Error(`Invalid display order for ${document._id}.`)
  }

  for (const field of ['githubUrl', 'liveDemoUrl']) {
    if (!document[field]) continue
    const url = new URL(document[field])
    if (!['http:', 'https:'].includes(url.protocol)) {
      throw new Error(`Invalid URL in ${field} for ${document._id}.`)
    }
  }

  seenIds.add(document._id)
  seenSlugs.add(document.slug.current)
}

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '8nji9js9',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-01-01',
  useCdn: false,
  perspective: 'raw',
  ...(apply ? {token: process.env.SANITY_API_WRITE_TOKEN} : {}),
})

if (apply && !process.env.SANITY_API_WRITE_TOKEN) {
  throw new Error(
    'SANITY_API_WRITE_TOKEN is required with --apply. No documents were written.',
  )
}

const existingProjects = apply
  ? await client.fetch(
      `*[_type == "project" && (_id in $ids || slug.current in $slugs)]{
        _id,
        title,
        "slug": slug.current
      }`,
      {
        ids: projectDocuments.map((project) => project._id),
        slugs: projectDocuments.map((project) => project.slug.current),
      },
    )
  : []

const existingById = new Map(
  existingProjects.map((project) => [project._id, project]),
)
const conflicts = existingProjects.filter(
  (existing) =>
    seenSlugs.has(existing.slug) &&
    !seenIds.has(existing._id),
)

if (conflicts.length > 0) {
  throw new Error(
    `Slug conflict with existing document(s): ${conflicts
      .map((project) => `${project.slug} (${project._id})`)
      .join(', ')}`,
  )
}

const pendingProjects = projectDocuments.filter((project) => {
  const existing = existingById.get(project._id)
  if (!existing) return true

  if (replace) return true

  console.log(`SKIP ${project._id}: document already exists`)
  return false
})

if (!apply) {
  console.log(`Dry run: ${projectDocuments.length} project(s) validated for import.`)
  console.log(
    'No Sanity API request or document write was made. Existing-document conflicts are checked when applying.',
  )
  console.log(`Use --apply to import after reviewing these records:`)
  for (const project of projectDocuments) {
    console.log(`  ${project._id}: ${project.title}`)
  }
  process.exit(0)
}

console.log(
  `Apply: ${pendingProjects.length} project(s) will be imported; ${
    projectDocuments.length - pendingProjects.length
  } existing document(s) skipped.`,
)

for (const document of pendingProjects) {
  if (replace) {
    await client.createOrReplace(document)
    console.log(`REPLACED ${document._id}`)
  } else {
    await client.createIfNotExists(document)
    console.log(`IMPORTED ${document._id}`)
  }
}

const verifiedProjects = await client.fetch(
  `*[_type == "project" && _id in $ids]{
    _id,
    title,
    "slug": slug.current
  }`,
  {ids: projectDocuments.map((project) => project._id)},
)
const verifiedById = new Map(
  verifiedProjects.map((project) => [project._id, project]),
)
const missingProjects = projectDocuments.filter((project) => {
  const saved = verifiedById.get(project._id)
  return saved?.title !== project.title || saved?.slug !== project.slug.current
})

if (missingProjects.length > 0) {
  throw new Error(
    `Post-import validation failed for: ${missingProjects
      .map((project) => project._id)
      .join(', ')}`,
  )
}

console.log(`Migration complete. Verified ${verifiedProjects.length} published project(s).`)
