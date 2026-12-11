import { useState } from 'react'
import { Copy, RotateCcw, WandSparkles } from 'lucide-react'
import ToolPageLayout from '../components/ToolPageLayout'
import { toolSeo } from '../data/seoMetadata'

const MAX_RESULTS = 1000

function parseInteger(value, label) {
  if (!/^-?\d+$/.test(value.trim())) throw new RangeError(`${label} must be a whole number.`)
  const number = Number(value)
  if (!Number.isSafeInteger(number)) throw new RangeError(`${label} must be a safe integer.`)
  return number
}

function randomBelow(limit) {
  return Math.min(Math.floor(Math.random() * limit), limit - 1)
}

function sampleUniqueNumbers(minimum, rangeSize, count) {
  const swaps = new Map()
  const numbers = []
  for (let index = 0; index < count; index += 1) {
    const selectedIndex = index + randomBelow(rangeSize - index)
    const selectedValue = swaps.has(selectedIndex) ? swaps.get(selectedIndex) : selectedIndex
    const currentValue = swaps.has(index) ? swaps.get(index) : index
    swaps.set(selectedIndex, currentValue)
    numbers.push(minimum + selectedValue)
  }
  return numbers
}

const faqs = [
  { question: 'Are the minimum and maximum included?', answer: 'Yes. Both endpoints are included in the range from which numbers are selected.' },
  { question: 'What happens if I request more unique numbers than the range contains?', answer: 'The generator shows an error and asks you to increase the range or reduce the number of results.' },
  { question: 'How many results can I generate at once?', answer: `You can generate between 1 and ${MAX_RESULTS} whole numbers in one batch.` },
  { question: 'Can the generated numbers repeat?', answer: 'Yes, repeats are allowed by default. Select Avoid duplicate numbers to draw without repeats; the requested amount must then fit within the chosen range.' },
]

export default function RandomNumberGenerator({ theme, onToggleTheme }) {
  const [minimum, setMinimum] = useState('1')
  const [maximum, setMaximum] = useState('100')
  const [count, setCount] = useState('5')
  const [avoidDuplicates, setAvoidDuplicates] = useState(false)
  const [numbers, setNumbers] = useState([])
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')

  const generate = (event) => {
    event.preventDefault()
    setNumbers([])
    setStatus('')
    try {
      const min = parseInteger(minimum, 'Minimum')
      const max = parseInteger(maximum, 'Maximum')
      const amount = parseInteger(count, 'Number of results')
      if (min > max) throw new RangeError('Minimum must not be greater than maximum.')
      if (amount < 1 || amount > MAX_RESULTS) throw new RangeError(`Choose between 1 and ${MAX_RESULTS} results.`)

      const rangeSize = max - min + 1
      if (!Number.isSafeInteger(rangeSize)) throw new RangeError('The selected range is too large. Choose a smaller range.')
      if (avoidDuplicates && amount > rangeSize) {
        throw new RangeError('There are not enough unique numbers in this range. Increase the range or lower the result count.')
      }

      const generated = avoidDuplicates
        ? sampleUniqueNumbers(min, rangeSize, amount)
        : Array.from({ length: amount }, () => min + randomBelow(rangeSize))
      setNumbers(generated)
      setError('')
      setStatus(`Generated ${generated.length} ${generated.length === 1 ? 'number' : 'numbers'}.`)
    } catch (generationError) {
      setError(generationError.message)
    }
  }

  const copyResults = async () => {
    try {
      await navigator.clipboard.writeText(numbers.join(', '))
      setStatus('Generated numbers copied to clipboard.')
    } catch (error) {
      setStatus(`Could not copy results: ${error.message}`)
    }
  }

  const reset = () => {
    setMinimum('1')
    setMaximum('100')
    setCount('5')
    setAvoidDuplicates(false)
    setNumbers([])
    setError('')
    setStatus('')
  }

  return (
    <ToolPageLayout
      title="Random Number Generator"
      description="Choose an inclusive minimum and maximum, then generate a batch of whole numbers from that range. Repeats are allowed by default; turn on duplicate prevention when each result should be unique."
      seo={toolSeo['random-number-generator']}
      category="Random Tools"
      icon={WandSparkles}
      theme={theme}
      onToggleTheme={onToggleTheme}
      instructions={[
        'Enter the inclusive minimum and maximum values.',
        'Choose how many numbers to generate and optionally avoid duplicates.',
        'Select Generate numbers. Copy the results or reset the fields.',
      ]}
      example="Generate 5 unique numbers between 1 and 20 for a quick, no-repeat selection."
      faqs={faqs}
      relatedTools={[
        { title: 'Random Name Picker', description: 'Pick a winner from a list', path: '/tools/random-name-picker', icon: WandSparkles },
        { title: 'Countdown Timer', description: 'Time a random draw', path: '/tools/countdown-timer', icon: WandSparkles },
        { title: 'Date Difference Calculator', description: 'Compare dates', path: '/tools/date-difference', icon: WandSparkles },
      ]}
    >
      <form className="tool-form" onSubmit={generate} noValidate>
        <div className="random-number-fields">
          <div className="tool-field">
            <label htmlFor="random-minimum">Minimum (inclusive)</label>
            <input className="tool-input" id="random-minimum" type="number" step="1" value={minimum} onChange={(event) => { setMinimum(event.target.value); setError(''); setStatus('') }} />
          </div>
          <div className="tool-field">
            <label htmlFor="random-maximum">Maximum (inclusive)</label>
            <input className="tool-input" id="random-maximum" type="number" step="1" value={maximum} onChange={(event) => { setMaximum(event.target.value); setError(''); setStatus('') }} />
          </div>
          <div className="tool-field">
            <label htmlFor="random-count">Numbers to generate (1–{MAX_RESULTS})</label>
            <input className="tool-input" id="random-count" type="number" min="1" max={MAX_RESULTS} step="1" value={count} onChange={(event) => { setCount(event.target.value); setError(''); setStatus('') }} />
          </div>
        </div>
        <label className="tool-checkbox-label"><input type="checkbox" checked={avoidDuplicates} onChange={(event) => { setAvoidDuplicates(event.target.checked); setError(''); setStatus('') }} /> Avoid duplicate numbers</label>
        <div className="tool-button-row">
          <button className="tool-action-button" type="submit"><WandSparkles size={16} /> Generate numbers</button>
          <button className="tool-secondary-button" type="button" onClick={reset}><RotateCcw size={15} /> Reset</button>
        </div>
        {error && <p className="tool-error" role="alert">{error}</p>}
        {numbers.length > 0 && (
          <section className="random-number-result" aria-label="Generated numbers">
            <span className="tool-result-label">Your numbers</span>
            <ol className="random-number-list" aria-live="polite">
              {numbers.map((number, index) => <li key={`${index}-${number}`}>{number.toLocaleString()}</li>)}
            </ol>
            <button className="tool-secondary-button" type="button" onClick={copyResults}><Copy size={15} /> Copy results</button>
          </section>
        )}
        {status && <p className="tool-status" role="status">{status}</p>}
      </form>
    </ToolPageLayout>
  )
}
