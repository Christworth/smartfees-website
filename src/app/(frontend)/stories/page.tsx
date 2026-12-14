import type { Metadata } from 'next'

import { StoryCard } from '@/components/StoryCard'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Stories' }

export default async function StoriesPage() {
  const payload = await getPayloadClient()
  const stories = await payload.find({ collection: 'stories', limit: 48, depth: 1, overrideAccess: false })

  return (
    <>
      <section className="page-head on-cover">
        <div className="wrap">
          <h1>Stories from schools and the team.</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          {stories.docs.length === 0 ? (
            <p style={{ fontSize: '1.15rem', color: 'var(--muted)' }}>The first stories are on their way.</p>
          ) : (
            <div className="receipts">
              {stories.docs.map((story) => <StoryCard key={story.id} story={story} />)}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
