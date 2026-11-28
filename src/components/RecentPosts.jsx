// Carousel of recent Medium posts, each card holding the full post in a
// scrollable reader. Falls back to a link to the blog if the feed can't be
// loaded.
import { useEffect, useMemo, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Keyboard, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import '../styles/RecentPosts.css'
import { formatDate, parsePost, toIsoDate } from '../lib/postContent.js'

const BLOG_URL = 'https://medium.com/skylar-salernos-tech-blog'
const FEED_URL = 'https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/skylar-salernos-tech-blog'

function useFeed() {
  // { status: 'loading' | 'ok' | 'error', items }
  const [feed, setFeed] = useState({ status: 'loading', items: [] })

  useEffect(() => {
    const controller = new AbortController()
    fetch(FEED_URL, { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => {
        if (data.status !== 'ok' || !data.items?.length) throw new Error('empty feed')
        setFeed({ status: 'ok', items: data.items })
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setFeed({ status: 'error', items: [] })
      })
    return () => controller.abort()
  }, [])

  return feed
}

function PostCard({ item }) {
  const { cover, readMinutes, body } = useMemo(() => parsePost(item.content, item.title), [item])
  const tags = (item.categories || []).slice(0, 3)

  return (
    <article className='post-card'>
      {cover ? (
        <div className='post-card-media'>
          <img src={cover} alt='' loading='lazy' />
        </div>
      ) : (
        // no image in the post: show its first tag on a gradient instead
        <div className='post-card-media no-image'>
          <span className='post-card-media-label'>{tags[0] ? `#${tags[0]}` : 'Blog'}</span>
        </div>
      )}
      <div className='post-card-body'>
        <p className='post-card-meta'>
          <time dateTime={toIsoDate(item.pubDate)}>{formatDate(item.pubDate)}</time>
          <span className='post-card-dot'>·</span>
          <span>{readMinutes} min read</span>
        </p>
        <h3 className='post-card-title'>{item.title}</h3>
        <ul className='post-card-tags'>
          {tags.map((tag) => <li key={tag} className='tech-keyword'>{tag}</li>)}
        </ul>
        {/* Focusable so it can be scrolled from the keyboard; swiper-no-swiping
            lets you drag-select text without the carousel moving. */}
        <div className='post-card-reader swiper-no-swiping' tabIndex={0} role='region' aria-label={`Full text: ${item.title}`}>
          {body}
        </div>
      </div>
    </article>
  )
}

export default function RecentPosts() {
  const { status, items } = useFeed()

  return (
    <div id='blog-section' className='section' data-crumb='Recent Posts'>
      <h3>Recent Posts:</h3>
      {status === 'error' ? (
        <p className='post-card-fallback'>
          Couldn't load recent posts right now. <a href={BLOG_URL}>Read the blog on Medium</a>
        </p>
      ) : status === 'ok' && (
        // mounted once the posts are in, so loop mode starts with real slides
        <Swiper
          modules={[Navigation, Pagination, Keyboard]}
          loop={items.length > 1}
          spaceBetween={24}
          navigation
          pagination={{ clickable: true }}
          keyboard={{ enabled: true, onlyInViewport: true }}
        >
          {items.map((item) => (
            <SwiperSlide key={item.guid || item.link}>
              <PostCard item={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  )
}
