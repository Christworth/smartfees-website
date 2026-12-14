import type { CollectionConfig } from 'payload'

import { isEditor, isLoggedIn } from '../access'

export const Schools: CollectionConfig = {
  slug: 'schools',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'district', 'status', 'showOnSite'],
    group: 'Content',
  },
  access: {
    // The public site only lists schools that agreed to be shown.
    read: ({ req: { user } }) => (user ? true : { showOnSite: { equals: true } }),
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isEditor,
  },
  versions: { maxPerDoc: 20 },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    {
      type: 'row',
      fields: [
        { name: 'district', type: 'text', required: true },
        {
          name: 'region',
          type: 'select',
          options: ['Northern', 'Central', 'Southern'],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'schoolType',
          type: 'select',
          options: [
            { label: 'Primary', value: 'primary' },
            { label: 'Secondary', value: 'secondary' },
            { label: 'Primary and secondary', value: 'combined' },
            { label: 'College / tertiary', value: 'tertiary' },
          ],
        },
        {
          name: 'status',
          type: 'select',
          required: true,
          defaultValue: 'onboarding',
          options: [
            { label: 'Onboarding', value: 'onboarding' },
            { label: 'Live', value: 'live' },
          ],
        },
      ],
    },
    { name: 'dateJoined', type: 'date' },
    { name: 'website', type: 'text' },
    {
      name: 'quote',
      type: 'group',
      admin: { description: 'Optional approved quote from the head teacher or bursar.' },
      fields: [
        { name: 'text', type: 'textarea' },
        { name: 'attribution', type: 'text' },
      ],
    },
    {
      name: 'showOnSite',
      type: 'checkbox',
      defaultValue: false,
      label: 'The school has agreed to be listed on smartfees.mw',
      admin: { position: 'sidebar' },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      label: 'Feature on the home page',
      admin: { position: 'sidebar' },
    },
  ],
}
