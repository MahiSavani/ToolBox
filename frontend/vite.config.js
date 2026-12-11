import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'
import { publicSeoRoutes } from './src/data/publicSeoRoutes.js'
import { infoPageSeo, toolSeo } from './src/data/seoMetadata.js'
import { DEFAULT_SITE_URL, normalizeSiteUrl } from './src/utils/siteUrl.js'

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])
}

function replaceMetaContent(html, attribute, name, content) {
  const tagPattern = new RegExp(`(<meta ${attribute}="${name}" content=")[^"]*("\\s*/>)`)
  if (!tagPattern.test(html)) throw new Error(`Missing ${attribute}="${name}" metadata in index.html.`)
  return html.replace(tagPattern, (_, opening, closing) => `${opening}${escapeHtml(content)}${closing}`)
}

function createRouteHtml(template, route, metadata, siteUrl) {
  const canonicalUrl = `${siteUrl}${route}`
  const socialImageUrl = `${siteUrl}/og-image.svg`
  let html = template.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(metadata.title)}</title>`)
  html = html.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
  )

  const tags = [
    ['name', 'description', metadata.description],
    ['property', 'og:title', metadata.title],
    ['property', 'og:description', metadata.description],
    ['property', 'og:url', canonicalUrl],
    ['property', 'og:image', socialImageUrl],
    ['name', 'twitter:title', metadata.title],
    ['name', 'twitter:description', metadata.description],
    ['name', 'twitter:image', socialImageUrl],
  ]
  return tags.reduce((currentHtml, [attribute, name, content]) => (
    replaceMetaContent(currentHtml, attribute, name, content)
  ), html)
}

function seoFilesPlugin(siteUrl) {
  let outputDirectory
  let isBuild = false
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
    configResolved(config) {
      outputDirectory = resolve(config.root, config.build.outDir)
      isBuild = config.command === 'build'
    },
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

    closeBundle() {
      if (!isBuild) return
      const indexPath = resolve(outputDirectory, 'index.html')
      const indexHtml = readFileSync(indexPath, 'utf8')

      for (const route of publicSeoRoutes.filter((publicRoute) => publicRoute !== '/')) {
        const isToolRoute = route.startsWith('/tools/')
        const slug = isToolRoute ? route.slice('/tools/'.length) : route.slice(1)
        const metadata = isToolRoute ? toolSeo[slug] : infoPageSeo[route]
        if (!metadata) throw new Error(`Missing SEO metadata for ${route}.`)

        const outputPath = isToolRoute
          ? resolve(outputDirectory, 'tools', `${slug}.html`)
          : resolve(outputDirectory, `${slug}.html`)
        mkdirSync(dirname(outputPath), { recursive: true })
        writeFileSync(outputPath, createRouteHtml(indexHtml, route, metadata, siteUrl))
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
