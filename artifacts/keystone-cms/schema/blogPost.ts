import { list } from '@keystone-6/core'
import { text, select, timestamp } from '@keystone-6/core/fields'
import { document } from '@keystone-6/fields-document'

function isSignedIn({ session }: { session: any }) {
  return !!session?.data
}

export const BlogPost = list({
  access: {
    operation: {
      query: () => true,
      create: isSignedIn,
      update: isSignedIn,
      delete: isSignedIn,
    },
    filter: {
      query: ({ session }: { session: any }) => {
        if (session?.data) return true
        // Unauthenticated requests only see published posts
        return { status: { equals: 'published' } }
      },
    },
  },
  fields: {
    title: text({ validation: { isRequired: true } }),
    titleAccent: text({ label: 'Title accent (rendered in brand colour)' }),
    slug: text({
      validation: { isRequired: true },
      isIndexed: 'unique',
      ui: { description: 'URL-safe identifier, e.g. responsible-ai-without-policy-theatre' },
    }),
    category: select({
      options: [
        { label: 'AI', value: 'AI' },
        { label: 'Marketing', value: 'Marketing' },
        { label: 'CRM', value: 'CRM' },
        { label: 'Web & Software', value: 'Web & Software' },
        { label: 'Practice', value: 'Practice' },
        { label: 'Design', value: 'Design' },
      ],
      validation: { isRequired: true },
      ui: { displayMode: 'select' },
    }),
    issue: text({ label: 'Issue label (e.g. Issue 09)' }),
    excerpt: text({
      validation: { isRequired: true },
      ui: { displayMode: 'textarea' },
    }),
    content: document({
      formatting: {
        inlineMarks: { bold: true, italic: true, underline: true, code: true },
        listTypes: { ordered: true, unordered: true },
        headingLevels: [2, 3, 4],
        blockTypes: { blockquote: true, code: true },
        softBreaks: true,
      },
      links: true,
      dividers: true,
    }),
    author: text({ defaultValue: 'NyxGen IT — Editorial' }),
    readTime: text({ label: 'Read time (e.g. 8 min read)' }),
    publishedOn: timestamp({ defaultValue: { kind: 'now' } }),
    status: select({
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      defaultValue: 'draft',
      validation: { isRequired: true },
      ui: { displayMode: 'segmented-control' },
    }),
  },
  hooks: {
    validateInput: async ({ resolvedData, addValidationError }) => {
      if (resolvedData.slug && !/^[a-z0-9-]+$/.test(resolvedData.slug as string)) {
        addValidationError('Slug must only contain lowercase letters, numbers, and hyphens.')
      }
    },
  },
  ui: {
    labelField: 'title',
    listView: {
      initialColumns: ['title', 'category', 'status', 'publishedOn'],
      initialSort: { field: 'publishedOn', direction: 'DESC' },
    },
  },
})
