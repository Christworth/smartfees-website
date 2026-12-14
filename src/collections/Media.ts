import path from 'path'
import type { CollectionConfig } from 'payload'

import { anyone, isEditor, isLoggedIn } from '../access'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: { group: 'Content' },
  access: {
    read: anyone,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isEditor,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      admin: { description: 'Describe the image for screen readers and slow connections.' },
    },
    { name: 'caption', type: 'text' },
    {
      name: 'consentOnFile',
      type: 'checkbox',
      label: 'Signed consent is on file for any people (especially children) in this photo',
    },
  ],
  upload: {
    // On the server this is a Docker volume (see docker-compose.yml).
    staticDir: process.env.MEDIA_DIR || path.resolve(process.cwd(), 'media'),
    mimeTypes: ['image/*', 'application/pdf', 'application/vnd.android.package-archive'],
    imageSizes: [
      { name: 'thumbnail', width: 400, formatOptions: { format: 'webp' } },
      { name: 'card', width: 800, formatOptions: { format: 'webp' } },
      { name: 'hero', width: 1600, formatOptions: { format: 'webp' } },
    ],
    adminThumbnail: 'thumbnail',
  },
}
