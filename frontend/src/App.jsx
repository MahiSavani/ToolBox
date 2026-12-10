import { useMemo, useRef, useState } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  AtSign,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Code2,
  FileImage,
  FileText,
  GraduationCap,
  Heart,
  Image,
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
import useThemePreference from './hooks/useThemePreference'
import AgeCalculator from './tools/AgeCalculator'
import CaseConverter from './tools/CaseConverter'
import CountdownTimer from './tools/CountdownTimer'
import DateDifferenceCalculator from './tools/DateDifferenceCalculator'
import DiscountCalculator from './tools/DiscountCalculator'
import PercentageCalculator from './tools/PercentageCalculator'
import PomodoroTimer from './tools/PomodoroTimer'
import RandomNamePicker from './tools/RandomNamePicker'
import RandomNumberGenerator from './tools/RandomNumberGenerator'
import RemoveExtraSpaces from './tools/RemoveExtraSpaces'
import Stopwatch from './tools/Stopwatch'
import WordCounter from './tools/WordCounter'
import './App.css'

const currentYear = new Date().getFullYear()

const iconMap = {
  Timer,
  Clock3,
  GraduationCap,
  Type,
  FileImage,
  FileText,
  CalendarDays,
  WandSparkles,
  Code2,
  BookOpen,
  Image,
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

function Header({ theme, onToggleTheme, searchRef }) {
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
          <a className="nav-link" href="#tools" onClick={closeMenu}>All tools</a>
          <a className="nav-link" href="#categories" onClick={closeMenu}>Categories</a>
          <a className="nav-link" href="#about" onClick={closeMenu}>About</a>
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
            <button className="button button-primary mobile-search" type="button" onClick={() => { closeMenu(); searchRef.current?.focus() }}>
              <Search size={16} /> Find a tool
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
          <button className="button button-primary header-cta" type="button" onClick={() => searchRef.current?.focus()}>
            Find a tool <ArrowRight size={16} />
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
  return route
    ? <Link className="tool-card-link" to={route} aria-label={`Open ${tool.name}`}>{content}</Link>
    : content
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
      <Header theme={theme} onToggleTheme={onToggleTheme} searchRef={searchRef} />
      <main>
        <section className="hero-section" id="home">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="hero-inner mx-auto w-full max-w-[1180px]">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> YOUR EVERYDAY TOOLS, ALL IN ONE PLACE</div>
              <h1>All your everyday<br /><span>tools, in one place.</span></h1>
              <p className="hero-description">
                Make everyday tasks feel effortless. Free, thoughtfully made tools for your work, study, and everything in between.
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
              <div className="hero-footnote"><ShieldCheck size={15} /> Free to use <span /> No sign-up needed <span /> Your files stay yours</div>
              <button className="text-link hero-explore" type="button" onClick={browseTools}>
                Explore all tools <ArrowDown size={16} />
              </button>
            </div>
            <div className="hero-visual" aria-label="Preview of the ToolBox dashboard">
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />
              <div className="dashboard-card">
                <div className="dashboard-top">
                  <div className="window-dots"><i /><i /><i /></div>
                  <span>YOUR TOOLKIT</span>
                  <span className="dashboard-menu">•••</span>
                </div>
                <div className="dashboard-welcome">
                  <div><small>YOUR DAY, MADE EASIER</small><h2>Make today count.</h2></div>
                  <div className="welcome-spark"><Sparkles size={18} /></div>
                </div>
                <div className="mini-timer">
                  <div className="timer-ring"><div><strong>25</strong><small>MIN</small></div></div>
                  <div className="timer-info"><small>FOCUS SESSION</small><strong>Pomodoro timer</strong><span>Stay in your flow</span></div>
                  <span className="preview-play" aria-hidden="true"><ArrowRight size={17} /></span>
                </div>
                <div className="dashboard-label">PICK UP WHERE YOU LEFT OFF</div>
                <div className="mini-tool-row">
                  <div className="mini-tool-icon violet"><Type size={16} /></div>
                  <div><strong>Word counter</strong><span>Text tools</span></div>
                  <span className="mini-tool-open"><ArrowUpRight size={15} /></span>
                </div>
                <div className="mini-tool-row">
                  <div className="mini-tool-icon blue"><CalendarDays size={16} /></div>
                  <div><strong>Age calculator</strong><span>Calculator tools</span></div>
                  <span className="mini-tool-open"><ArrowUpRight size={15} /></span>
                </div>
              </div>
              <div className="floating-bubble bubble-check"><Check size={16} /></div>
              <div className="floating-bubble bubble-zap"><Zap size={18} fill="currentColor" /></div>
              <div className="visual-caption">A little more done, every day.</div>
            </div>
          </div>
          <div className="hero-bottom-line" />
        </section>

        <section className="popular-section section-pad" id="tools">
          <div className="section-container mx-auto w-full max-w-[1180px]">
            <div className="section-heading">
              <div>
                <div className="section-kicker"><span /> THE TOOLBOX</div>
                <h2>{isBrowsing ? 'Find your next handy tool' : 'Popular tools, ready when you are'}</h2>
                <p>{isBrowsing ? 'Search or browse the collection to find exactly what you need.' : 'The little helpers people reach for again and again.'}</p>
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
              <button className="text-link section-action" type="button" onClick={browseTools}>See every tool <ArrowRight size={16} /></button>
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
              <h2>A few new things to make life easier.</h2>
              <p>We’re always adding thoughtful little helpers to your everyday toolkit.</p>
              <button className="text-link" type="button" onClick={browseTools}>Explore the collection <ArrowRight size={16} /></button>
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
                <h3>Ready in a click</h3>
                <p>No accounts, downloads, or setup. Open a tool and get straight to it.</p>
              </article>
              <article className="benefit-card">
                <span className="benefit-icon benefit-blue"><ShieldCheck size={21} /></span>
                <h3>Private by default</h3>
                <p>Tools are designed to work in your browser. Your files stay on your device.</p>
              </article>
              <article className="benefit-card">
                <span className="benefit-icon benefit-peach"><Heart size={21} /></span>
                <h3>Thoughtfully simple</h3>
                <p>Clear, focused experiences that do one useful thing without the clutter.</p>
              </article>
              <article className="benefit-card">
                <span className="benefit-icon benefit-green"><Users size={21} /></span>
                <h3>Made for everyone</h3>
                <p>Accessible and easy to use, wherever you are and whatever you’re working on.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="faq-section section-pad">
          <div className="section-container mx-auto w-full max-w-[1180px] faq-layout">
            <div className="faq-intro">
              <div className="section-kicker"><span /> GOOD TO KNOW</div>
              <h2>A few things you might be wondering.</h2>
              <p>Still have a question? <a href="mailto:hello@toolbox.tools">We’d love to hear from you.</a></p>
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
                <summary>Are my files uploaded anywhere?<ChevronDown size={18} /></summary>
                <p>File tools are designed to process files in your browser whenever possible. Your private files should not be uploaded without your consent.</p>
              </details>
              <details className="faq-item">
                <summary>Can I suggest a tool?<ChevronDown size={18} /></summary>
                <p>Absolutely. Send your idea to <a href="mailto:hello@toolbox.tools">hello@toolbox.tools</a> and tell us what would make it useful for you.</p>
              </details>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="cta-inner mx-auto w-full max-w-[1180px]">
            <div className="cta-decoration cta-decoration-one" />
            <div className="cta-decoration cta-decoration-two" />
            <div className="cta-copy">
              <span className="cta-eyebrow"><Sparkles size={14} /> YOUR NEXT FAVORITE TOOL IS HERE</span>
              <h2>Make room for what matters.</h2>
              <p>Leave the little tasks to us. Pick a tool and get back to your day.</p>
            </div>
            <button className="button cta-button" type="button" onClick={browseTools}>Explore the toolbox <ArrowRight size={17} /></button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main mx-auto w-full max-w-[1180px]">
        <div className="footer-brand">
          <a className="brand" href="#home" aria-label="ToolBox home">
            <span className="brand-mark"><WandSparkles size={19} strokeWidth={2.2} /></span>
            <span>toolbox<span className="brand-period">.</span></span>
          </a>
          <p>Your everyday tools, all in one place.<br />A little more ease in every day.</p>
        </div>
        <div className="footer-links">
          <div><strong>Explore</strong><a href="#tools">All tools</a><a href="#categories">Categories</a><a href="#tools">Popular tools</a></div>
          <div><strong>ToolBox</strong><a href="#about">About us</a><a href="#contact">Contact</a><a href="mailto:hello@toolbox.tools">Suggest a tool</a></div>
          <div><strong>Say hello</strong><a href="mailto:hello@toolbox.tools"><AtSign size={15} /> hello@toolbox.tools</a><span className="footer-note">Made for everyday life.</span></div>
        </div>
      </div>
      <div className="footer-bottom mx-auto w-full max-w-[1180px]">
        <span>© {currentYear} ToolBox. Made for your everyday.</span>
        <span className="footer-built"><span /> Free tools, no fuss.</span>
      </div>
    </footer>
  )
}

function NotFound() {
  return (
    <main className="not-found-page">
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
        <Route path="/tools/countdown-timer" element={<CountdownTimer theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/stopwatch" element={<Stopwatch theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/pomodoro" element={<PomodoroTimer theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/pomodoro-timer" element={<Navigate to="/tools/pomodoro" replace />} />
        <Route path="/tools/age-calculator" element={<AgeCalculator theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/percentage-calculator" element={<PercentageCalculator theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/word-counter" element={<WordCounter theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/date-difference" element={<DateDifferenceCalculator theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/discount-calculator" element={<DiscountCalculator theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/case-converter" element={<CaseConverter theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/remove-extra-spaces" element={<RemoveExtraSpaces theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/random-number-generator" element={<RandomNumberGenerator theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="/tools/random-name-picker" element={<RandomNamePicker theme={theme} onToggleTheme={toggleTheme} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
