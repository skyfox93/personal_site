import { useEffect, useRef } from 'react'

// Full-width player for a project's demo video; hidden while url is null
export default function VideoPlayer({ url, onClose }) {
  const frameRef = useRef(null)

  useEffect(() => {
    if (url) frameRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [url])

  if (!url) return null
  return (
    <div id='video-container' style={{ display: 'block' }}>
      <button type='button' className='video-close-button' onClick={onClose} aria-label='Close video'>
        <img id='video-close' src='/images/close.png' alt='' />
      </button>
      <iframe
        ref={frameRef}
        id='video'
        title='Project demo video'
        src={url}
        style={{ display: 'block', width: '100%', height: '100%', border: 0 }}
        allow='autoplay; fullscreen'
      />
    </div>
  )
}
