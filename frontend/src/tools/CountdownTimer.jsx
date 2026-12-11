import { useCallback, useEffect, useRef, useState } from 'react'
import { Maximize, Minimize, Pause, Play, RotateCcw, Volume2 } from 'lucide-react'
import ToolPageLayout from '../components/ToolPageLayout'
import { toolSeo } from '../data/seoMetadata'
import useAccurateCountdown from '../hooks/useAccurateCountdown'
import { formatCountdown } from '../utils/timeFormat'
import { playTimerSound, prepareTimerSound } from '../utils/timerSound'

const presets = [1, 5, 10, 15, 25, 30]

function getDurationParts(totalSeconds) {
  return {
    hours: String(Math.floor(totalSeconds / 3600)),
    minutes: String(Math.floor((totalSeconds % 3600) / 60)),
    seconds: String(totalSeconds % 60),
  }
}

function readDuration(parts) {
  const values = [parts.hours, parts.minutes, parts.seconds]
  if (values.some((value) => value === '' || !/^\d+$/.test(value))) return null

  const [hours, minutes, seconds] = values.map(Number)
  if (hours > 99 || minutes > 59 || seconds > 59) return null
  const totalSeconds = hours * 3600 + minutes * 60 + seconds
  return totalSeconds > 0 ? totalSeconds : null
}

const faqs = [
  { question: 'Does the countdown keep accurate time in another tab?', answer: 'Yes. The display is recalculated from a target timestamp, so browser tab throttling will not make the countdown drift.' },
  { question: 'How does the sound alert work?', answer: 'The timer uses a short tone generated in your browser when the countdown ends. Start the timer after interacting with the page so your browser can enable audio.' },
  { question: 'Can I enter more than one hour?', answer: 'Yes. Enter up to 99 hours, with minutes and seconds from 0 to 59.' },
  { question: 'Can I change the duration after starting?', answer: 'Pause the countdown first. The duration fields and quick presets are unavailable while the timer is running.' },
]

export default function CountdownTimer({ theme, onToggleTheme }) {
  const [parts, setParts] = useState(() => getDurationParts(25 * 60))
  const [status, setStatus] = useState('')
  const [fullscreen, setFullscreen] = useState(false)
  const panelRef = useRef(null)
  const durationSeconds = readDuration(parts)
  const durationMs = (durationSeconds ?? 0) * 1000

  const handleComplete = useCallback(async () => {
    setStatus('Time is up.')
    try {
      const played = await playTimerSound()
      if (!played) setStatus('Time is up. Audio is unavailable in this browser.')
    } catch (error) {
      setStatus(`Time is up, but the sound could not play: ${error.message}`)
    }
  }, [])

  const timer = useAccurateCountdown(durationMs, handleComplete)

  useEffect(() => {
    const handleFullscreenChange = () => setFullscreen(document.fullscreenElement === panelRef.current)
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  const updatePart = (name, value) => {
    if (!/^\d*$/.test(value)) return
    setStatus('')
    setParts((current) => ({ ...current, [name]: value }))
  }

  const choosePreset = (minutes) => {
    setParts(getDurationParts(minutes * 60))
    setStatus('')
  }

  const startTimer = () => {
    if (!durationSeconds) {
      setStatus('Enter a duration greater than zero. Hours must be 0–99; minutes and seconds must be 0–59.')
      return
    }

    timer.start()
    void prepareTimerSound()
      .then((ready) => {
        if (!ready) setStatus('Timer started. Sound is unavailable in this browser.')
      })
      .catch((error) => setStatus(`Timer started, but sound could not be enabled: ${error.message}`))
  }

  const resetTimer = () => {
    timer.reset()
    setStatus('')
  }

  const toggleFullscreen = async () => {
    if (!panelRef.current) return
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else if (panelRef.current.requestFullscreen) await panelRef.current.requestFullscreen()
      else setStatus('Full-screen mode is not supported by this browser.')
    } catch (error) {
      setStatus(`Could not change full-screen mode: ${error.message}`)
    }
  }

  const isResumable = !timer.isRunning && timer.remainingMs > 0 && timer.remainingMs < durationMs

  return (
    <ToolPageLayout
      title="Countdown Timer"
      description="Set a custom duration or start from a quick minute preset, then pause or resume the countdown as needed. A browser-generated tone can alert you when time runs out, and full-screen mode keeps the clock prominent."
      seo={toolSeo['countdown-timer']}
      category="Time & Productivity"
      icon={Play}
      theme={theme}
      onToggleTheme={onToggleTheme}
      instructions={[
        'Enter hours, minutes, and seconds, or choose one of the quick presets.',
        'Select Start. You can pause the countdown and resume it whenever you are ready.',
        'Use Reset to return to the selected duration. Full screen keeps the timer front and center.',
      ]}
      example="Choose 25 minutes for a focus block, or set hours, minutes, and seconds for any custom countdown."
      faqs={faqs}
      relatedTools={[
        { title: 'Stopwatch', description: 'Track elapsed time', path: '/tools/stopwatch', icon: RotateCcw },
        { title: 'Pomodoro Timer', description: 'Work in focus intervals', path: '/tools/pomodoro', icon: Volume2 },
        { title: 'Age Calculator', description: 'Calculate an exact age', path: '/tools/age-calculator', icon: Play },
      ]}
    >
      <div className="countdown-fullscreen" ref={panelRef}>
        <div className="digital-timer" role="timer" aria-label={`Time remaining: ${formatCountdown(timer.remainingMs)}`}>
          <div>
            <strong>{formatCountdown(timer.remainingMs)}</strong>
            <small>{timer.isRunning ? 'COUNTING DOWN' : timer.remainingMs === 0 ? 'FINISHED' : 'READY WHEN YOU ARE'}</small>
          </div>
        </div>

        <div className="tool-preset-row" aria-label="Countdown presets">
          <span className="tool-preset-label">Quick start</span>
          {presets.map((minutes) => (
            <button
              className="tool-preset-button"
              type="button"
              key={minutes}
              aria-pressed={durationSeconds === minutes * 60}
              disabled={timer.isRunning}
              onClick={() => choosePreset(minutes)}
            >
              {minutes} min
            </button>
          ))}
        </div>

        <div className="tool-field-grid">
          {[
            ['hours', 'Hours', 99],
            ['minutes', 'Minutes', 59],
            ['seconds', 'Seconds', 59],
          ].map(([name, label, max]) => (
            <div className="tool-field" key={name}>
              <label htmlFor={`countdown-${name}`}>{label}</label>
              <input
                className="tool-input"
                id={`countdown-${name}`}
                type="number"
                inputMode="numeric"
                min="0"
                max={max}
                step="1"
                value={parts[name]}
                disabled={timer.isRunning}
                onChange={(event) => updatePart(name, event.target.value)}
              />
            </div>
          ))}
        </div>

        {!durationSeconds && <p className="tool-error" role="alert">Set a time greater than zero. Hours: 0–99; minutes and seconds: 0–59.</p>}

        <div className="tool-button-row">
          {timer.isRunning ? (
            <button className="tool-action-button" type="button" onClick={timer.pause}><Pause size={16} /> Pause</button>
          ) : (
            <button className="tool-action-button" type="button" onClick={startTimer} disabled={!durationSeconds || timer.remainingMs === 0}>
              <Play size={16} /> {isResumable ? 'Resume' : 'Start timer'}
            </button>
          )}
          <button className="tool-secondary-button" type="button" onClick={resetTimer}><RotateCcw size={16} /> Reset</button>
          <button className="tool-secondary-button" type="button" onClick={toggleFullscreen}>
            {fullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
            {fullscreen ? 'Exit full screen' : 'Full screen'}
          </button>
        </div>
        {status && <p className="tool-status" role="status">{status}</p>}
      </div>
    </ToolPageLayout>
  )
}