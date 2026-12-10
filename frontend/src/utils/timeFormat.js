function splitTime(milliseconds, roundUp) {
  const safeMs = Number.isFinite(milliseconds) ? Math.max(0, milliseconds) : 0
  const totalSeconds = roundUp ? Math.ceil(safeMs / 1000) : Math.floor(safeMs / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const millis = Math.floor(safeMs % 1000)

  return { hours, minutes, seconds, millis }
}

const pad2 = (value) => String(value).padStart(2, '0')

export function formatCountdown(milliseconds) {
  const { hours, minutes, seconds } = splitTime(milliseconds, true)
  return `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`
}

export function formatStopwatch(milliseconds) {
  const { hours, minutes, seconds, millis } = splitTime(milliseconds, false)
  return `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}.${String(millis).padStart(3, '0')}`
}

export function formatClock(milliseconds, includeMilliseconds = false) {
  const { hours, minutes, seconds, millis } = splitTime(milliseconds, false)
  const value = `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`
  return includeMilliseconds ? `${value}.${String(millis).padStart(3, '0')}` : value
}