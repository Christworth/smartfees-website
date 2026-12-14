import type { Metadata } from 'next'

import { StoryCard } from '@/components/StoryCard'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Stories' }

export default async function StoriesPage() {
  const payload = await getPayloadClient()
  const stories = await payload.find({
    collection: 'stories',
    limit: 48,
    depth: 1,
    overrideAccess: false,
  })

  return (
    <section className="section">
      <div className="wrap">
        <h1>Stories</h1>
        {stories.docs.length === 0 ? (
          <p className="muted">The first stories are on their way.</p>
        ) : (
          <div className="grid">
            {stories.docs.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
