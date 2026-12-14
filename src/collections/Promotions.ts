import type { CollectionConfig } from 'payload'

import { isEditor } from '../access'
import { isTestSite } from '../lib/site'

export const Promotions: CollectionConfig = {
  slug: 'promotions',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'active', 'permitNumber', 'updatedAt'],
    group: 'Content',
    description:
      'Offers shown on /promotions and in a banner on the home page. A prize draw needs a MAGLA permit before it is advertised publicly.',
  },
  access: {
    // The test site shows every promotion so it can be previewed; the live site only shows active ones.
    read: ({ req: { user } }) => (user || isTestSite() ? true : { active: { equals: true } }),
    create: isEditor,
    update: isEditor,
    delete: isEditor,
  },
  versions: { maxPerDoc: 30 },
  defaultSort: 'displayOrder',
  fields: [
    { name: 'title', type: 'text', required: true, admin: { description: 'Short name, e.g. "Term 1, 2027 tuition draw".' } },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { position: 'sidebar', description: 'Used for the link to this offer, e.g. /promotions#term-1-2027' },
    },
    { name: 'headline', type: 'text', required: true },
    { name: 'summary', type: 'textarea', required: true },
    { name: 'bannerText', type: 'text', admin: { description: 'One line for the home-page banner.' } },
    {
      type: 'row',
      fields: [
        { name: 'fundAmount', type: 'number', label: 'Fund (MWK)', min: 0 },
        { name: 'maxPercent', type: 'number', label: 'Up to (%)', min: 0, max: 100 },
      ],
    },
    {
      name: 'keyFacts',
      type: 'array',
      maxRows: 4,
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'value', type: 'text', required: true },
      ],
    },
    {
      name: 'steps',
      type: 'array',
      label: 'How it works',
      maxRows: 5,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea', required: true },
      ],
    },
    {
      name: 'terms',
      type: 'array',
      label: 'Terms and conditions',
      admin: { description: 'Each row is one numbered clause.' },
      fields: [{ name: 'text', type: 'textarea', required: true }],
    },
    {
      name: 'permitNumber',
      type: 'text',
      label: 'MAGLA permit number',
      admin: {
        position: 'sidebar',
        description: 'Malawi Gaming and Lotteries Authority permit for the draw. Shown on the page once entered.',
      },
    },
    { name: 'displayOrder', type: 'number', defaultValue: 100, admin: { position: 'sidebar' } },
    {
      name: 'active',
      type: 'checkbox',
      defaultValue: false,
      label: 'Show on the website',
      admin: { position: 'sidebar' },
    },
  ],
}
