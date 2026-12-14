import type { CollectionConfig, Where } from 'payload'

import { isEditor } from '../access'

export const Partners: CollectionConfig = {
  slug: 'partners',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'logoApproved', 'active'],
    group: 'Content',
  },
  access: {
    // A partner appears publicly only when active AND its logo use is approved in writing.
    read: ({ req: { user } }) =>
      user
        ? true
        : ({ and: [{ active: { equals: true } }, { logoApproved: { equals: true } }] } as Where),
    create: isEditor,
    update: isEditor,
    delete: isEditor,
  },
  defaultSort: 'displayOrder',
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        { name: 'logo', type: 'upload', relationTo: 'media' },
        {
          name: 'logoDark',
          type: 'upload',
          relationTo: 'media',
          admin: { description: 'Version for dark backgrounds (optional).' },
        },
      ],
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Mobile money', value: 'mobile-money' },
        { label: 'Bank', value: 'bank' },
        { label: 'Technology', value: 'technology' },
        { label: 'Government', value: 'government' },
        { label: 'Other', value: 'other' },
      ],
    },
    { name: 'website', type: 'text' },
    { name: 'description', type: 'textarea' },
    {
      name: 'displayOrder',
      type: 'number',
      defaultValue: 100,
      admin: { position: 'sidebar', description: 'Lower numbers show first.' },
    },
    {
      name: 'logoApproved',
      type: 'checkbox',
      defaultValue: false,
      label: 'Partner has approved logo use in writing',
      admin: { position: 'sidebar' },
    },
    {
      name: 'active',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar' },
    },
  ],
}
