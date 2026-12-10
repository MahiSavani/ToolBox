export const DEFAULT_SITE_URL = 'https://tool-qvqjapaft-mahi-df39.vercel.app'

export function normalizeSiteUrl(value, fallback = DEFAULT_SITE_URL) {
  const parsedUrl = new URL(value?.trim() || fallback)
  if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
    throw new TypeError('VITE_SITE_URL must use HTTP or HTTPS.')
  }
  if (parsedUrl.pathname !== '/' || parsedUrl.search || parsedUrl.hash) {
    throw new TypeError('VITE_SITE_URL must be a site origin without a path, query, or fragment.')
  }
  return parsedUrl.origin
}
