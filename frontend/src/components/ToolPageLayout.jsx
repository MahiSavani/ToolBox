import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, ChevronDown, Home, Moon, ShieldCheck, Sun, WandSparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import './ToolPages.css'

const currentYear = new Date().getFullYear()

export default function ToolPageLayout({
  title,
  description,
  category,
  icon: Icon,
  theme,
  onToggleTheme,
  children,
  instructions,
  example,
  faqs,
  relatedTools,
}) {
  useEffect(() => {
    const descriptionMeta = document.querySelector('meta[name="description"]')
    const previousTitle = document.title
    const previousDescription = descriptionMeta?.content
    document.title = `${title} | ToolBox - Free Online Tools`
    if (descriptionMeta) descriptionMeta.content = description

    return () => {
      document.title = previousTitle
      if (descriptionMeta && previousDescription !== undefined) descriptionMeta.content = previousDescription
    }
  }, [description, title])

  return (
    <div className="tool-site">
      <header className="tool-header">
        <div className="tool-header-inner">
          <Link className="brand tool-brand" to="/" aria-label="ToolBox home">
            <span className="brand-mark"><WandSparkles size={19} strokeWidth={2.2} /></span>
            <span>toolbox<span className="brand-period">.</span></span>
          </Link>
          <nav className="tool-header-nav" aria-label="Tool navigation">
            <Link to="/"><Home size={16} /> Home</Link>
            <Link to="/#tools"><ArrowLeft size={15} /> All tools</Link>
            <button
              className="icon-button theme-toggle"
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </nav>
        </div>
      </header>

      <main className="tool-page-main">
        <div className="tool-page-container">
          <nav className="tool-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span>/</span><Link to="/#tools">All tools</Link><span>/</span><span aria-current="page">{title}</span>
          </nav>

          <section className="tool-page-heading">
            <div className="tool-heading-icon"><Icon size={25} strokeWidth={1.8} aria-hidden="true" /></div>
            <div>
              <span className="tool-category-label">{category}</span>
              <h1>{title}</h1>
              <p>{description}</p>
            </div>
          </section>

          <section className="tool-workspace" aria-label={`${title} interface`}>
            {children}
            <div className="tool-privacy-note"><ShieldCheck size={16} /> This tool runs in your browser. Your input stays on this device.</div>
          </section>

          <div className="tool-info-grid">
            <section className="tool-info-card">
              <h2>How to use this tool</h2>
              <ol className="tool-instructions">
                {instructions.map((instruction) => <li key={instruction}>{instruction}</li>)}
              </ol>
            </section>
            <section className="tool-info-card tool-example-card">
              <h2>Example</h2>
              <p>{example}</p>
            </section>
          </div>

          <section className="tool-faq-section">
            <div className="tool-section-heading">
              <span className="tool-section-kicker">GOOD TO KNOW</span>
              <h2>Frequently asked questions</h2>
            </div>
            <div className="tool-faq-list">
              {faqs.map(({ question, answer }) => (
                <details className="tool-faq-item" key={question}>
                  <summary>{question}<ChevronDown size={18} /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="related-tools-section">
            <div className="tool-section-heading">
              <span className="tool-section-kicker">KEEP YOUR FLOW</span>
              <h2>Related tools</h2>
            </div>
            <div className="related-tools-grid">
              {relatedTools.map(({ title: relatedTitle, description: relatedDescription, path, icon: RelatedIcon }) => (
                <Link className="related-tool-card" key={path} to={path}>
                  <span className="related-tool-icon"><RelatedIcon size={19} /></span>
                  <span><strong>{relatedTitle}</strong><small>{relatedDescription}</small></span>
                  <ArrowRight size={16} className="related-tool-arrow" />
                </Link>
              ))}
            </div>
          </section>

          <div className="tool-page-home-link">
            <Link to="/"><ArrowLeft size={16} /> Back to ToolBox home</Link>
          </div>
        </div>
      </main>

      <footer className="tool-page-footer">
        <span>© {currentYear} ToolBox</span>
        <span>Your everyday tools, all in one place.</span>
      </footer>
    </div>
  )
}