import { useState } from 'react'
import { CalendarDays, RotateCcw } from 'lucide-react'
import ToolPageLayout from '../components/ToolPageLayout'
import { toolSeo } from '../data/seoMetadata'
import { calculateAge, parseDateInput } from '../utils/ageCalculator'

function localDateString(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const faqs = [
  { question: 'How does the calculator handle leap-day birthdays?', answer: 'Calendar anniversaries are clamped to the last valid day of the month. That means February 29 is treated as February 28 in a non-leap year.' },
  { question: 'Are months calculated using a fixed number of days?', answer: 'No. The calculation uses real calendar month lengths, so February and 30- or 31-day months are handled individually.' },
  { question: 'Does the calculator send my birth date anywhere?', answer: 'No. The calculation runs locally in this browser; the date is not sent to a server.' },
  { question: 'What does total months lived include?', answer: 'It combines each completed calendar year with the completed months since your most recent birthday. The remaining days are shown separately.' },
]

export default function AgeCalculator({ theme, onToggleTheme }) {
  const [today] = useState(() => new Date())
  const [birthDate, setBirthDate] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const maxDate = localDateString(today)

  const calculate = (event) => {
    event.preventDefault()
    const parsedDate = parseDateInput(birthDate)
    if (!parsedDate) {
      setResult(null)
      setError('Choose a valid date of birth.')
      return
    }

    try {
      setResult(calculateAge(parsedDate, today))
      setError('')
    } catch (calculationError) {
      setResult(null)
      setError(calculationError.message)
    }
  }

  const reset = () => {
    setBirthDate('')
    setResult(null)
    setError('')
  }

  return (
    <ToolPageLayout
      title="Age Calculator"
      description="Enter a date of birth to see completed calendar years, months, and days up to today. The result also includes total months and days, so you can choose the level of detail that suits your calculation."
      seo={toolSeo['age-calculator']}
      category="Calculators"
      icon={CalendarDays}
      theme={theme}
      onToggleTheme={onToggleTheme}
      instructions={[
        'Select your date of birth using the date picker.',
        'Choose Calculate age to see your calendar age and total time lived.',
        'Use Reset to clear the date and result before another calculation.',
      ]}
      example="For a birth date of 15 May 2000, the result shows completed years, months, and days as of today."
      faqs={faqs}
      relatedTools={[
        { title: 'Stopwatch', description: 'Track elapsed time', path: '/tools/stopwatch', icon: CalendarDays },
        { title: 'Percentage Calculator', description: 'Work with percentages', path: '/tools/percentage-calculator', icon: CalendarDays },
        { title: 'Countdown Timer', description: 'Set a time limit', path: '/tools/countdown-timer', icon: CalendarDays },
      ]}
    >
      <form className="tool-form" onSubmit={calculate} noValidate>
        <div className="tool-field">
          <label htmlFor="birth-date">Date of birth</label>
          <input
            className="tool-input"
            id="birth-date"
            type="date"
            value={birthDate}
            max={maxDate}
            onChange={(event) => { setBirthDate(event.target.value); setError(''); setResult(null) }}
            required
          />
          <span className="tool-field-help">Future dates are not accepted.</span>
        </div>
        <div className="tool-button-row">
          <button className="tool-action-button" type="submit" disabled={!birthDate}><CalendarDays size={16} /> Calculate age</button>
          <button className="tool-secondary-button" type="button" onClick={reset}><RotateCcw size={16} /> Reset</button>
        </div>
        {error && <p className="tool-error" role="alert">{error}</p>}
        {result && (
          <section className="tool-result" aria-live="polite" aria-label="Age calculation result">
            <span className="tool-result-label">Your exact age</span>
            <div className="age-result-grid">
              <div className="age-result-cell"><strong>{result.years}</strong><span>{result.years === 1 ? 'year' : 'years'}</span></div>
              <div className="age-result-cell"><strong>{result.months}</strong><span>{result.months === 1 ? 'month' : 'months'}</span></div>
              <div className="age-result-cell"><strong>{result.days}</strong><span>{result.days === 1 ? 'day' : 'days'}</span></div>
            </div>
            <div className="age-totals">
              <span className="age-total-chip"><strong>{result.totalMonths.toLocaleString()}</strong> total months</span>
              <span className="age-total-chip"><strong>{result.totalDays.toLocaleString()}</strong> total days</span>
            </div>
          </section>
        )}
      </form>
    </ToolPageLayout>
  )
}