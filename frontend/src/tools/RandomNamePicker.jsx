import { useState } from 'react'
import { RotateCcw, Sparkles, Trophy, Users } from 'lucide-react'
import ToolPageLayout from '../components/ToolPageLayout'
import { toolSeo } from '../data/seoMetadata'

function getNameEntries(text) {
  return text.split(/\r?\n/u)
    .map((name, lineIndex) => ({ name: name.trim(), lineIndex }))
    .filter(({ name }) => name.length > 0)
}

const faqs = [
  { question: 'How should I enter the names?', answer: 'Put one name on each line. Empty lines are ignored, and duplicate names are treated as separate entries.' },
  { question: 'Can I remove a picked winner from the list?', answer: 'Yes. After a winner is selected, choose Remove winner to remove that exact entry from the list.' },
  { question: 'Is the list uploaded or saved?', answer: 'No. Name selection happens in this browser, and the list is not uploaded or saved.' },
  { question: 'Can the same name be selected more than once?', answer: 'Yes. Duplicate lines count as separate entries. Removing a winner removes only the selected line, so another duplicate can still be picked.' },
]

export default function RandomNamePicker({ theme, onToggleTheme }) {
  const [namesText, setNamesText] = useState('')
  const [winner, setWinner] = useState(null)
  const [winnerKey, setWinnerKey] = useState(0)
  const [status, setStatus] = useState('')
  const names = getNameEntries(namesText)

  const pickWinner = () => {
    if (names.length === 0) {
      setWinner(null)
      setStatus('Add at least one name before picking a winner.')
      return
    }
    const picked = names[Math.floor(Math.random() * names.length)]
    setWinner(picked)
    setWinnerKey((current) => current + 1)
    setStatus('')
  }

  const removeWinner = () => {
    if (!winner) return
    const lines = namesText.split(/\r?\n/u)
    lines.splice(winner.lineIndex, 1)
    setNamesText(lines.join('\n'))
    setWinner(null)
    setStatus(`Removed ${winner.name} from the list.`)
  }

  const reset = () => {
    setNamesText('')
    setWinner(null)
    setStatus('Name list cleared.')
  }

  return (
    <ToolPageLayout
      title="Random Name Picker"
      description="Add one name per line and draw a random entry from the list. Blank lines are ignored, duplicate entries remain eligible, and you can remove the selected line before making another pick."
      seo={toolSeo['random-name-picker']}
      category="Random Tools"
      icon={Users}
      theme={theme}
      onToggleTheme={onToggleTheme}
      instructions={[
        'Enter one name per line. Blank lines are ignored and duplicates count as separate entries.',
        'Choose Pick a winner for a random selection.',
        'Remove the selected winner from the list or reset the entire list.',
      ]}
      example="Paste a class list or a set of team names, then pick a winner for a small decision or giveaway."
      faqs={faqs}
      relatedTools={[
        { title: 'Random Number Generator', description: 'Generate random numbers', path: '/tools/random-number-generator', icon: Users },
        { title: 'Remove Extra Spaces', description: 'Tidy up pasted text', path: '/tools/remove-extra-spaces', icon: Users },
        { title: 'Countdown Timer', description: 'Add a timed draw', path: '/tools/countdown-timer', icon: Users },
      ]}
    >
      <div className="tool-form">
        <div className="tool-field">
          <label htmlFor="random-name-list">Names <span className="name-count">({names.length} {names.length === 1 ? 'name' : 'names'})</span></label>
          <textarea
            className="tool-textarea"
            id="random-name-list"
            value={namesText}
            onChange={(event) => { setNamesText(event.target.value); setWinner(null); setStatus('') }}
            placeholder={'Add one name per line...\nAvery\nJordan\nRiley'}
          />
          <span className="tool-field-help">One entry per line. Blank lines are ignored.</span>
        </div>
        <div className="tool-button-row">
          <button className="tool-action-button" type="button" onClick={pickWinner} disabled={names.length === 0}><Sparkles size={16} /> Pick a winner</button>
          <button className="tool-secondary-button" type="button" onClick={removeWinner} disabled={!winner}><Users size={15} /> Remove winner</button>
          <button className="tool-secondary-button" type="button" onClick={reset} disabled={!namesText}><RotateCcw size={15} /> Reset list</button>
        </div>
        {winner && (
          <section className="name-picker-winner" key={winnerKey} aria-live="polite" aria-label={`Winner: ${winner.name}`}>
            <Sparkles size={20} aria-hidden="true" />
            <span>And the winner is...</span>
            <strong>{winner.name}</strong>
            <Trophy size={21} aria-hidden="true" />
          </section>
        )}
        {status && <p className="tool-status" role="status">{status}</p>}
      </div>
    </ToolPageLayout>
  )
}
