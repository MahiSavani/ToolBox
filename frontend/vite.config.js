import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'
import { publicSeoRoutes } from './src/data/publicSeoRoutes.js'
import { DEFAULT_SITE_URL, normalizeSiteUrl } from './src/utils/siteUrl.js'

function seoFilesPlugin(siteUrl) {
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...publicSeoRoutes.map((route) => `  <url><loc>${siteUrl}${route === '/' ? '/' : route}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n')
  const robots = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /@vite/',
    'Disallow: /node_modules/',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n')
  const seoFiles = {
    '/robots.txt': { contentType: 'text/plain; charset=utf-8', content: robots },
    '/sitemap.xml': { contentType: 'application/xml; charset=utf-8', content: sitemap },
  }

  return {
    name: 'toolbox-seo-files',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const pathname = (request.url ?? '/').split('?')[0]
        const file = seoFiles[pathname]
        if (!file) {
          next()
          return
        }

        response.statusCode = 200
        response.setHeader('Content-Type', file.contentType)
        response.end(file.content)
      })
    },
    transformIndexHtml(html) {
      return html.replaceAll('__SITE_URL__', siteUrl)
    },
    generateBundle() {
      for (const [fileName, { content }] of Object.entries({
        'robots.txt': seoFiles['/robots.txt'],
        'sitemap.xml': seoFiles['/sitemap.xml'],
      })) {
        this.emitFile({ type: 'asset', fileName, source: content })
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const environment = loadEnv(mode, process.cwd(), '')
  const siteUrl = normalizeSiteUrl(environment.VITE_SITE_URL, DEFAULT_SITE_URL)

  return {
    plugins: [react(), tailwindcss(), seoFilesPlugin(siteUrl)],
  }
})
