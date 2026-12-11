import { useState } from 'react'
import { Copy, Eraser, Type } from 'lucide-react'
import ToolPageLayout from '../components/ToolPageLayout'
import { toolSeo } from '../data/seoMetadata'

const modes = [
  { id: 'upper', label: 'UPPERCASE' },
  { id: 'lower', label: 'lowercase' },
  { id: 'title', label: 'Title Case' },
  { id: 'sentence', label: 'Sentence case' },
  { id: 'toggle', label: 'tOGGLE cASE' },
]

function convertCase(text, mode) {
  if (mode === 'upper') return text.toLocaleUpperCase()
  if (mode === 'lower') return text.toLocaleLowerCase()
  if (mode === 'title') {
    return text.toLocaleLowerCase().replace(/(^|[\s])(\p{L})/gu, (_, separator, letter) => `${separator}${letter.toLocaleUpperCase()}`)
  }
  if (mode === 'sentence') {
    return text.toLocaleLowerCase().replace(
      /(^\s*|[.!?]+["'”’)\]]*\s+)([^\p{L}\p{N}]*\p{L})/gu,
      (_, separator, firstWord) => `${separator}${firstWord.replace(/\p{L}/u, (letter) => letter.toLocaleUpperCase())}`,
    )
  }
  return Array.from(text, (letter) => {
    const upper = letter.toLocaleUpperCase()
    const lower = letter.toLocaleLowerCase()
    if (letter === upper && letter !== lower) return lower
    if (letter === lower && letter !== upper) return upper
    return letter
  }).join('')
}

const faqs = [
  { question: 'Does the converter support non-English text?', answer: 'It uses the browser’s Unicode-aware casing rules, so letters from many writing systems are handled when the browser supports their case mappings.' },
  { question: 'How does title case work?', answer: 'The converter lowercases the text and capitalizes the first letter of each whitespace-separated word.' },
  { question: 'Is my text saved?', answer: 'No. Your text stays in this page and is not uploaded or stored.' },
  { question: 'What changes in sentence case?', answer: 'The text is first lowercased, then the first letter at the start of the text and after sentence-ending punctuation followed by whitespace is capitalized.' },
]

export default function CaseConverter({ theme, onToggleTheme }) {
  const [text, setText] = useState('')
  const [mode, setMode] = useState('upper')
  const [status, setStatus] = useState('')
  const convertedText = convertCase(text, mode)

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(convertedText)
      setStatus('Converted text copied to clipboard.')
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
      title="Case Converter"
      description="Paste or type text and preview five casing styles: uppercase, lowercase, title case, sentence case, and toggled case. The result updates as you edit, and you can copy it without leaving the page."
      seo={toolSeo['case-converter']}
      category="Text Tools"
      icon={Type}
      theme={theme}
      onToggleTheme={onToggleTheme}
      instructions={[
        'Type or paste text into the input area.',
        'Choose a case style to preview the converted text immediately.',
        'Copy the result or clear the input to start again.',
      ]}
      example="Convert “make everyday tasks easier” to “Make Everyday Tasks Easier” with Title Case."
      faqs={faqs}
      relatedTools={[
        { title: 'Word Counter', description: 'Count words and characters', path: '/tools/word-counter', icon: Type },
        { title: 'Remove Extra Spaces', description: 'Clean up text spacing', path: '/tools/remove-extra-spaces', icon: Type },
        { title: 'Percentage Calculator', description: 'Calculate percentages', path: '/tools/percentage-calculator', icon: Type },
      ]}
    >
      <div className="tool-form">
        <div className="tool-field">
          <label htmlFor="case-converter-input">Your text</label>
          <textarea
            className="tool-textarea"
            id="case-converter-input"
            value={text}
            onChange={(event) => { setText(event.target.value); setStatus('') }}
            placeholder="Type or paste text to convert..."
          />
        </div>
        <div className="case-converter-modes" role="group" aria-label="Text case">
          {modes.map(({ id, label }) => (
            <button
              className="tool-preset-button"
              type="button"
              key={id}
              aria-pressed={mode === id}
              onClick={() => { setMode(id); setStatus('') }}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="tool-field">
          <label htmlFor="case-converter-output">Converted text</label>
          <textarea className="tool-textarea" id="case-converter-output" value={convertedText} readOnly aria-live="polite" />
        </div>
        <div className="tool-button-row">
          <button className="tool-action-button" type="button" onClick={copyText} disabled={!convertedText}><Copy size={15} /> Copy converted text</button>
          <button className="tool-secondary-button" type="button" onClick={clearText} disabled={!text}><Eraser size={15} /> Clear text</button>
        </div>
        {status && <p className="tool-status" role="status">{status}</p>}
      </div>
    </ToolPageLayout>
  )
}
