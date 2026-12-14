import type { CollectionConfig } from 'payload'

import { isEditor, isLoggedIn } from '../access'
import { DISTRICTS, normalizeDistrict, regionOf } from '../lib/districts'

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
  hooks: {
    beforeChange: [
      // Fill the region from the district when it is left empty.
      ({ data }) => {
        const district = normalizeDistrict(data?.district)
        if (district && !data.region) data.region = regionOf(district) ?? data.region
        return data
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    {
      type: 'row',
      fields: [
        {
          name: 'district',
          type: 'text',
          required: true,
          admin: {
            description: 'One of Malawi’s 28 districts, e.g. Lilongwe, Mzimba, Nkhata Bay. Used to place the school on the map.',
          },
          validate: (value: unknown) =>
            typeof value === 'string' && normalizeDistrict(value)
              ? true
              : `Use one of Malawi’s 28 districts: ${DISTRICTS.join(', ')}.`,
          hooks: {
            // Store the official spelling, e.g. "mzuzu" → "Mzimba".
            beforeChange: [({ value }) => normalizeDistrict(value as string) ?? value],
          },
        },
        {
          name: 'region',
          type: 'select',
          options: ['Northern', 'Central', 'Southern'],
          admin: { description: 'Filled in from the district if left empty.' },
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
            { label: 'Kindergarten / nursery', value: 'kindergarten' },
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
