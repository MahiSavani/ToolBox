import { useState } from 'react'
import { CalendarDays, RotateCcw } from 'lucide-react'
import ToolPageLayout from '../components/ToolPageLayout'
import { toolSeo } from '../data/seoMetadata'
import { calculateDateDifference } from '../utils/ageCalculator'

const faqs = [
  { question: 'Does the result include the end date?', answer: 'The result measures elapsed time from the start date up to, but not including, the end date. Total days is the standard difference between the two calendar dates.' },
  { question: 'What if I enter the dates in reverse order?', answer: 'The calculator compares the two dates chronologically and returns the same non-negative duration either way.' },
  { question: 'Are months treated as a fixed number of days?', answer: 'No. Years and months use real calendar boundaries, including leap years and different month lengths. Weeks and days show the remaining portion after full years and months.' },
  { question: 'What is the difference between the calendar breakdown and total days?', answer: 'The breakdown groups elapsed time into full calendar years and months, then remaining weeks and days. Total days is the complete elapsed-day count between the selected dates.' },
]

export default function DateDifferenceCalculator({ theme, onToggleTheme }) {
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const calculate = (event) => {
    event.preventDefault()
    if (!startDate || !endDate) {
      setResult(null)
      setError('Choose both a start date and an end date.')
      return
    }

    try {
      setResult(calculateDateDifference(startDate, endDate))
      setError('')
    } catch (calculationError) {
      setResult(null)
      setError(calculationError.message)
    }
  }

  const reset = () => {
    setStartDate('')
    setEndDate('')
    setResult(null)
    setError('')
  }

  return (
    <ToolPageLayout
      title="Date Difference Calculator"
      description="Choose any two dates to compare their elapsed time. This calculator breaks the interval into completed calendar years and months, then remaining weeks and days, while also showing the total number of days."
      seo={toolSeo['date-difference']}
      category="Calculators"
      icon={CalendarDays}
      theme={theme}
      onToggleTheme={onToggleTheme}
      instructions={[
        'Select a start date and an end date using the date pickers.',
        'Choose Calculate difference to see the calendar breakdown and total days.',
        'Dates can be entered in either order; the result shows their absolute difference.',
      ]}
      example="From 1 January to 15 January, the difference is 14 total days, or 2 weeks."
      faqs={faqs}
      relatedTools={[
        { title: 'Age Calculator', description: 'Calculate age in calendar units', path: '/tools/age-calculator', icon: CalendarDays },
        { title: 'Countdown Timer', description: 'Count down to a moment', path: '/tools/countdown-timer', icon: CalendarDays },
        { title: 'Percentage Calculator', description: 'Work with percentages', path: '/tools/percentage-calculator', icon: CalendarDays },
      ]}
    >
      <form className="tool-form" onSubmit={calculate} noValidate>
        <div className="tool-field-grid date-difference-fields">
          <div className="tool-field">
            <label htmlFor="difference-start">Start date</label>
            <input
              className="tool-input"
              id="difference-start"
              type="date"
              value={startDate}
              onChange={(event) => { setStartDate(event.target.value); setResult(null); setError('') }}
            />
          </div>
          <div className="tool-field">
            <label htmlFor="difference-end">End date</label>
            <input
              className="tool-input"
              id="difference-end"
              type="date"
              value={endDate}
              onChange={(event) => { setEndDate(event.target.value); setResult(null); setError('') }}
            />
          </div>
        </div>
        <div className="tool-button-row">
          <button className="tool-action-button" type="submit"><CalendarDays size={16} /> Calculate difference</button>
          <button className="tool-secondary-button" type="button" onClick={reset}><RotateCcw size={16} /> Reset</button>
        </div>
        {error && <p className="tool-error" role="alert">{error}</p>}
        {result && (
          <section className="tool-result" aria-live="polite" aria-label="Date difference result">
            <span className="tool-result-label">Elapsed time</span>
            <div className="date-difference-result-grid">
              <div className="age-result-cell"><strong>{result.years}</strong><span>{result.years === 1 ? 'year' : 'years'}</span></div>
              <div className="age-result-cell"><strong>{result.months}</strong><span>{result.months === 1 ? 'month' : 'months'}</span></div>
              <div className="age-result-cell"><strong>{result.weeks}</strong><span>{result.weeks === 1 ? 'week' : 'weeks'}</span></div>
              <div className="age-result-cell"><strong>{result.days}</strong><span>{result.days === 1 ? 'day' : 'days'}</span></div>
            </div>
            <p className="date-difference-total"><strong>{result.totalDays.toLocaleString()}</strong> total days</p>
          </section>
        )}
      </form>
    </ToolPageLayout>
  )
}
