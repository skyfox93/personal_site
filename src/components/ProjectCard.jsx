import { useEffect, useRef, useState } from 'react'

// Muted, looping Vimeo embed for the card, with Vimeo's own player controls
const previewUrlFor = (videoURL) => {
  if (!videoURL?.includes('player.vimeo.com')) return null
  const url = new URL(videoURL)
  const playerParams = {
    autoplay: 1,
    muted: 1,
    loop: 1,
    play_button_position:"center",
    quality_selector: 0,
    title: 0,
    byline: 0,
    portrait: 0

  }
  for (const [param, val] of Object.entries(playerParams)) url.searchParams.set(param, val)
  return url.toString()
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// True while the element is on (or near) screen. Previews only load then,
// and unloading them when they leave pauses them.
function useNearViewport(ref, enabled) {
  const [near, setNear] = useState(false)
  useEffect(() => {
    if (!enabled || !ref.current || !('IntersectionObserver' in window) || prefersReducedMotion()) return
    const observer = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin: '200px 0px' },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, enabled])
  return near
}

function CardImage({ imageURL, videoURL }) {
  const previewUrl = previewUrlFor(videoURL)
  const ref = useRef(null)
  const showPreview = useNearViewport(ref, Boolean(previewUrl))
  const [loaded, setLoaded] = useState(false)

  useEffect(() => { if (!showPreview) setLoaded(false) }, [showPreview])

  return (
    <div
      ref={ref}
      className={`card-image${previewUrl ? ' card-preview' : ''}`}
      style={{ backgroundImage: `url(${imageURL})` }}
    >
      {showPreview && (
        <iframe
          src={previewUrl}
          title='Project video preview'
          allow='autoplay; fullscreen; picture-in-picture'
          allowFullScreen
          className={loaded ? 'loaded' : undefined}
          onLoad={() => setLoaded(true)}
        />
      )}
    </div>
  )
}

export default function ProjectCard({ project }) {
  const { title, description, url, videoURL, imageURL, code, tech } = project
  return (
    <div className='project-card'>
      <div className='card-title'>{title}</div>
      <CardImage imageURL={imageURL} videoURL={videoURL} />
      <div className='card-description'>{description}</div>
      <div className='card-menu'>
        {url && (
          <a href={url} className='menu-link' aria-label={`Open ${title}`}>
            <img src='/images/open-demo.svg' className='icon' alt='' /> Live
          </a>
        )}
        {code && (
          <a href={code} className='menu-link' aria-label={`${title} source on GitHub`}>
            <img src='/images/github-mark-white.png' className='icon' alt='' /> Code
          </a>
        )}
      </div>
      <div className='built-with'>
        Built with: {tech.map((t) => <span key={t} className='tech-keyword'>{t}</span>)}
      </div>
    </div>
  )
}
