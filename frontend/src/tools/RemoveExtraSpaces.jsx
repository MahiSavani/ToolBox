import { useMemo, useState } from 'react'
import { Copy, Eraser, Sparkles } from 'lucide-react'
import ToolPageLayout from '../components/ToolPageLayout'
import { toolSeo } from '../data/seoMetadata'

function cleanText(text, options) {
  let cleaned = text.replace(/\r\n?/gu, '\n')
  if (options.collapseSpaces) cleaned = cleaned.replace(/[ \t]{2,}/gu, ' ')
  if (options.trimEdges) cleaned = cleaned.split('\n').map((line) => line.trim()).join('\n').trim()
  if (options.collapseBlankLines) cleaned = cleaned.replace(/\n(?:[ \t]*\n){2,}/gu, '\n\n')
  return cleaned
}

const defaultOptions = { collapseSpaces: true, trimEdges: true, collapseBlankLines: true }

const faqs = [
  { question: 'What counts as an extra space?', answer: 'Repeated spaces and tabs on the same line are reduced to a single regular space when that option is enabled.' },
  { question: 'Are line breaks removed?', answer: 'No. Line breaks are preserved. Multiple consecutive blank lines are reduced to one blank line when that option is selected.' },
  { question: 'Can I choose which cleanup steps to apply?', answer: 'Yes. Turn each cleanup option on or off to control how the cleaned text is produced.' },
  { question: 'Does the tool remove every space from the text?', answer: 'No. It reduces repeated spaces and tabs, trims leading or trailing whitespace, and can reduce duplicate blank lines according to the options you select.' },
]

export default function RemoveExtraSpaces({ theme, onToggleTheme }) {
  const [text, setText] = useState('')
  const [options, setOptions] = useState(defaultOptions)
  const [status, setStatus] = useState('')
  const cleanedText = useMemo(() => cleanText(text, options), [text, options])

  const toggleOption = (option) => {
    setOptions((current) => ({ ...current, [option]: !current[option] }))
    setStatus('')
  }

  const copyCleanedText = async () => {
    try {
      await navigator.clipboard.writeText(cleanedText)
      setStatus('Cleaned text copied to clipboard.')
    } catch (error) {
      setStatus(`Could not copy text: ${error.message}`)
    }
  }

  const reset = () => {
    setText('')
    setOptions(defaultOptions)
    setStatus('Text cleared and cleanup options restored.')
  }

  return (
    <ToolPageLayout
      title="Remove Extra Spaces"
      description="Paste text to create a cleaner version while preserving meaningful line breaks. You control whether repeated spaces and tabs are collapsed, line edges are trimmed, and runs of blank lines are reduced."
      seo={toolSeo['remove-extra-spaces']}
      category="Text Tools"
      icon={Sparkles}
      theme={theme}
      onToggleTheme={onToggleTheme}
      instructions={[
        'Paste text into the original text box.',
        'Choose which spacing cleanup options to apply; the cleaned version updates immediately.',
        'Copy the cleaned text or reset the editor and options.',
      ]}
      example="Text with repeated spaces and several empty lines is cleaned while its meaningful line breaks remain."
      faqs={faqs}
      relatedTools={[
        { title: 'Case Converter', description: 'Change text casing', path: '/tools/case-converter', icon: Sparkles },
        { title: 'Word Counter', description: 'Check text statistics', path: '/tools/word-counter', icon: Sparkles },
        { title: 'Random Name Picker', description: 'Choose from a list', path: '/tools/random-name-picker', icon: Sparkles },
      ]}
    >
      <div className="tool-form">
        <fieldset className="space-cleaner-options">
          <legend>Cleanup options</legend>
          <label><input type="checkbox" checked={options.collapseSpaces} onChange={() => toggleOption('collapseSpaces')} /> Collapse repeated spaces and tabs</label>
          <label><input type="checkbox" checked={options.trimEdges} onChange={() => toggleOption('trimEdges')} /> Trim leading and trailing spaces</label>
          <label><input type="checkbox" checked={options.collapseBlankLines} onChange={() => toggleOption('collapseBlankLines')} /> Reduce duplicate blank lines</label>
        </fieldset>
        <div className="text-tool-panels">
          <div className="tool-field">
            <label htmlFor="spaces-original">Original text</label>
            <textarea
              className="tool-textarea"
              id="spaces-original"
              value={text}
              onChange={(event) => { setText(event.target.value); setStatus('') }}
              placeholder="Paste text with extra spaces or blank lines..."
            />
          </div>
          <div className="tool-field">
            <label htmlFor="spaces-cleaned">Cleaned text</label>
            <textarea className="tool-textarea" id="spaces-cleaned" value={cleanedText} readOnly aria-live="polite" />
          </div>
        </div>
        <div className="tool-button-row">
          <button className="tool-action-button" type="button" onClick={copyCleanedText} disabled={!cleanedText}><Copy size={15} /> Copy cleaned text</button>
          <button className="tool-secondary-button" type="button" onClick={reset} disabled={!text && Object.values(options).every(Boolean)}><Eraser size={15} /> Reset</button>
        </div>
        {status && <p className="tool-status" role="status">{status}</p>}
      </div>
    </ToolPageLayout>
  )
}
