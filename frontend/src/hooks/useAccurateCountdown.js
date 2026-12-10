import { useCallback, useEffect, useRef, useState } from 'react'

export default function useAccurateCountdown(durationMs, onComplete) {
  const safeDurationMs = Number.isFinite(durationMs) ? Math.max(0, durationMs) : 0
  const [remainingMs, setRemainingMs] = useState(safeDurationMs)
  const [isRunning, setIsRunning] = useState(false)
  const remainingRef = useRef(safeDurationMs)
  const deadlineRef = useRef(null)
  const runningRef = useRef(false)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    if (!runningRef.current) {
      remainingRef.current = safeDurationMs
      setRemainingMs(safeDurationMs)
    }
  }, [safeDurationMs])

  const finish = useCallback(() => {
    if (!runningRef.current) return
    deadlineRef.current = null
    runningRef.current = false
    remainingRef.current = 0
    setRemainingMs(0)
    setIsRunning(false)
    onCompleteRef.current?.()
  }, [])

  useEffect(() => {
    if (!isRunning) return undefined

    const updateRemaining = () => {
      if (deadlineRef.current === null) return
      const nextRemaining = Math.max(0, deadlineRef.current - Date.now())
      remainingRef.current = nextRemaining
      setRemainingMs(nextRemaining)

      if (nextRemaining === 0) finish()
    }

    updateRemaining()
    const intervalId = window.setInterval(updateRemaining, 100)
    return () => window.clearInterval(intervalId)
  }, [finish, isRunning])

  const start = useCallback(() => {
    if (runningRef.current || remainingRef.current <= 0) return false
    deadlineRef.current = Date.now() + remainingRef.current
    runningRef.current = true
    setIsRunning(true)
    return true
  }, [])

  const pause = useCallback(() => {
    if (!runningRef.current) return
    const nextRemaining = Math.max(0, deadlineRef.current - Date.now())
    if (nextRemaining === 0) {
      finish()
      return
    }
    deadlineRef.current = null
    runningRef.current = false
    remainingRef.current = nextRemaining
    setRemainingMs(nextRemaining)
    setIsRunning(false)
  }, [finish])

  const reset = useCallback(() => {
    deadlineRef.current = null
    runningRef.current = false
    remainingRef.current = safeDurationMs
    setRemainingMs(safeDurationMs)
    setIsRunning(false)
  }, [safeDurationMs])

  return { remainingMs, isRunning, start, pause, reset }
}