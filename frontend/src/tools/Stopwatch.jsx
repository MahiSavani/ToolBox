import { useEffect, useRef, useState } from 'react'
import { Flag, Pause, Play, RotateCcw } from 'lucide-react'
import ToolPageLayout from '../components/ToolPageLayout'
import { toolSeo } from '../data/seoMetadata'
import { formatStopwatch } from '../utils/timeFormat'

const faqs = [
  { question: 'Does the stopwatch drift if I switch tabs?', answer: 'No. Elapsed time is calculated from the high-resolution browser clock, not by adding one second for each interval tick.' },
  { question: 'What does a lap record show?', answer: 'Each lap shows the total elapsed time at that lap and the split time since the previous lap.' },
  { question: 'Can I reset while it is running?', answer: 'Yes. Reset stops the stopwatch and clears both the elapsed time and lap history.' },
  { question: 'Can I pause and continue the same timing session?', answer: 'Yes. Pause preserves the elapsed time, and Start becomes Resume so you can continue timing from where you stopped.' },
]

export default function Stopwatch({ theme, onToggleTheme }) {
  const [elapsedMs, setElapsedMs] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [laps, setLaps] = useState([])
  const elapsedRef = useRef(0)
  const startedAtRef = useRef(0)
  const lastLapMsRef = useRef(0)
  const lapCountRef = useRef(0)

  useEffect(() => {
    if (!isRunning) return undefined
    const intervalId = window.setInterval(() => {
      setElapsedMs(elapsedRef.current + performance.now() - startedAtRef.current)
    }, 25)
    return () => window.clearInterval(intervalId)
  }, [isRunning])

  const start = () => {
    if (isRunning) return
    startedAtRef.current = performance.now()
    setIsRunning(true)
  }

  const pause = () => {
    if (!isRunning) return
    const nextElapsed = elapsedRef.current + performance.now() - startedAtRef.current
    elapsedRef.current = nextElapsed
    setElapsedMs(nextElapsed)
    setIsRunning(false)
  }

  const reset = () => {
    elapsedRef.current = 0
    startedAtRef.current = 0
    setElapsedMs(0)
    setIsRunning(false)
    setLaps([])
    lastLapMsRef.current = 0
    lapCountRef.current = 0
  }

  const recordLap = () => {
    if (!isRunning) return
    const totalMs = elapsedRef.current + performance.now() - startedAtRef.current
    const splitMs = totalMs - lastLapMsRef.current
    const number = lapCountRef.current + 1
    lastLapMsRef.current = totalMs
    lapCountRef.current = number
    setElapsedMs(totalMs)
    setLaps((current) => [{ number, totalMs, splitMs }, ...current])
  }

  return (
    <ToolPageLayout
      title="Stopwatch"
      description="Measure elapsed time with start, pause, resume, and reset controls. While it runs, record laps to compare both each split interval and the total time at that point."
      seo={toolSeo.stopwatch}
      category="Time & Productivity"
      icon={Flag}
      theme={theme}
      onToggleTheme={onToggleTheme}
      instructions={[
        'Press Start to begin measuring time, then Pause whenever you need to stop.',
        'While running, use Lap to record the total and split time without stopping.',
        'Press Reset to clear the elapsed time and all recorded laps.',
      ]}
      example="Record each lap during a run to compare individual splits alongside the overall elapsed time."
      faqs={faqs}
      relatedTools={[
        { title: 'Countdown Timer', description: 'Set a time limit', path: '/tools/countdown-timer', icon: Play },
        { title: 'Pomodoro Timer', description: 'Work in focus intervals', path: '/tools/pomodoro', icon: Pause },
        { title: 'Age Calculator', description: 'Calculate an exact age', path: '/tools/age-calculator', icon: Flag },
      ]}
    >
      <div className="tool-form">
        <div className="stopwatch-display" role="timer" aria-label={`Elapsed time ${formatStopwatch(elapsedMs)}`} aria-live="off">
          <strong>{formatStopwatch(elapsedMs)}</strong>
        </div>
        <div className="tool-button-row">
          {isRunning ? (
            <button className="tool-action-button" type="button" onClick={pause}><Pause size={16} /> Pause</button>
          ) : (
            <button className="tool-action-button" type="button" onClick={start}><Play size={16} /> {elapsedMs > 0 ? 'Resume' : 'Start'}</button>
          )}
          <button className="tool-secondary-button" type="button" onClick={recordLap} disabled={!isRunning}><Flag size={16} /> Lap</button>
          <button className="tool-secondary-button" type="button" onClick={reset}><RotateCcw size={16} /> Reset</button>
        </div>
        <div>
          <div className="word-counter-topline"><strong>Lap history</strong><span>{laps.length} {laps.length === 1 ? 'lap' : 'laps'}</span></div>
          {laps.length ? (
            <ol className="lap-list">
              {laps.map((lap) => (
                <li className="lap-item" key={lap.number}>
                  <span>Lap {String(lap.number).padStart(2, '0')}</span>
                  <span>Split <strong>{formatStopwatch(lap.splitMs)}</strong></span>
                  <strong>{formatStopwatch(lap.totalMs)}</strong>
                </li>
              ))}
            </ol>
          ) : <p className="lap-empty">Your lap times will appear here.</p>}
        </div>
      </div>
    </ToolPageLayout>
  )
}