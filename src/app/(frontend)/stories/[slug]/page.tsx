import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { getPayloadClient, mediaAlt, mediaUrl } from '@/lib/payload'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

async function getStory(slug: string) {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'stories',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
    overrideAccess: false,
  })
  return result.docs[0]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = await getStory((await params).slug)
  if (!story) return {}
  const image = mediaUrl(story.coverImage, 'hero')
  return {
    title: story.seo?.title || story.title,
    description: story.seo?.description || story.summary,
    openGraph: { images: image ? [image] : undefined },
  }
}

export default async function StoryPage({ params }: Props) {
  const story = await getStory((await params).slug)
  if (!story) notFound()
  const cover = mediaUrl(story.coverImage, 'hero')

  return (
    <article>
      <header className="page-head on-cover">
        <div className="wrap">
          <h1>{story.title}</h1>
          <p className="num" style={{ fontSize: '1rem' }}>
            {story.publishedAt &&
              new Date(story.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            {story.author ? ` · ${story.author}` : ''}
          </p>
        </div>
      </header>
      <div className="section section-leaf">
        <div className="wrap prose">
          {cover && <img src={cover} alt={mediaAlt(story.coverImage)} style={{ marginTop: 0 }} />}
          <RichText data={story.body} />
        </div>
      </div>
    </article>
  )
}
