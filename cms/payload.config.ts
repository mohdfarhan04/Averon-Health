import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'

if (!process.env.PAYLOAD_SECRET) throw new Error('Set PAYLOAD_SECRET in cms/.env')

export const serviceSlugs = ['medical-credentialing','provider-enrollment','payer-contracting','practice-consulting','hipaa-compliance'] as const

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET,
  db: sqliteAdapter({ client: { url: process.env.DATABASE_URL || 'file:./averon.db' } }),
  admin: { user: 'users', meta: { titleSuffix: ' | Averon Insights' } },
  collections: [
    {
      slug: 'users',
      auth: true,
      admin: { useAsTitle: 'email' },
      fields: [],
    },
    {
      slug: 'posts',
      admin: { useAsTitle: 'title', defaultColumns: ['title', 'category', '_status', 'updatedAt'] },
      versions: { drafts: true },
      access: {
        read: ({ req }) => req.user ? true : { _status: { equals: 'published' } },
        readVersions: ({ req }) => Boolean(req.user),
      },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'slug', type: 'text', unique: true, required: true,
          admin: { description: 'URL ending, e.g. payer-enrollment-guide. Changing this breaks existing links.' },
          validate: (value: string | null | undefined) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value || '') || 'Use lowercase letters, numbers and single hyphens.' },
        { name: 'category', type: 'text', required: true },
        { name: 'excerpt', type: 'textarea', required: true },
        { name: 'sections', type: 'array', required: true, minRows: 1, fields: [
          { name: 'title', type: 'text', required: true },
          { name: 'text', type: 'textarea', required: true },
        ] },
        { name: 'service', label: 'Related service', type: 'select',
          options: [...serviceSlugs] },
      ],
    },
  ],
})
