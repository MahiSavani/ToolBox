import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { DEFAULT_SITE_URL, normalizeSiteUrl } from '../utils/siteUrl'

function setMeta(attribute, key, content) {
  const selector = `meta[${attribute}="${key}"]`
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.append(element)
  }
  element.setAttribute('content', content)
}

function updateCanonical(url) {
  let element = document.head.querySelector('link[rel="canonical"]')
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', 'canonical')
    document.head.append(element)
  }
  element.setAttribute('href', url)
}

export default function PageMetadata({
  title,
  description,
  keywords = [],
  robots = 'index,follow',
  structuredData,
}) {
  const { pathname } = useLocation()
  const keywordContent = keywords.join(', ')

  useEffect(() => {
    const fallbackUrl = import.meta.env.DEV ? window.location.origin : DEFAULT_SITE_URL
    const siteUrl = normalizeSiteUrl(import.meta.env.VITE_SITE_URL, fallbackUrl)
    const canonicalUrl = new URL(pathname, `${siteUrl}/`).href
    const socialImageUrl = new URL('/og-image.svg', `${siteUrl}/`).href
    const socialImageAlt = 'ToolBox: free online tools for everyday tasks.'

    document.title = title
    setMeta('name', 'description', description)
    setMeta('name', 'robots', robots)
    if (keywordContent) setMeta('name', 'keywords', keywordContent)
    else document.head.querySelector('meta[name="keywords"]')?.remove()

    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', 'ToolBox')
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', canonicalUrl)
    setMeta('property', 'og:image', socialImageUrl)
    setMeta('property', 'og:image:alt', socialImageAlt)
    setMeta('property', 'og:locale', 'en_US')
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', socialImageUrl)
    setMeta('name', 'twitter:image:alt', socialImageAlt)
    updateCanonical(canonicalUrl)

    const existingSchema = document.head.querySelector('script[data-toolbox-schema]')
    if (structuredData) {
      const schemaScript = existingSchema ?? document.createElement('script')
      schemaScript.type = 'application/ld+json'
      schemaScript.dataset.toolboxSchema = 'true'
      schemaScript.textContent = JSON.stringify({
        ...structuredData,
        url: canonicalUrl,
        description,
      })
      if (!existingSchema) document.head.append(schemaScript)
    } else {
      existingSchema?.remove()
    }
  }, [description, keywordContent, pathname, robots, structuredData, title])

  return null
}
