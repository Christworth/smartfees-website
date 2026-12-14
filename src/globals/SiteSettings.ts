import type { GlobalConfig } from 'payload'

import { anyone, isAdmin } from '../access'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { group: 'Admin' },
  access: { read: anyone, update: isAdmin },
  versions: { max: 20 },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Home page',
          fields: [
            {
              name: 'heroTitle',
              type: 'text',
              required: true,
              defaultValue: 'School fees, paid from your phone',
            },
            {
              name: 'heroSubtitle',
              type: 'textarea',
              defaultValue:
                'Smartfees lets parents pay school fees with mobile money or bank, and gives schools one clear view of every payment.',
            },
            { name: 'heroImage', type: 'upload', relationTo: 'media' },
            {
              name: 'stats',
              type: 'array',
              maxRows: 4,
              admin: {
                description:
                  'Only real figures supplied by the team. Leave empty rather than estimate.',
              },
              fields: [
                { name: 'value', type: 'text', required: true },
                { name: 'label', type: 'text', required: true },
              ],
            },
            {
              name: 'steps',
              type: 'array',
              label: 'How it works',
              maxRows: 4,
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'text', type: 'textarea', required: true },
              ],
            },
          ],
        },
        {
          label: 'Contact',
          fields: [
            {
              name: 'contacts',
              type: 'array',
              label: 'Contact emails',
              admin: {
                description:
                  'Shown in the footer, on the Contact page and next to the demo form. Rows with the same purpose are grouped. If empty, the built-in Smartfees addresses are shown.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'purpose',
                      type: 'select',
                      required: true,
                      options: [
                        { label: 'Onboarding enquiries', value: 'onboarding' },
                        { label: 'Technical contact', value: 'technical' },
                        { label: 'General', value: 'general' },
                      ],
                    },
                    { name: 'email', type: 'email', required: true },
                  ],
                },
              ],
            },
            { name: 'phone', type: 'text' },
            { name: 'whatsapp', type: 'text', admin: { description: 'International format, e.g. 265...' } },
            { name: 'email', type: 'email' },
            { name: 'address', type: 'textarea' },
            {
              name: 'socialLinks',
              type: 'array',
              fields: [
                {
                  name: 'platform',
                  type: 'select',
                  required: true,
                  options: ['Facebook', 'LinkedIn', 'X', 'Instagram', 'YouTube', 'TikTok'],
                },
                { name: 'url', type: 'text', required: true },
              ],
            },
          ],
        },
        {
          label: 'FAQs',
          fields: [
            {
              name: 'faqs',
              type: 'array',
              fields: [
                {
                  name: 'audience',
                  type: 'select',
                  required: true,
                  options: [
                    { label: 'Parents', value: 'parents' },
                    { label: 'Schools', value: 'schools' },
                  ],
                },
                { name: 'question', type: 'text', required: true },
                { name: 'answer', type: 'textarea', required: true },
              ],
            },
          ],
        },
      ],
    },
  ],
}
