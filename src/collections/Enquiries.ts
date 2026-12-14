import type { CollectionConfig } from 'payload'

import { isAdmin, isEditor, isLoggedIn } from '../access'

/**
 * Demo requests and contact messages. The public form writes through a
 * server action (src/app/(frontend)/actions.ts), not the open API.
 */
export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'type', 'organisation', 'phone', 'createdAt', 'handled'],
    group: 'Leads',
  },
  access: {
    read: isLoggedIn,
    create: isEditor,
    update: isLoggedIn,
    delete: isAdmin,
  },
  fields: [
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        { label: 'School demo request', value: 'demo' },
        { label: 'General enquiry', value: 'contact' },
      ],
    },
    { name: 'name', type: 'text', required: true },
    { name: 'organisation', type: 'text', label: 'School / organisation' },
    { name: 'role', type: 'text' },
    { name: 'phone', type: 'text' },
    { name: 'email', type: 'email' },
    { name: 'district', type: 'text' },
    { name: 'message', type: 'textarea' },
    {
      name: 'handled',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
  ],
}
