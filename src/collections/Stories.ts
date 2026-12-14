import { APIError, type CollectionConfig, type FieldHook } from 'payload'

import { isEditor, isLoggedIn, publishedOrLoggedIn } from '../access'

const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)

const fillSlug: FieldHook = ({ value, data }) => {
  if (typeof value === 'string' && value.trim()) return slugify(value)
  if (typeof data?.title === 'string') return slugify(data.title)
  return value
}

export const Stories: CollectionConfig = {
  slug: 'stories',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedAt', '_status'],
    group: 'Content',
    preview: (doc) => `/stories/${doc.slug}`,
  },
  access: {
    read: publishedOrLoggedIn,
    create: isLoggedIn,
    // Contributors may edit drafts; only editors and admins can publish (see beforeChange).
    update: isLoggedIn,
    delete: isEditor,
  },
  versions: { drafts: true, maxPerDoc: 30 },
  hooks: {
    beforeChange: [
      ({ data, req }) => {
        const role = (req.user as { role?: string } | null)?.role
        if (data._status === 'published' && role === 'contributor') {
          throw new APIError('Contributors can save drafts; an editor publishes.', 403, null, true)
        }
        if (data._status === 'published' && !data.publishedAt) {
          data.publishedAt = new Date().toISOString()
        }
        return data
      },
    ],
  },
  defaultSort: '-publishedAt',
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: { position: 'sidebar', description: 'Filled from the title if left empty.' },
      hooks: { beforeValidate: [fillSlug] },
    },
    { name: 'coverImage', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      maxLength: 280,
      admin: { description: 'Two lines shown on story cards and in link previews.' },
    },
    { name: 'body', type: 'richText', required: true },
    {
      name: 'category',
      type: 'select',
      required: true,
      admin: { position: 'sidebar' },
      options: [
        { label: 'School story', value: 'school-story' },
        { label: 'Product update', value: 'product-update' },
        { label: 'Partner news', value: 'partner-news' },
        { label: 'Press', value: 'press' },
      ],
    },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar' } },
    { name: 'author', type: 'text', admin: { position: 'sidebar' } },
    {
      name: 'relatedSchools',
      type: 'relationship',
      relationTo: 'schools',
      hasMany: true,
    },
    {
      name: 'relatedPartners',
      type: 'relationship',
      relationTo: 'partners',
      hasMany: true,
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea', maxLength: 160 },
      ],
    },
  ],
}
