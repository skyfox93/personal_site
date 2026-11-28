import { useEffect, useRef, useState } from 'react'
import { externalLinks } from '../data/links.js'

// Title banner with the mind-map nav. External links stay collapsed behind
// the Links toggle; Escape or a click outside closes them.
export default function Hero() {
  const [linksOpen, setLinksOpen] = useState(false)
  const branchRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    if (!linksOpen) return
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return
      setLinksOpen(false)
      toggleRef.current?.focus()
    }
    const onClick = (e) => {
      if (!branchRef.current?.contains(e.target)) setLinksOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('click', onClick)
    }
  }, [linksOpen])

  return (
    <div id='top' className='title-banner'>
      <div className='title-banner-main flex-centered'>
        <div>
          <div className='title'>
            <h2>Skylar Salerno</h2>
          </div>
          <nav className='mind-map' aria-label='Site'>
            <div className='mind-map-branch top'>
              <a href='#projects' className='mind-map-node'>Personal Projects</a>
            </div>
            <div ref={branchRef} className={`mind-map-branch left${linksOpen ? ' is-open' : ''}`}>
              <div className='mind-map-sub' id='external-links'>
                {externalLinks.map(({ label, href, pdf }) => (
                  <a key={label} href={href} className='mind-map-node' target='_blank' rel='noopener'>
                    {label}{' '}
                    <i className={`fa ${pdf ? 'fa-file-pdf-o' : 'fa-external-link'}`} aria-hidden='true'></i>
                    <span className='sr-only'>{pdf ? ' (PDF)' : ' (opens external site)'}</span>
                  </a>
                ))}
              </div>
              <button
                ref={toggleRef}
                type='button'
                className='mind-map-node mind-map-toggle'
                aria-expanded={linksOpen}
                aria-controls='external-links'
                onClick={() => setLinksOpen((open) => !open)}
              >
                Links <i className='fa fa-plus' aria-hidden='true'></i>
              </button>
            </div>
            <img src='/images/clipped-headshot.png' className='side-image mind-map-center' alt='Skylar Salerno' />
            <div className='mind-map-branch right'>
              <a href='#blog-section' className='mind-map-node'>Recent Posts</a>
            </div>
            <div className='mind-map-branch bottom'>
              <a href='#professional' className='mind-map-node'>Professional Work</a>
            </div>
          </nav>
          <div className='description flex-centered'>
            <h3>I develop software to make the world more connected</h3>
          </div>
        </div>
      </div>
    </div>
  )
}
