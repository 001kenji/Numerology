import { useEffect } from 'react'
import { SITE_URL } from '../data/routes.js'

// Lightweight, dependency-free alternative to react-helmet. Updates the
// document <title>, the meta description, the canonical link, and the
// Open Graph / Twitter tags whenever the active route changes — this is
// what Google actually reads when deciding what to show in search results,
// and what gets shown when the page is shared on social media.
export function useSEO({ title, description, path = '' }) {
  useEffect(() => {
    if (!title) return

    document.title = title

    const canonicalUrl = `${SITE_URL}/${path}`.replace(/\/$/, '') || SITE_URL

    setMeta('description', description)
    setMeta('og:title', title, 'property')
    setMeta('og:description', description, 'property')
    setMeta('og:url', canonicalUrl, 'property')
    setMeta('twitter:title', title, 'name')
    setMeta('twitter:description', description, 'name')

    setCanonical(canonicalUrl)
  }, [title, description, path])
}

function setMeta(key, content, attr = 'name') {
  if (!content) return
  let tag = document.querySelector(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function setCanonical(url) {
  let link = document.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', url)
}
