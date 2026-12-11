import { useMemo, useState } from 'react'
import { Copy, Eraser, Type } from 'lucide-react'
import ToolPageLayout from '../components/ToolPageLayout'
import { toolSeo } from '../data/seoMetadata'

function countCharacters(text) {
  if (typeof Intl.Segmenter === 'function') {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' })
    return Array.from(segmenter.segment(text)).length
  }
  return Array.from(text).length
}

function getTextStatistics(text) {
  const trimmed = text.trim()
  const words = trimmed.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) ?? []
  const sentences = trimmed.match(/[.!?]+(?:["'”’)\]]+)?(?=\s|$)/gu) ?? []
  const paragraphs = trimmed ? trimmed.split(/\n\s*\n/u).filter((paragraph) => paragraph.trim()).length : 0

  return {
    words: words.length,
    characters: countCharacters(text),
    charactersWithoutSpaces: countCharacters(text.replace(/\s/gu, '')),
    sentences: sentences.length,
    paragraphs,
    readingMinutes: words.length === 0 ? 0 : Math.ceil(words.length / 200),
  }
}

const faqs = [
  { question: 'How are words counted?', answer: 'Words are groups of letters or numbers. Apostrophes and hyphens inside a word are kept together, so “everyday-life” counts as one word.' },
  { question: 'How is reading time estimated?', answer: 'Reading time uses an average pace of 200 words per minute. Text shorter than a minute is shown as less than one minute.' },
  { question: 'Is my text saved or uploaded?', answer: 'No. The text is held only in this page’s memory and is not uploaded or saved to an account.' },
  { question: 'Which text statistics are shown?', answer: 'The counter reports words, characters with and without whitespace, sentences, paragraphs, and an estimated reading time.' },
]

export default function WordCounter({ theme, onToggleTheme }) {
  const [text, setText] = useState('')
  const [status, setStatus] = useState('')
  const stats = useMemo(() => getTextStatistics(text), [text])

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('Text copied to clipboard.')
    } catch (error) {
      setStatus(`Could not copy text: ${error.message}`)
    }
  }

  const clearText = () => {
    setText('')
    setStatus('Text cleared.')
  }

  return (
    <ToolPageLayout
      title="Word Counter"
      description="Type or paste text to see its word count update alongside character totals, sentence and paragraph counts, and an estimated reading time. The text statistics refresh as you edit, and the editor includes copy and clear controls."
      seo={toolSeo['word-counter']}
      category="Text Tools"
      icon={Type}
      theme={theme}
      onToggleTheme={onToggleTheme}
      instructions={[
        'Type or paste text into the editor; all statistics update as you edit.',
        'Use Copy text to copy your current text, or Clear text to start over.',
        'Reading time is estimated at approximately 200 words per minute.',
      ]}
      example="Paste a paragraph into the editor to see its words, characters, sentences, paragraphs, and estimated reading time update immediately."
      faqs={faqs}
      relatedTools={[
        { title: 'Percentage Calculator', description: 'Calculate percentages', path: '/tools/percentage-calculator', icon: Type },
        { title: 'Countdown Timer', description: 'Time a writing session', path: '/tools/countdown-timer', icon: Type },
        { title: 'Pomodoro Timer', description: 'Focus in timed sessions', path: '/tools/pomodoro', icon: Type },
      ]}
    >
      <div className="tool-form">
        <div className="word-counter-topline">
          <label htmlFor="word-counter-input"><strong>Your text</strong></label>
          <span>{stats.words.toLocaleString()} {stats.words === 1 ? 'word' : 'words'}</span>
        </div>
        <textarea
          className="tool-textarea"
          id="word-counter-input"
          value={text}
          onChange={(event) => { setText(event.target.value); setStatus('') }}
          placeholder="Start typing or paste your text here..."
          spellCheck="true"
        />
        <div className="tool-button-row">
          <button className="tool-secondary-button" type="button" onClick={copyText} disabled={!text}><Copy size={15} /> Copy text</button>
          <button className="tool-secondary-button" type="button" onClick={clearText} disabled={!text}><Eraser size={15} /> Clear text</button>
        </div>
        {status && <p className="tool-status" role="status">{status}</p>}
        <div className="word-stat-grid" aria-live="polite" aria-label="Text statistics">
          <div className="word-stat"><strong>{stats.words.toLocaleString()}</strong><span>Words</span></div>
          <div className="word-stat"><strong>{stats.characters.toLocaleString()}</strong><span>Characters (with spaces)</span></div>
          <div className="word-stat"><strong>{stats.charactersWithoutSpaces.toLocaleString()}</strong><span>Characters (without spaces)</span></div>
          <div className="word-stat"><strong>{stats.sentences.toLocaleString()}</strong><span>Sentences</span></div>
          <div className="word-stat"><strong>{stats.paragraphs.toLocaleString()}</strong><span>Paragraphs</span></div>
          <div className="word-stat"><strong>{stats.readingMinutes === 0 ? '0 min' : stats.readingMinutes === 1 ? '< 1 min' : `${stats.readingMinutes} min`}</strong><span>Estimated reading time</span></div>
        </div>
      </div>
    </ToolPageLayout>
  )
}