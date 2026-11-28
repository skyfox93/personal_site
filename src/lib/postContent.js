// Turns a Medium feed item's HTML into React elements we're happy to put on
// the page. DOMParser gives an inert document (nothing in the feed loads or
// runs), and the body is rebuilt from scratch keeping only an allowlist of
// formatting tags and a few vetted attributes. Anything else is unwrapped
// (its text kept) or, for active content, dropped entirely.
import { createElement } from 'react'

const ALLOWED_TAGS = new Set([
  'P', 'H3', 'H4', 'UL', 'OL', 'LI', 'PRE', 'CODE', 'BR', 'HR', 'BLOCKQUOTE',
  'STRONG', 'B', 'EM', 'I', 'A', 'FIGURE', 'FIGCAPTION', 'IMG',
])
const DROPPED_TAGS = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'FORM', 'SVG', 'MATH', 'TEMPLATE'])
const HEADING_DOWNGRADE = { H1: 'H3', H2: 'H3', H5: 'H4', H6: 'H4' }
const VOID_TAGS = new Set(['BR', 'HR', 'IMG'])

const isTrackingPixel = (src) => src.includes('/_/stat')
const isWebUrl = (url) => /^https?:\/\//i.test(url || '')
const sameText = (a, b) => a.replace(/\s+/g, ' ').trim().toLowerCase() === b.replace(/\s+/g, ' ').trim().toLowerCase()

// Returns an array of React nodes for the children of `from`
const toReact = (from, keyPrefix = '') => {
  const out = []
  from.childNodes.forEach((node, i) => {
    const key = `${keyPrefix}${i}`
    if (node.nodeType === Node.TEXT_NODE) {
      out.push(node.textContent)
      return
    }
    if (node.nodeType !== Node.ELEMENT_NODE || DROPPED_TAGS.has(node.tagName)) return

    const tag = HEADING_DOWNGRADE[node.tagName] || node.tagName
    if (!ALLOWED_TAGS.has(tag)) {
      out.push(...toReact(node, `${key}.`)) // unwrap: keep the text, lose the element
      return
    }

    const props = { key }
    if (tag === 'IMG') {
      const src = node.getAttribute('src')
      if (!isWebUrl(src) || isTrackingPixel(src)) return
      Object.assign(props, { src, alt: node.getAttribute('alt') || '', loading: 'lazy' })
    } else if (tag === 'A') {
      const href = node.getAttribute('href')
      if (isWebUrl(href)) Object.assign(props, { href, target: '_blank', rel: 'noopener' })
    }

    const name = tag.toLowerCase()
    out.push(VOID_TAGS.has(tag) ? createElement(name, props) : createElement(name, props, ...toReact(node, `${key}.`)))
  })
  return out
}

// { cover, readMinutes, body } for one feed item; body is renderable React nodes
export const parsePost = (html, title) => {
  const doc = new DOMParser().parseFromString(html, 'text/html')

  const cover = [...doc.querySelectorAll('img')]
    .map((img) => img.getAttribute('src'))
    .find((src) => isWebUrl(src) && !isTrackingPixel(src))
  const words = doc.body.textContent.trim().split(/\s+/).length

  // many posts open by repeating their title as a heading
  const first = doc.body.firstElementChild
  if (first && /^H[1-6]$/.test(first.tagName) && sameText(first.textContent, title)) first.remove()

  return { cover, readMinutes: Math.max(1, Math.round(words / 230)), body: toReact(doc.body) }
}

// rss2json gives "2023-04-28 21:04:47" (UTC)
export const toIsoDate = (pubDate) => pubDate.replace(' ', 'T') + 'Z'

export const formatDate = (pubDate) => {
  const date = new Date(toIsoDate(pubDate))
  return isNaN(date) ? '' : date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
}
