import type { GlobalConfig } from 'payload'

import { anyone, isEditor } from '../access'

export const AppLinks: GlobalConfig = {
  slug: 'app-links',
  label: 'App download',
  admin: { group: 'Content' },
  access: { read: anyone, update: isEditor },
  versions: { max: 20 },
  fields: [
    { name: 'googlePlayUrl', type: 'text', label: 'Google Play link' },
    { name: 'appStoreUrl', type: 'text', label: 'App Store link' },
    {
      name: 'apkFile',
      type: 'upload',
      relationTo: 'media',
      label: 'Direct Android download (APK)',
      admin: { description: 'Only if the app is not on Google Play.' },
    },
    { name: 'qrCode', type: 'upload', relationTo: 'media', label: 'QR code image' },
    { name: 'currentVersion', type: 'text' },
    { name: 'releaseNotes', type: 'textarea' },
    {
      name: 'installSteps',
      type: 'array',
      fields: [{ name: 'step', type: 'text', required: true }],
    },
  ],
}
