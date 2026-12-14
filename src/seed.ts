/**
 * Seeds starter content. Run once on a fresh database: npm run seed
 * Partners are created with logoApproved = false, so they stay hidden
 * from the public site until each partner approves logo use in writing.
 */
import config from '@payload-config'
import { getPayload } from 'payload'

const payload = await getPayload({ config })

const partners = [
  { name: 'Airtel Money', category: 'mobile-money', displayOrder: 10 },
  { name: 'TNM Mpamba', category: 'mobile-money', displayOrder: 20 },
  { name: 'OneKhusa', category: 'technology', displayOrder: 30 },
] as const

for (const partner of partners) {
  const existing = await payload.find({
    collection: 'partners',
    where: { name: { equals: partner.name } },
    limit: 1,
  })
  if (existing.totalDocs === 0) {
    await payload.create({
      collection: 'partners',
      data: { ...partner, active: true, logoApproved: false },
    })
    payload.logger.info(`Created partner ${partner.name}`)
  }
}

await payload.updateGlobal({
  slug: 'site-settings',
  data: {
    heroTitle: 'School fees, paid from your phone',
    steps: [
      {
        title: 'The school joins Smartfees',
        text: 'We set up the school, its classes and its fee structure.',
      },
      {
        title: 'Parents pay by mobile money or bank',
        text: 'Pay with Airtel Money, TNM Mpamba or your bank, and get a receipt straight away.',
      },
      {
        title: 'The school sees every payment',
        text: 'Bursars see who has paid, in real time, with reports ready for reconciliation.',
      },
    ],
    faqs: [
      {
        audience: 'parents',
        question: 'Will Smartfees ask for my PIN?',
        answer: 'Never. Smartfees will never ask for your mobile money or bank PIN.',
      },
    ],
  },
})

payload.logger.info('Seed complete')
process.exit(0)
