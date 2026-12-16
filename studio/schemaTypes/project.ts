import {DocumentIcon} from '@sanity/icons/Document'
import {defineArrayMember, defineField, defineType} from 'sanity'

const imageFields = [
  defineField({
    name: 'alt',
    title: 'Alternative text',
    type: 'string',
    description: 'Describe the image for accessibility and screen readers.',
    validation: (rule) => rule.required(),
  }),
]

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  icon: DocumentIcon,
  groups: [
    {name: 'basics', title: 'Basic Information', default: true},
    {name: 'images', title: 'Images'},
    {name: 'technology', title: 'Technologies & Links'},
    {name: 'display', title: 'Portfolio Display'},
    {name: 'caseStudy', title: 'Case Study'},
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'basics',
      description: 'The project name shown throughout your portfolio.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'basics',
      description: 'The unique URL-friendly identifier for this project.',
      options: {source: 'title', maxLength: 96},
      validation: (rule) =>
        rule.required().custom(async (slug, context) => {
          if (!slug?.current) return true

          const client = context.getClient({apiVersion: '2025-01-01'})
          const documentId = context.document?._id?.replace(/^drafts\./, '') ?? ''
          const existingCount = await client.fetch(
            'count(*[_type == "project" && slug.current == $slug && _id != $documentId && _id != $draftId])',
            {slug: slug.current, documentId, draftId: `drafts.${documentId}`},
          )

          return existingCount === 0 || 'A project with this slug already exists.'
        }),
    }),
    defineField({
      name: 'shortDescription',
      type: 'text',
      rows: 3,
      group: 'basics',
      description: 'A concise summary used in project cards and previews.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'overview',
      type: 'text',
      rows: 5,
      group: 'basics',
      description: 'A high-level introduction to the project.',
    }),
    defineField({
      name: 'category',
      type: 'string',
      group: 'basics',
      description: 'The portfolio category, such as Web App, Mobile, or Open Source.',
    }),
    defineField({
      name: 'projectStatus',
      title: 'Project status',
      type: 'string',
      group: 'basics',
      description: 'The current lifecycle status of this project.',
      options: {
        list: [
          {title: 'Completed', value: 'Completed'},
          {title: 'In Progress', value: 'In Progress'},
          {title: 'Archived', value: 'Archived'},
        ],
        layout: 'radio',
      },
      initialValue: 'In Progress',
    }),
    defineField({
      name: 'coverImage',
      type: 'image',
      group: 'images',
      description: 'The main image used for project cards and previews.',
      options: {hotspot: true},
      fields: imageFields,
    }),
    defineField({
      name: 'gallery',
      type: 'array',
      group: 'images',
      description: 'Additional screenshots or visuals for this project.',
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: imageFields,
        }),
      ],
    }),
    defineField({
      name: 'architectureImage',
      type: 'image',
      group: 'images',
      description: 'An optional architecture diagram or system overview.',
      options: {hotspot: true},
      fields: imageFields,
    }),
    defineField({
      name: 'technologies',
      type: 'array',
      group: 'technology',
      description: 'Languages, frameworks, and tools used to build the project.',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'githubUrl',
      title: 'GitHub URL',
      type: 'url',
      group: 'technology',
      description: 'Link to the source repository.',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'liveDemoUrl',
      title: 'Live demo URL',
      type: 'url',
      group: 'technology',
      description: 'Link to the deployed project.',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'additionalUrl',
      title: 'Additional URL',
      type: 'url',
      group: 'technology',
      description: 'An optional link to documentation, a case study, or another resource.',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'featured',
      type: 'boolean',
      group: 'display',
      description: 'Highlight this project in featured portfolio sections.',
      initialValue: false,
    }),
    defineField({
      name: 'displayOrder',
      type: 'number',
      group: 'display',
      description:
        'A non-negative whole number used to order projects. Lower numbers appear first.',
      initialValue: 0,
      validation: (rule) => rule.integer().min(0),
    }),
    defineField({
      name: 'startDate',
      type: 'date',
      group: 'display',
      description: 'When work on the project began.',
    }),
    defineField({
      name: 'completionDate',
      type: 'date',
      group: 'display',
      description: 'When the project was completed, if applicable.',
      validation: (rule) =>
        rule.custom((completionDate, context) => {
          const startDate = context.document?.startDate
          if (startDate && completionDate && completionDate < startDate) {
            return 'Completion date must be on or after the start date.'
          }
          return true
        }),
    }),
    defineField({
      name: 'myRole',
      title: 'My role',
      type: 'string',
      group: 'caseStudy',
      description: 'Your role and responsibilities on this project.',
    }),
    defineField({
      name: 'problemStatement',
      type: 'text',
      rows: 5,
      group: 'caseStudy',
      description: 'The problem or need that motivated this project.',
    }),
    defineField({
      name: 'solution',
      type: 'text',
      rows: 5,
      group: 'caseStudy',
      description: 'How the project addresses the problem.',
    }),
    defineField({
      name: 'keyFeatures',
      type: 'array',
      group: 'caseStudy',
      description: 'The most important capabilities of the project.',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'challenges',
      type: 'array',
      group: 'caseStudy',
      description: 'Notable technical or product challenges encountered.',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'lessonsLearned',
      type: 'text',
      rows: 5,
      group: 'caseStudy',
      description: 'What you learned while building or delivering this project.',
    }),
    defineField({
      name: 'detailedContent',
      title: 'Detailed content',
      type: 'array',
      group: 'caseStudy',
      description: 'Long-form case study content with headings, lists, and links.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'Heading 2', value: 'h2'},
            {title: 'Heading 3', value: 'h3'},
            {title: 'Quote', value: 'blockquote'},
          ],
          lists: [
            {title: 'Bullet', value: 'bullet'},
            {title: 'Numbered', value: 'number'},
          ],
          marks: {
            annotations: [
              defineArrayMember({
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  defineField({
                    name: 'href',
                    type: 'url',
                    validation: (rule) => rule.uri({scheme: ['http', 'https']}),
                  }),
                ],
              }),
            ],
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      coverImage: 'coverImage',
      projectStatus: 'projectStatus',
    },
    prepare({title, category, coverImage, projectStatus}) {
      const details = [category, projectStatus].filter(Boolean).join(' · ')

      return {
        title: title || 'Untitled project',
        subtitle: details || 'Project',
        media: coverImage,
      }
    },
  },
})
