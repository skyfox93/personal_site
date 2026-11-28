import { useEffect, useRef, useState } from 'react'

// Muted, looping, chrome-less version of the Vimeo embed for the card thumbnail
const previewUrlFor = (videoURL) => {
  if (!videoURL?.includes('player.vimeo.com')) return null
  const url = new URL(videoURL)
  for (const param of ['background', 'autoplay', 'muted', 'loop', 'dnt']) url.searchParams.set(param, '1')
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
          allow='autoplay; fullscreen'
          tabIndex={-1}
          aria-hidden='true'
          className={loaded ? 'loaded' : undefined}
          onLoad={() => setLoaded(true)}
        />
      )}
    </div>
  )
}

export default function ProjectCard({ project, onPlayVideo }) {
  const { title, description, url, videoURL, imageURL, code, tech } = project
  return (
    <div className='project-card'>
      <div className='card-title'>{title}</div>
      <CardImage imageURL={imageURL} videoURL={videoURL} />
      <div className='card-description'>{description}</div>
      <div className='card-menu'>
        {videoURL && (
          <button type='button' className='menu-link video' onClick={() => onPlayVideo(videoURL)} aria-label={`Watch ${title} demo video`}>
            <img src='/images/movie-icon2.svg' className='icon' alt='' /> Video
          </button>
        )}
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
