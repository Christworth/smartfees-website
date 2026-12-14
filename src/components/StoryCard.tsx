import Link from 'next/link'

import { mediaAlt, mediaUrl } from '@/lib/payload'
import type { Story } from '@/payload-types'

const categoryLabel: Record<Story['category'], string> = {
  'school-story': 'School story',
  'product-update': 'Product update',
  'partner-news': 'Partner news',
  press: 'Press',
}

export function StoryCard({ story }: { story: Story }) {
  const cover = mediaUrl(story.coverImage, 'card')
  return (
    <article className="card">
      <Link href={`/stories/${story.slug}`}>
        {cover && <img src={cover} alt={mediaAlt(story.coverImage)} loading="lazy" />}
        <div className="card-body">
          <span className="badge">{categoryLabel[story.category]}</span>
          <h3>{story.title}</h3>
          <p className="muted">{story.summary}</p>
        </div>
      </Link>
    </article>
  )
}
