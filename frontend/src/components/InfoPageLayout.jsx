import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMetadata from './PageMetadata'
import { SiteFooter, SiteHeader } from './SiteChrome'
import './InfoPages.css'

export default function InfoPageLayout({ seo, theme, onToggleTheme, children }) {
  return (
    <div className="app-shell info-page-shell">
      <PageMetadata title={seo.title} description={seo.description} />
      <SiteHeader theme={theme} onToggleTheme={onToggleTheme} />
      <main className="info-page-main">
        <div className="info-page-container">
          {children}
          <Link className="button button-secondary info-page-back" to="/">
            <ArrowLeft size={16} aria-hidden="true" /> Back to Home
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
