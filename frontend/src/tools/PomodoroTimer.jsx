import { useCallback, useState } from 'react'
import { Coffee, Pause, Play, RotateCcw, Timer } from 'lucide-react'
import ToolPageLayout from '../components/ToolPageLayout'
import { toolSeo } from '../data/seoMetadata'
import useAccurateCountdown from '../hooks/useAccurateCountdown'
import { formatCountdown } from '../utils/timeFormat'
import { playTimerSound, prepareTimerSound } from '../utils/timerSound'

const modes = {
  focus: { label: 'Focus', minutes: 25, icon: Timer },
  short: { label: 'Short break', minutes: 5, icon: Coffee },
  long: { label: 'Long break', minutes: 15, icon: Coffee },
}
const SESSION_KEY = 'toolbox-pomodoro-sessions'
const MODE_KEY = 'toolbox-pomodoro-mode'

function readStoredSessionCount() {
  try {
    const count = Number(window.localStorage.getItem(SESSION_KEY))
    return Number.isInteger(count) && count >= 0 ? count : 0
  } catch {
    return 0
  }
}

function readStoredMode() {
  try {
    const mode = window.localStorage.getItem(MODE_KEY)
    return Object.hasOwn(modes, mode) ? mode : 'focus'
  } catch {
    return 'focus'
  }
}

const faqs = [
  { question: 'How long are the Pomodoro sessions?', answer: 'A focus session is 25 minutes, a short break is 5 minutes, and a long break is 15 minutes.' },
  { question: 'Does the timer automatically start the next session?', answer: 'No. When a session ends, the timer plays a sound and waits for you to choose the next session and start it.' },
  { question: 'Will my session count stay after refreshing?', answer: 'Completed focus sessions and your selected session type are saved in this browser using LocalStorage.' },
  { question: 'Can I change the focus or break durations?', answer: 'The focus and break lengths are fixed at 25, 5, and 15 minutes. You can use the separate countdown timer for a custom duration.' },
]

export default function PomodoroTimer({ theme, onToggleTheme }) {
  const [mode, setMode] = useState(readStoredMode)
  const [sessionsCompleted, setSessionsCompleted] = useState(readStoredSessionCount)
  const [status, setStatus] = useState('')
  const currentMode = modes[mode]

  const onComplete = useCallback(async () => {
    setStatus(`${currentMode.label} session complete.`)
    if (mode === 'focus') {
      const nextCount = sessionsCompleted + 1
      setSessionsCompleted(nextCount)
      try {
        window.localStorage.setItem(SESSION_KEY, String(nextCount))
      } catch {
        setStatus('Focus session completed, but the count could not be saved in this browser.')
      }
    }
    try {
      const played = await playTimerSound()
      if (!played) setStatus('Session complete. Audio is unavailable in this browser.')
    } catch (error) {
      setStatus(`Session complete, but the sound could not play: ${error.message}`)
    }
  }, [currentMode.label, mode, sessionsCompleted])

  const timer = useAccurateCountdown(currentMode.minutes * 60 * 1000, onComplete)

  const chooseMode = (nextMode) => {
    if (nextMode === mode) return
    timer.reset()
    setMode(nextMode)
    try {
      window.localStorage.setItem(MODE_KEY, nextMode)
      setStatus('')
    } catch {
      setStatus('Selected session type could not be saved in this browser.')
    }
  }

  const start = () => {
    if (timer.remainingMs === 0) {
      timer.reset()
      setStatus('')
    }
    if (!timer.start()) return
    void prepareTimerSound()
      .then((ready) => {
        if (!ready) setStatus('Timer started. Sound is unavailable in this browser.')
      })
      .catch((error) => setStatus(`Timer started, but sound could not be enabled: ${error.message}`))
  }

  const reset = () => {
    timer.reset()
    setStatus('')
  }

  const totalMs = currentMode.minutes * 60 * 1000
  const progress = Math.min(100, Math.max(0, ((totalMs - timer.remainingMs) / totalMs) * 100))
  return (
    <ToolPageLayout
      title="Pomodoro Timer"
      description="Structure a work session with a 25-minute focus timer and choose a 5-minute short break or 15-minute long break when it ends. The timer waits for you to start each next interval, while completed focus sessions are counted in this browser."
      seo={toolSeo.pomodoro}
      category="Time & Productivity"
      icon={Timer}
      theme={theme}
      onToggleTheme={onToggleTheme}
      instructions={[
        'Choose Focus, Short break, or Long break to set the session length.',
        'Press Start to begin. Pause and resume without losing the elapsed time.',
        'A completed focus session increments your saved session count and plays an alert.',
      ]}
      example="Start a 25-minute focus session, take a 5-minute short break, and choose a 15-minute long break when you want a longer rest."
      faqs={faqs}
      relatedTools={[
        { title: 'Countdown Timer', description: 'Set a custom countdown', path: '/tools/countdown-timer', icon: Timer },
        { title: 'Stopwatch', description: 'Track elapsed time', path: '/tools/stopwatch', icon: Pause },
        { title: 'Word Counter', description: 'Check your writing stats', path: '/tools/word-counter', icon: Coffee },
      ]}
    >
      <div className="tool-form">
        <div className="pomodoro-modes" role="group" aria-label="Pomodoro session type">
          {Object.entries(modes).map(([key, session]) => {
            const SessionIcon = session.icon
            return (
              <button
                className="pomodoro-mode-button"
                key={key}
                type="button"
                aria-pressed={mode === key}
                disabled={timer.isRunning}
                onClick={() => chooseMode(key)}
              >
                <SessionIcon size={15} /> {session.label} · {session.minutes} min
              </button>
            )
          })}
        </div>

        <div className="digital-timer" role="timer" aria-label={`${currentMode.label}: ${formatCountdown(timer.remainingMs)}`}>
          <div>
            <strong>{formatCountdown(timer.remainingMs)}</strong>
            <small>{currentMode.label.toUpperCase()} SESSION</small>
          </div>
        </div>

        <div className="pomodoro-progress" role="progressbar" aria-label="Session progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(progress)}>
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className="pomodoro-session-count"><strong>{sessionsCompleted}</strong> focus {sessionsCompleted === 1 ? 'session' : 'sessions'} completed</div>

        <div className="tool-button-row">
          {timer.isRunning ? (
            <button className="tool-action-button" type="button" onClick={timer.pause}><Pause size={16} /> Pause</button>
          ) : (
            <button className="tool-action-button" type="button" onClick={start}><Play size={16} /> {timer.remainingMs > 0 && timer.remainingMs < totalMs ? 'Resume' : 'Start session'}</button>
          )}
          <button className="tool-secondary-button" type="button" onClick={reset}><RotateCcw size={16} /> Reset</button>
        </div>
        {status && <p className="tool-status" role="status">{status}</p>}
      </div>
    </ToolPageLayout>
  )
}