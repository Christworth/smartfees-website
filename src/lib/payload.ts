import config from '@payload-config'
import { getPayload } from 'payload'

import type { Media } from '@/payload-types'

export const getPayloadClient = () => getPayload({ config })

/** Returns the best URL for a media item, preferring a resized WebP version. */
export function mediaUrl(
  media: number | Media | null | undefined,
  size: 'thumbnail' | 'card' | 'hero' = 'card',
): string | null {
  if (!media || typeof media === 'number') return null
  return media.sizes?.[size]?.url || media.url || null
}

export function mediaAlt(media: number | Media | null | undefined, fallback = ''): string {
  if (!media || typeof media === 'number') return fallback
  return media.alt || fallback
}
