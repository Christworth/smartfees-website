import { getPayloadClient } from '@/lib/payload'

/** Active promotions, as the public sees them (access rules applied). */
export async function activePromotions() {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'promotions', limit: 10, depth: 0, overrideAccess: false })
  return res.docs
}

export const formatMWK = (n: number) => `MWK ${n.toLocaleString('en-GB')}`
