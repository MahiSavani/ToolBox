import { Link } from 'react-router-dom'
import InfoPageLayout from '../components/InfoPageLayout'
import { infoPageSeo } from '../data/seoMetadata'

export default function AboutPage({ theme, onToggleTheme }) {
  return (
    <InfoPageLayout seo={infoPageSeo['/about']} theme={theme} onToggleTheme={onToggleTheme}>
      <p className="info-page-kicker">About ToolBox</p>
      <h1>Free tools for everyday tasks</h1>
      <p className="info-page-lead">
        ToolBox is a collection of free online tools for common everyday tasks. Find a tool, open it in your browser, and get straight to what you need to do.
      </p>

      <section className="info-page-section">
        <h2>What you can do with ToolBox</h2>
        <p>Tools are organized into four categories so it is easy to find the right one:</p>
        <div className="info-category-grid">
          <article className="info-category-card">
            <h3>Time &amp; Productivity</h3>
            <p>Countdown Timer, Stopwatch, and Pomodoro Timer.</p>
          </article>
          <article className="info-category-card">
            <h3>Calculators</h3>
            <p>Age, percentage, discount, and date difference calculators.</p>
          </article>
          <article className="info-category-card">
            <h3>Text Tools</h3>
            <p>Word Counter, Case Converter, and Remove Extra Spaces.</p>
          </article>
          <article className="info-category-card">
            <h3>Random Tools</h3>
            <p>Random Number Generator and Random Name Picker.</p>
          </article>
        </div>
      </section>

      <section className="info-page-section">
        <h2>Designed to be simple</h2>
        <p>
          Each tool focuses on one task, with clear controls and results. The aim is to make useful online tools straightforward for beginners and convenient for everyday use.
        </p>
        <p className="info-page-cta"><Link to="/#tools">Browse the tools on the homepage</Link></p>
      </section>
    </InfoPageLayout>
  )
}
