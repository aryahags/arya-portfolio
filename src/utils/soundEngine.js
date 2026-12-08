// Procedural Web Audio API sound synthesizer for subtle UI feedback.
// Strictly opt-in (OFF by default) and safe in environments without AudioContext.

class SoundEngine {
  constructor() {
    this.ctx = null
    this.enabled = false
  }

  setEnabled(value) {
    this.enabled = Boolean(value)
    if (this.enabled) {
      this.ensureContext()
    }
  }

  ensureContext() {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  playTone({ freq = 520, endFreq = null, duration = 0.045, type = 'sine', gain = 0.035 } = {}) {
    if (!this.enabled) return
    const ctx = this.ensureContext()
    if (!ctx) return

    try {
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const vol = ctx.createGain()

      osc.type = type
      osc.frequency.setValueAtTime(freq, now)
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration)
      }

      vol.gain.setValueAtTime(0.0001, now)
      vol.gain.exponentialRampToValueAtTime(gain, now + 0.006)
      vol.gain.exponentialRampToValueAtTime(0.0001, now + duration)

      osc.connect(vol)
      vol.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + duration + 0.01)
    } catch {
      // Ignore audio scheduling errors in restricted contexts
    }
  }

  hover() {
    this.playTone({ freq: 680, endFreq: 740, duration: 0.028, type: 'sine', gain: 0.016 })
  }

  click() {
    this.playTone({ freq: 420, endFreq: 210, duration: 0.045, type: 'triangle', gain: 0.032 })
  }

  open() {
    if (!this.enabled) return
    this.playTone({ freq: 392, endFreq: 587, duration: 0.09, type: 'sine', gain: 0.03 })
    setTimeout(() => {
      this.playTone({ freq: 587, endFreq: 784, duration: 0.1, type: 'sine', gain: 0.025 })
    }, 45)
  }

  key() {
    this.playTone({ freq: 920, endFreq: 520, duration: 0.022, type: 'square', gain: 0.012 })
  }

  unknownPulse() {
    if (!this.enabled) return
    this.playTone({ freq: 146.83, endFreq: 293.66, duration: 0.24, type: 'sawtooth', gain: 0.025 })
    setTimeout(() => {
      this.playTone({ freq: 440, endFreq: 880, duration: 0.18, type: 'sine', gain: 0.025 })
    }, 90)
  }
}

export const soundEngine = new SoundEngine()
