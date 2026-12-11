import { useState } from 'react'
import { Calculator, RotateCcw } from 'lucide-react'
import ToolPageLayout from '../components/ToolPageLayout'
import { toolSeo } from '../data/seoMetadata'

function formatNumber(value) {
  return new Intl.NumberFormat(undefined, { maximumSignificantDigits: 8 }).format(value)
}

function PercentageCard({ title, fields, initialValues, calculate, example }) {
  const [values, setValues] = useState(initialValues)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const submit = (event) => {
    event.preventDefault()
    const numbers = {}
    for (const field of fields) {
      if (values[field.name].trim() === '') {
        setError(`Enter a value for ${field.label.toLowerCase()}.`)
        setResult(null)
        return
      }
      numbers[field.name] = Number(values[field.name])
      if (!Number.isFinite(numbers[field.name])) {
        setError(`${field.label} must be a finite number.`)
        setResult(null)
        return
      }
    }

    try {
      const calculation = calculate(numbers)
      if (!Number.isFinite(calculation.value)) throw new RangeError('The result is outside the supported numeric range.')
      setResult(calculation)
      setError('')
    } catch (calculationError) {
      setResult(null)
      setError(calculationError.message)
    }
  }

  const reset = () => {
    setValues(initialValues)
    setResult(null)
    setError('')
  }

  return (
    <form className="percentage-card" onSubmit={submit} noValidate>
      <h2>{title}</h2>
      <div className="percentage-fields">
        {fields.map((field) => (
          <div className="tool-field" key={field.name}>
            <label htmlFor={`${field.name}-${title.replaceAll(' ', '-')}`}>{field.label}</label>
            <input
              className="tool-input"
              id={`${field.name}-${title.replaceAll(' ', '-')}`}
              type="number"
              step="any"
              value={values[field.name]}
              placeholder="Enter a number"
              onChange={(event) => {
                setValues((current) => ({ ...current, [field.name]: event.target.value }))
                setResult(null)
                setError('')
              }}
            />
          </div>
        ))}
      </div>
      <p className="tool-field-help">{example}</p>
      <div className="tool-button-row">
        <button className="tool-action-button" type="submit"><Calculator size={15} /> Calculate</button>
        <button className="tool-secondary-button" type="button" onClick={reset}><RotateCcw size={15} /> Clear</button>
      </div>
      {error && <p className="tool-error" role="alert">{error}</p>}
      {result && (
        <div className="percentage-result" role="status">
          <strong>{result.label ?? formatNumber(result.value)}</strong>
          <small>{result.detail}</small>
        </div>
      )}
    </form>
  )
}

const faqs = [
  { question: 'Can I enter decimal or negative values?', answer: 'Yes, the first two calculators accept finite decimal and negative values. Percentage change requires a positive starting value so increase and decrease have an unambiguous meaning.' },
  { question: 'What happens if I divide by zero?', answer: 'The calculator shows a validation message instead of returning an infinite or undefined percentage.' },
  { question: 'Are values rounded?', answer: 'Results are displayed with up to eight significant digits to keep them readable while retaining useful precision.' },
  { question: 'Which percentage calculations are included?', answer: 'Use the three cards to find a percentage of a number, determine what percentage a part is of a whole, or calculate the percentage increase or decrease between two values.' },
]

export default function PercentageCalculator({ theme, onToggleTheme }) {
  return (
    <ToolPageLayout
      title="Percentage Calculator"
      description="Choose the calculation that matches your question: find a percentage of a value, express one value as a percentage of another, or measure percentage change between a starting and new value. Each calculation has its own inputs and result."
      seo={toolSeo['percentage-calculator']}
      category="Calculators"
      icon={Calculator}
      theme={theme}
      onToggleTheme={onToggleTheme}
      instructions={[
        'Choose the calculation you need and enter each value.',
        'Select Calculate to see the result. Each calculator validates its own inputs.',
        'Use Clear on a card to reset just that calculation.',
      ]}
      example="For 20% of 150, enter 20 and 150 to get 30. For change from 80 to 100, the increase is 25%."
      faqs={faqs}
      relatedTools={[
        { title: 'Age Calculator', description: 'Calculate your exact age', path: '/tools/age-calculator', icon: Calculator },
        { title: 'Word Counter', description: 'Count words and characters', path: '/tools/word-counter', icon: Calculator },
        { title: 'Countdown Timer', description: 'Set a time limit', path: '/tools/countdown-timer', icon: Calculator },
      ]}
    >
      <div className="percentage-grid">
        <PercentageCard
          title="What is X% of Y?"
          fields={[{ name: 'percent', label: 'Percentage (%)' }, { name: 'number', label: 'Number' }]}
          initialValues={{ percent: '', number: '' }}
          calculate={({ percent, number }) => ({
            value: percent / 100 * number,
            detail: `${formatNumber(percent)}% of ${formatNumber(number)}`,
          })}
          example="Example: 15% of 200"
        />
        <PercentageCard
          title="X is what percentage of Y?"
          fields={[{ name: 'part', label: 'Part (X)' }, { name: 'whole', label: 'Whole (Y)' }]}
          initialValues={{ part: '', whole: '' }}
          calculate={({ part, whole }) => {
            if (whole === 0) throw new RangeError('The whole must not be zero.')
            return {
              value: part / whole * 100,
              detail: `${formatNumber(part)} out of ${formatNumber(whole)}`,
              label: `${formatNumber(part / whole * 100)}%`,
            }
          }}
          example="Example: 30 is what percentage of 120?"
        />
        <PercentageCard
          title="Percentage increase or decrease"
          fields={[{ name: 'original', label: 'Starting value' }, { name: 'newValue', label: 'New value' }]}
          initialValues={{ original: '', newValue: '' }}
          calculate={({ original, newValue }) => {
            if (original <= 0) throw new RangeError('The starting value must be greater than zero.')
            const change = (newValue - original) / original * 100
            const direction = change > 0 ? 'Increase' : change < 0 ? 'Decrease' : 'No change'
            return {
              value: change,
              label: `${direction}${change === 0 ? '' : ` · ${formatNumber(Math.abs(change))}%`}`,
              detail: `${formatNumber(original)} changed to ${formatNumber(newValue)}`,
            }
          }}
          example="Example: compare a starting price of 80 with a new price of 100."
        />
      </div>
    </ToolPageLayout>
  )
}