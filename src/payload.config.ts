import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Enquiries } from './collections/Enquiries'
import { Media } from './collections/Media'
import { Partners } from './collections/Partners'
import { Promotions } from './collections/Promotions'
import { Schools } from './collections/Schools'
import { Stories } from './collections/Stories'
import { Users } from './collections/Users'
import { AppLinks } from './globals/AppLinks'
import { SiteSettings } from './globals/SiteSettings'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' | Smartfees admin' },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [Stories, Promotions, Schools, Partners, Media, Enquiries, Users],
  globals: [SiteSettings, AppLinks],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    // Schema changes go through committed migrations (npm run migrate:create).
    // In production the app applies pending migrations when it starts.
    push: false,
    migrationDir: path.resolve(dirname, 'migrations'),
    prodMigrations: migrations,
  }),
  sharp,
  graphQL: { disable: true },
})
