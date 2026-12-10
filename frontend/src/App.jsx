import { lazy, Suspense, useMemo, useRef, useState } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  AtSign,
  CalendarDays,
  ChevronDown,
  Clock3,
  Heart,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Timer,
  Type,
  Users,
  WandSparkles,
  X,
  Zap,
} from 'lucide-react'
import { categories, tools } from './data/tools'
import PageMetadata from './components/PageMetadata'
import useThemePreference from './hooks/useThemePreference'
import './App.css'

const currentYear = new Date().getFullYear()
const AgeCalculator = lazy(() => import('./tools/AgeCalculator'))
const CaseConverter = lazy(() => import('./tools/CaseConverter'))
const CountdownTimer = lazy(() => import('./tools/CountdownTimer'))
const DateDifferenceCalculator = lazy(() => import('./tools/DateDifferenceCalculator'))
const DiscountCalculator = lazy(() => import('./tools/DiscountCalculator'))
const PercentageCalculator = lazy(() => import('./tools/PercentageCalculator'))
const PomodoroTimer = lazy(() => import('./tools/PomodoroTimer'))
const RandomNamePicker = lazy(() => import('./tools/RandomNamePicker'))
const RandomNumberGenerator = lazy(() => import('./tools/RandomNumberGenerator'))
const RemoveExtraSpaces = lazy(() => import('./tools/RemoveExtraSpaces'))
const Stopwatch = lazy(() => import('./tools/Stopwatch'))
const WordCounter = lazy(() => import('./tools/WordCounter'))

const homepageDescription = 'Use free online calculators, timers, text tools, and random generators for everyday tasks. No account needed; your data stays in your browser.'
const homepageKeywords = ['free online tools', 'online calculators', 'online timers', 'text tools', 'random generators']
const homepageSchema = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'ToolBox' }

const iconMap = {
  Timer,
  Clock3,
  Type,
  CalendarDays,
  WandSparkles,
  Users,
}

const availableToolRoutes = {
  'countdown-timer': '/tools/countdown-timer',
  'stopwatch': '/tools/stopwatch',
  'pomodoro-timer': '/tools/pomodoro',
  'age-calculator': '/tools/age-calculator',
  'percentage-calculator': '/tools/percentage-calculator',
  'word-counter': '/tools/word-counter',
  'date-difference': '/tools/date-difference',
  'discount-calculator': '/tools/discount-calculator',
  'case-converter': '/tools/case-converter',
  'remove-extra-spaces': '/tools/remove-extra-spaces',
  'random-number-generator': '/tools/random-number-generator',
  'random-name-picker': '/tools/random-name-picker',
}

function ToolIcon({ name, size = 21 }) {
  const Icon = iconMap[name] ?? Sparkles
  return <Icon size={size} strokeWidth={1.8} aria-hidden="true" />
}

function Header({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="header-inner mx-auto w-full max-w-[1180px]">
        <a className="brand" href="#home" aria-label="ToolBox home" onClick={closeMenu}>
          <span className="brand-mark"><WandSparkles size={19} strokeWidth={2.2} /></span>
          <span>toolbox<span className="brand-period">.</span></span>
        </a>

        <button
          className="mobile-menu-toggle icon-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a className="nav-link active" href="#home" onClick={closeMenu}>Home</a>
          <a className="nav-link" href="#tools" onClick={closeMenu}>Tools</a>
          <a className="nav-link" href="#contact" onClick={closeMenu}>Contact</a>
          <div className="mobile-nav-actions">
            <button
              className="icon-button theme-toggle"
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </div>
        </nav>

        <div className="header-actions">
          <button
            className="icon-button theme-toggle desktop-theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </div>
    </header>
  )
}

function ToolCard({ tool }) {
  const content = (
    <article className="tool-card">
      <div className={`tool-icon ${tool.color}`}><ToolIcon name={tool.icon} /></div>
      <div className="tool-card-copy">
        <div className="tool-title-row">
          <h3>{tool.name}</h3>
          {tool.isNew && <span className="new-badge">New</span>}
        </div>
        <p>{tool.description}</p>
        <span className="tool-category">{tool.category}</span>
      </div>
      <span className="tool-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
    </article>
  )

  const route = availableToolRoutes[tool.slug]
  if (!route) return null
  return <Link className="tool-card-link" to={route} aria-label={`Open ${tool.name}`}>{content}</Link>
}

function HomePage({ theme, onToggleTheme }) {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All tools')
  const [showAllTools, setShowAllTools] = useState(false)
  const searchRef = useRef(null)

  const filteredTools = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return tools.filter((tool) => {
      const matchesQuery = !normalizedQuery
        || `${tool.name} ${tool.description} ${tool.category}`.toLowerCase().includes(normalizedQuery)
      const matchesCategory = selectedCategory === 'All tools' || tool.category === selectedCategory
      return matchesQuery && matchesCategory
    })
  }, [query, selectedCategory])

  const isBrowsing = query.trim().length > 0 || selectedCategory !== 'All tools' || showAllTools
  const visibleTools = isBrowsing
    ? filteredTools
    : tools.filter((tool) => tool.isPopular)

  const browseTools = () => {
    setShowAllTools(true)
    setSelectedCategory('All tools')
    setQuery('')
    document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' })
  }
  const chooseCategory = (category) => {
    setSelectedCategory(category)
    setShowAllTools(true)
    document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="app-shell">
      <PageMetadata
        title="Free Online Tools for Everyday Tasks | ToolBox"
        description={homepageDescription}
        keywords={homepageKeywords}
        structuredData={homepageSchema}
      />
      <Header theme={theme} onToggleTheme={onToggleTheme} />
      <main>
        <section className="hero-section" id="home">
          <div className="hero-inner mx-auto w-full max-w-[1180px]">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> FREE ONLINE TOOLS</div>
              <h1>All your everyday <span>tools, in one place.</span></h1>
              <p className="hero-description">
                Free online calculators, timers, text tools, and random generators for everyday tasks. No account required.
              </p>
              <form className="search-form" role="search" onSubmit={(event) => {
                event.preventDefault()
                setShowAllTools(true)
                setSelectedCategory('All tools')
                document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' })
              }}>
                <Search size={20} className="search-icon" aria-hidden="true" />
                <input
                  ref={searchRef}
                  type="search"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value)
                    setShowAllTools(true)
                  }}
                  placeholder="What would you like to do?"
                  aria-label="Search all tools"
                />
                <button className="search-submit" type="submit">Search <ArrowRight size={16} /></button>
              </form>
              <button className="text-link hero-explore" type="button" onClick={browseTools}>
                Explore all tools <ArrowDown size={16} />
              </button>
            </div>
          </div>
        </section>

        <section className="popular-section section-pad" id="tools">
          <div className="section-container mx-auto w-full max-w-[1180px]">
            <div className="section-heading">
              <div>
                <div className="section-kicker"><span /> THE TOOLBOX</div>
                <h2>{isBrowsing ? 'Find your next handy tool' : 'Popular tools, ready when you are'}</h2>
                <p>{isBrowsing ? 'Search or browse the collection to find what you need.' : 'Straightforward tools for common everyday tasks.'}</p>
              </div>
              {!isBrowsing && <button className="text-link section-action" type="button" onClick={browseTools}>Browse all tools <ArrowRight size={16} /></button>}
            </div>

            <div className="filter-bar" aria-label="Filter tools by category">
              <button
                className={`filter-chip${selectedCategory === 'All tools' ? ' selected' : ''}`}
                type="button"
                onClick={() => { setSelectedCategory('All tools'); setShowAllTools(true) }}
              >All tools <span>{tools.length}</span></button>
              {categories.map((category) => (
                <button
                  key={category.name}
                  className={`filter-chip${selectedCategory === category.name ? ' selected' : ''}`}
                  type="button"
                  onClick={() => { setSelectedCategory(category.name); setShowAllTools(true) }}
                >{category.name}</button>
              ))}
            </div>

            {visibleTools.length > 0 ? (
              <div className="tools-grid">
                {visibleTools.map((tool) => <ToolCard key={tool.slug} tool={tool} />)}
              </div>
            ) : (
              <div className="empty-search">
                <Search size={24} />
                <h3>No tools found just yet</h3>
                <p>Try a different search or choose another category.</p>
                <button className="button button-secondary" type="button" onClick={() => { setQuery(''); setSelectedCategory('All tools') }}>Clear filters</button>
              </div>
            )}
          </div>
        </section>

        <section className="category-section section-pad" id="categories">
          <div className="section-container mx-auto w-full max-w-[1180px]">
            <div className="section-heading">
              <div>
                <div className="section-kicker"><span /> A PLACE FOR EVERYTHING</div>
                <h2>Browse by category</h2>
                <p>Start with what you need. We’ll take it from there.</p>
              </div>
            </div>
            <div className="categories-grid">
              {categories.map((category) => (
                <button className="category-card" key={category.name} type="button" onClick={() => chooseCategory(category.name)}>
                  <span className={`category-icon ${category.color}`}><ToolIcon name={category.icon} size={22} /></span>
                  <span className="category-copy"><strong>{category.name}</strong><small>{category.description}</small></span>
                  <span className="category-arrow"><ArrowUpRight size={17} /></span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="recent-section section-pad">
          <div className="section-container mx-auto w-full max-w-[1180px] recent-layout">
            <div className="recent-intro">
              <div className="section-kicker"><span /> FRESH FROM THE TOOLBOX</div>
              <h2>Recently added tools</h2>
              <p>A quick look at the latest additions.</p>
            </div>
            <div className="recent-list">
              {tools.filter((tool) => tool.isNew).map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </div>
        </section>

        <section className="why-section section-pad" id="about">
          <div className="section-container mx-auto w-full max-w-[1180px]">
            <div className="why-heading">
              <div className="section-kicker"><span /> LESS FUSS, MORE FLOW</div>
              <h2>Useful by design. <span>Free by nature.</span></h2>
              <p>Good tools should make your day easier, not add another thing to figure out.</p>
            </div>
            <div className="benefits-grid">
              <article className="benefit-card">
                <span className="benefit-icon benefit-violet"><Zap size={21} /></span>
                <h3>No account needed</h3>
                <p>Open a tool and use it right away. There is nothing to install.</p>
              </article>
              <article className="benefit-card">
                <span className="benefit-icon benefit-blue"><ShieldCheck size={21} /></span>
                <h3>Browser-based</h3>
                <p>Calculations and text processing happen on your device.</p>
              </article>
              <article className="benefit-card">
                <span className="benefit-icon benefit-peach"><Heart size={21} /></span>
                <h3>Simple to use</h3>
                <p>Each page focuses on one task, with clear inputs and results.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="faq-section section-pad">
          <div className="section-container mx-auto w-full max-w-[1180px] faq-layout">
            <div className="faq-intro">
              <div className="section-kicker"><span /> GOOD TO KNOW</div>
              <h2>Frequently asked questions</h2>
              <p>Still have a question? <a href="#contact">Get in touch.</a></p>
            </div>
            <div className="faq-list">
              <details className="faq-item">
                <summary>Is ToolBox really free to use?<ChevronDown size={18} /></summary>
                <p>Yes. ToolBox is being built as a collection of free, useful everyday tools. You can use them without creating an account.</p>
              </details>
              <details className="faq-item">
                <summary>Do I need to make an account?<ChevronDown size={18} /></summary>
                <p>No account is needed to use the tools. Just open the tool you need and get started.</p>
              </details>
              <details className="faq-item">
                <summary>What happens to the information I enter?<ChevronDown size={18} /></summary>
                <p>The available tools run in your browser. Your input is not uploaded to a ToolBox server.</p>
              </details>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="section-container mx-auto w-full max-w-[1180px]">
            <div className="contact-inner">
              <div className="contact-copy">
                <div className="section-kicker"><span /> CONTACT</div>
                <h2>Have a question or suggestion?</h2>
                <p>Send a note and tell us how ToolBox can be more useful.</p>
              </div>
              <a className="button button-primary" href="mailto:mahisavani29@gmail.com">
                Email ToolBox <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main mx-auto w-full max-w-[1180px]">
        <div className="footer-brand">
          <a className="brand" href="#home" aria-label="ToolBox home">
            <span className="brand-mark"><WandSparkles size={19} strokeWidth={2.2} /></span>
            <span>toolbox<span className="brand-period">.</span></span>
          </a>
          <p>Free browser-based tools for everyday tasks.</p>
        </div>
        <div className="footer-links">
          <div><strong>Explore</strong><a href="#tools">All tools</a><a href="#categories">Categories</a><a href="#about">Why ToolBox</a></div>
          <div><strong>Contact</strong><a href="#contact">Contact us</a><a href="mailto:mahisavani29@gmail.com"><AtSign size={15} /> mahisavani29@gmail.com</a></div>
        </div>
      </div>
      <div className="footer-bottom mx-auto w-full max-w-[1180px]">
        <span>© {currentYear} ToolBox</span>
      </div>
    </footer>
  )
}

function ToolRoute({ page: Page, theme, onToggleTheme }) {
  return (
    <Suspense fallback={<main className="route-loading" role="status">Loading tool...</main>}>
      <Page theme={theme} onToggleTheme={onToggleTheme} />
    </Suspense>
  )
}

function NotFound() {
  return (
    <main className="not-found-page">
      <PageMetadata
        title="Page Not Found | ToolBox"
        description="This ToolBox page could not be found. Return to the homepage to browse available online tools."
        robots="noindex,follow"
      />
      <span className="not-found-mark"><WandSparkles size={24} /></span>
      <p className="section-kicker"><span /> LOST IN THE TOOLBOX?</p>
      <h1>This page is taking a little break.</h1>
      <p>The page you’re looking for doesn’t exist. Let’s get you back to something useful.</p>
      <Link to="/" className="button button-primary">Back to home <ArrowRight size={16} /></Link>
    </main>
  )
}

function App() {
  const { theme, toggleTheme } = useThemePreference()

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/countdown-timer" element={<ToolRoute page={CountdownTimer} theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/stopwatch" element={<ToolRoute page={Stopwatch} theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/pomodoro" element={<ToolRoute page={PomodoroTimer} theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/pomodoro-timer" element={<Navigate to="/tools/pomodoro" replace />} />
        <Route path="/tools/age-calculator" element={<ToolRoute page={AgeCalculator} theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/percentage-calculator" element={<ToolRoute page={PercentageCalculator} theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/word-counter" element={<ToolRoute page={WordCounter} theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/date-difference" element={<ToolRoute page={DateDifferenceCalculator} theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/discount-calculator" element={<ToolRoute page={DiscountCalculator} theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/case-converter" element={<ToolRoute page={CaseConverter} theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/remove-extra-spaces" element={<ToolRoute page={RemoveExtraSpaces} theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/random-number-generator" element={<ToolRoute page={RandomNumberGenerator} theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/random-name-picker" element={<ToolRoute page={RandomNamePicker} theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
