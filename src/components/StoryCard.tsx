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
  const date = story.publishedAt
    ? new Date(story.publishedAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    : null
  return (
    <Link className="receipt-card" href={`/stories/${story.slug}`}>
      {cover ? <img src={cover} alt={mediaAlt(story.coverImage)} loading="lazy" /> : <span />}
      <div className="body">
        <div className="meta">
          <span>{categoryLabel[story.category]}</span>
          {date && <span className="num">{date}</span>}
        </div>
        <h3>{story.title}</h3>
        <p>{story.summary}</p>
      </div>
    </Link>
  )
}
