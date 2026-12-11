import { lazy, Suspense, useState } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import {
  ArrowDown,
  ArrowRight,
  ChevronDown,
  Search,
  WandSparkles,
  X,
} from 'lucide-react'
import { homepageSeo } from './data/seoMetadata'
import PageMetadata from './components/PageMetadata'
import { SiteFooter, SiteHeader } from './components/SiteChrome'
import ToolCard from './components/ToolCard'
import { categories, tools } from './data/tools'
import useThemePreference from './hooks/useThemePreference'
import './App.css'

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
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'))

const homepageKeywords = ['free online tools', 'online calculators', 'online timers', 'text tools', 'random generators']
const homepageSchema = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'ToolBox' }
const categoryFilters = [
  { label: 'All', category: null },
  { label: 'Time', category: 'Time & Productivity' },
  { label: 'Calculators', category: 'Calculators' },
  { label: 'Text', category: 'Text Tools' },
  { label: 'Random', category: 'Random Tools' },
]

function HomePage({ theme, onToggleTheme }) {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const normalizedQuery = query.trim().toLocaleLowerCase()
  const activeCategory = categoryFilters.find((filter) => filter.label === selectedCategory)?.category
  const filteredTools = tools.filter((tool) => {
    const matchesCategory = !activeCategory || tool.category === activeCategory
    const matchesQuery = !normalizedQuery
      || `${tool.name} ${tool.description}`.toLocaleLowerCase().includes(normalizedQuery)
    return matchesCategory && matchesQuery
  })
  const visibleGroups = categories
    .map((category) => ({
      ...category,
      tools: filteredTools.filter((tool) => tool.category === category.name),
    }))
    .filter((category) => category.tools.length > 0)

  const submitSearch = (event) => {
    event.preventDefault()
    document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' })
  }

  const clearFilters = () => {
    setQuery('')
    setSelectedCategory('All')
  }

  return (
    <div className="app-shell">
      <PageMetadata
        title={homepageSeo.title}
        description={homepageSeo.description}
        keywords={homepageKeywords}
        structuredData={homepageSchema}
      />
      <SiteHeader theme={theme} onToggleTheme={onToggleTheme} />
      <main>
        <section className="hero-section" id="home">
          <div className="hero-inner mx-auto w-full max-w-[1180px]">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> FREE ONLINE TOOLS</div>
              <h1>All your everyday <span>tools, in one place.</span></h1>
              <p className="hero-description">
                Find a calculator, timer, text helper, or random tool for the task at hand.
              </p>
              <form className="search-form" role="search" onSubmit={submitSearch}>
                <Search size={20} className="search-icon" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search tools by name..."
                  aria-label="Search tools by name"
                />
                {query && (
                  <button className="search-clear" type="button" onClick={() => setQuery('')} aria-label="Clear search">
                    <X size={17} />
                  </button>
                )}
                <button className="search-submit" type="submit">Search <ArrowRight size={16} aria-hidden="true" /></button>
              </form>
              <Link className="text-link hero-explore" to="#tools">
                Browse tools <ArrowDown size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="home-tools-section" id="tools">
          <div className="home-tools-container">
            <div className="home-tool-filters" role="group" aria-label="Filter tools by category">
              {categoryFilters.map((filter) => {
                const count = filter.category
                  ? tools.filter((tool) => tool.category === filter.category).length
                  : tools.length
                return (
                  <button
                    className={`filter-chip${selectedCategory === filter.label ? ' selected' : ''}`}
                    type="button"
                    key={filter.label}
                    aria-pressed={selectedCategory === filter.label}
                    onClick={() => setSelectedCategory(filter.label)}
                  >
                    {filter.label} <span>{count}</span>
                  </button>
                )
              })}
              <button
                className="filter-reset"
                type="button"
                onClick={clearFilters}
                disabled={!query && selectedCategory === 'All'}
              >
                Clear filters
              </button>
            </div>

            <p className="home-tools-result-count" role="status">
              {filteredTools.length === 1 ? '1 tool' : `${filteredTools.length} tools`}
              {normalizedQuery ? ` matching “${query.trim()}”` : ''}
            </p>

            {visibleGroups.length > 0 ? visibleGroups.map((group) => (
              <section className="home-tools-group" key={group.name}>
                <div className="section-heading">
                  <div>
                    <h2>{group.name}</h2>
                    <p>{group.description}</p>
                  </div>
                </div>
                <div className="tools-grid">
                  {group.tools.map((tool) => <ToolCard key={tool.slug} tool={tool} />)}
                </div>
              </section>
            )) : (
              <div className="empty-search">
                <Search size={24} aria-hidden="true" />
                <h2>No tools found</h2>
                <p>Try a different search, or clear the search and filters to browse all tools.</p>
                <button className="button button-secondary" type="button" onClick={clearFilters}>Clear search and filters</button>
              </div>
            )}
          </div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="section-container mx-auto w-full max-w-[1180px]">
            <div className="section-kicker"><span /> ABOUT TOOLBOX</div>
            <h2>Everyday tools, gathered in one place.</h2>
            <p>ToolBox brings together calculators, timers, text helpers, and random tools. Search by name or browse a category to find the tool for your task.</p>
          </div>
        </section>

        <section className="privacy-section section-pad" id="privacy">
          <div className="section-container mx-auto w-full max-w-[1180px]">
            <div className="section-kicker"><span /> PRIVACY</div>
            <h2>Privacy Policy</h2>
            <p>Tool inputs are processed in your browser and are not sent to a ToolBox server by these tools. ToolBox saves your theme preference and Pomodoro session settings in your browser’s local storage; you can remove them by clearing this site’s browser data.</p>
            <p>If you email ToolBox, your message is handled by your email provider.</p>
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
      <SiteFooter />
    </div>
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
        <Route path="/about" element={<ToolRoute page={AboutPage} theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/contact" element={<ToolRoute page={ContactPage} theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/privacy-policy" element={<ToolRoute page={PrivacyPolicyPage} theme={theme} onToggleTheme={toggleTheme} />} />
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
