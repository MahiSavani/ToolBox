import { useState } from 'react'
import { Calculator, RotateCcw } from 'lucide-react'
import ToolPageLayout from '../components/ToolPageLayout'
import { toolSeo } from '../data/seoMetadata'

const formatAmount = (value) => new Intl.NumberFormat(undefined, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
}).format(value)

const roundAmount = (value) => Math.round((value + Number.EPSILON) * 100) / 100

const faqs = [
  { question: 'Can I calculate a full 100% discount?', answer: 'Yes. A discount of 100% makes the final price zero. Discounts above 100% are rejected.' },
  { question: 'Which currency does the calculator use?', answer: 'No currency is assumed. Enter a price in your currency and read the results in that same currency.' },
  { question: 'Can I use decimal prices or percentages?', answer: 'Yes. Both fields accept decimal values, and amounts are displayed to two decimal places.' },
  { question: 'Does the result include taxes or shipping?', answer: 'No. It calculates only the discount amount and discounted price from the price and percentage you enter.' },
]

export default function DiscountCalculator({ theme, onToggleTheme }) {
  const [originalPrice, setOriginalPrice] = useState('')
  const [discountPercent, setDiscountPercent] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const calculate = (event) => {
    event.preventDefault()
    if (originalPrice.trim() === '' || discountPercent.trim() === '') {
      setResult(null)
      setError('Enter both the original price and discount percentage.')
      return
    }

    const price = Number(originalPrice)
    const percentage = Number(discountPercent)
    if (!Number.isFinite(price) || price < 0) {
      setResult(null)
      setError('Original price must be a finite number greater than or equal to zero.')
      return
    }
    if (!Number.isFinite(percentage) || percentage < 0 || percentage > 100) {
      setResult(null)
      setError('Discount percentage must be between 0 and 100.')
      return
    }

    const savings = roundAmount(price * (percentage / 100))
    const finalPrice = roundAmount(price - savings)
    if (!Number.isFinite(savings) || !Number.isFinite(finalPrice)) {
      setResult(null)
      setError('Those values are too large to calculate. Try smaller numbers.')
      return
    }
    setResult({ savings, finalPrice, percentage })
    setError('')
  }

  const reset = () => {
    setOriginalPrice('')
    setDiscountPercent('')
    setResult(null)
    setError('')
  }

  return (
    <ToolPageLayout
      title="Discount Calculator"
      description="Enter an original price and a discount percentage to see how much you save and the price after the reduction. The calculator does not assume a currency, so the results use the same currency as your input."
      seo={toolSeo['discount-calculator']}
      category="Calculators"
      icon={Calculator}
      theme={theme}
      onToggleTheme={onToggleTheme}
      instructions={[
        'Enter the original price and the discount percentage.',
        'Choose Calculate discount to see the savings and final price.',
        'Results use the same currency as your original price; no currency is assumed.',
      ]}
      example="A 20% discount on an original price of 50 saves 10, leaving a final price of 40."
      faqs={faqs}
      relatedTools={[
        { title: 'Percentage Calculator', description: 'Calculate percentages and changes', path: '/tools/percentage-calculator', icon: Calculator },
        { title: 'Date Difference Calculator', description: 'Compare two dates', path: '/tools/date-difference', icon: Calculator },
        { title: 'Age Calculator', description: 'Find an exact calendar age', path: '/tools/age-calculator', icon: Calculator },
      ]}
    >
      <form className="tool-form" onSubmit={calculate} noValidate>
        <div className="discount-fields">
          <div className="tool-field">
            <label htmlFor="discount-price">Original price</label>
            <input
              className="tool-input"
              id="discount-price"
              type="number"
              min="0"
              step="any"
              value={originalPrice}
              placeholder="e.g. 50"
              onChange={(event) => { setOriginalPrice(event.target.value); setResult(null); setError('') }}
            />
          </div>
          <div className="tool-field">
            <label htmlFor="discount-percent">Discount percentage</label>
            <input
              className="tool-input"
              id="discount-percent"
              type="number"
              min="0"
              max="100"
              step="any"
              value={discountPercent}
              placeholder="e.g. 20"
              onChange={(event) => { setDiscountPercent(event.target.value); setResult(null); setError('') }}
            />
          </div>
        </div>
        <p className="tool-field-help">Enter a percentage from 0 to 100. Amounts are shown in the same currency as the price.</p>
        <div className="tool-button-row">
          <button className="tool-action-button" type="submit"><Calculator size={16} /> Calculate discount</button>
          <button className="tool-secondary-button" type="button" onClick={reset}><RotateCcw size={16} /> Reset</button>
        </div>
        {error && <p className="tool-error" role="alert">{error}</p>}
        {result && (
          <section className="discount-result" aria-live="polite" aria-label="Discount calculation result">
            <div><span>Final price</span><strong>{formatAmount(result.finalPrice)}</strong></div>
            <div><span>You save</span><strong>{formatAmount(result.savings)}</strong></div>
            <small>{result.percentage}% discount applied</small>
          </section>
        )}
      </form>
    </ToolPageLayout>
  )
}
