let audioContext

function getAudioContext() {
  if (typeof window === 'undefined') return null
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext
  if (!AudioContextConstructor) return null
  audioContext ??= new AudioContextConstructor()
  return audioContext
}

export async function prepareTimerSound() {
  const context = getAudioContext()
  if (!context) return false
  if (context.state !== 'running') await context.resume()
  return context.state === 'running'
}

export async function playTimerSound() {
  const ready = await prepareTimerSound()
  if (!ready) return false

  const context = getAudioContext()
  const frequencies = [880, 660, 880]
  frequencies.forEach((frequency, index) => {
    const startAt = context.currentTime + index * 0.24
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = 'sine'
    oscillator.frequency.value = frequency
    gain.gain.setValueAtTime(0.0001, startAt)
    gain.gain.exponentialRampToValueAtTime(0.18, startAt + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.2)
    oscillator.connect(gain)
    gain.connect(context.destination)
    oscillator.start(startAt)
    oscillator.stop(startAt + 0.21)
  })
  return true
}