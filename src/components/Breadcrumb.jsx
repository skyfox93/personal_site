import { useEffect, useState } from 'react'

// Sticky breadcrumb showing the section currently crossing the middle of the
// viewport. Sections opt in with a data-crumb attribute.
export default function Breadcrumb() {
  const [current, setCurrent] = useState(null)

  useEffect(() => {
    const sections = [...document.querySelectorAll('[data-crumb]')]
    const visible = new Set()
    let pinned = false // true while smooth-scrolling to a clicked anchor
    let unpinTimer

    const fromScroll = () => {
      if (pinned) return
      setCurrent(sections.find((el) => visible.has(el))?.dataset.crumb ?? null)
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        isIntersecting ? visible.add(target) : visible.delete(target)
      })
      fromScroll()
    }, { rootMargin: '-50% 0px -50% 0px' })
    sections.forEach((el) => observer.observe(el))

    // Clicking an in-page link shows its destination straight away, rather
    // than flicking through every section the smooth scroll passes. Scroll
    // tracking takes over again once the scroll settles.
    const unpin = () => {
      clearTimeout(unpinTimer)
      pinned = false
      fromScroll()
    }
    const onClick = (e) => {
      const link = e.target.closest('a[href^="#"]')
      if (!link) return
      const target = document.getElementById(link.hash.slice(1))
      if (!target) return
      setCurrent(target.dataset.crumb ?? null)
      pinned = true
      clearTimeout(unpinTimer)
      unpinTimer = setTimeout(unpin, 1500) // fallback where scrollend is unsupported
    }
    const onScrollEnd = () => { if (pinned) unpin() }

    document.addEventListener('click', onClick)
    window.addEventListener('scrollend', onScrollEnd)
    return () => {
      observer.disconnect()
      clearTimeout(unpinTimer)
      document.removeEventListener('click', onClick)
      window.removeEventListener('scrollend', onScrollEnd)
    }
  }, [])

  return (
    <nav className='breadcrumb' aria-label='Breadcrumb'>
      <ol>
        <li><a href='#top'>Skylar Salerno</a></li>
        <li aria-current='location' hidden={!current}>{current}</li>
      </ol>
    </nav>
  )
}
