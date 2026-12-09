// Zero-asset Web Audio synthesizer for ARYA® ARCADE.
// Disabled by default and strictly gesture-gated.

class ArcadeAudio {
  constructor() {
    this.ctx = null
    this.master = null
    this.ambientNodes = []
    this.enabled = false
    this.ambientOn = false
  }

  ensure() {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext
      if (!Ctx) return null
      this.ctx = new Ctx()
      this.master = this.ctx.createGain()
      this.master.gain.value = 0.28
      this.master.connect(this.ctx.destination)
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  setEnabled(value) {
    this.enabled = Boolean(value)
    if (this.enabled) {
      this.ensure()
      if (this.ambientOn) this.startAmbient()
    } else {
      this.stopAmbient()
    }
  }

  setAmbient(value) {
    this.ambientOn = Boolean(value)
    if (this.enabled && this.ambientOn) this.startAmbient()
    else this.stopAmbient()
  }

  tone({ freq = 440, endFreq = null, duration = 0.09, type = 'triangle', gain = 0.08, when = 0 }) {
    if (!this.enabled) return
    const ctx = this.ensure()
    if (!ctx || !this.master) return
    try {
      const start = ctx.currentTime + when
      const osc = ctx.createOscillator()
      const env = ctx.createGain()
      osc.type = type
      osc.frequency.setValueAtTime(freq, start)
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(24, endFreq), start + duration)
      }
      env.gain.setValueAtTime(0.0001, start)
      env.gain.exponentialRampToValueAtTime(gain, start + 0.008)
      env.gain.exponentialRampToValueAtTime(0.0001, start + duration)
      osc.connect(env)
      env.connect(this.master)
      osc.start(start)
      osc.stop(start + duration + 0.02)
    } catch {
      // Ignore browser autoplay restrictions.
    }
  }

  startAmbient() {
    if (!this.enabled || this.ambientNodes.length) return
    const ctx = this.ensure()
    if (!ctx || !this.master) return
    try {
      const bus = ctx.createGain()
      bus.gain.setValueAtTime(0.0001, ctx.currentTime)
      bus.gain.exponentialRampToValueAtTime(0.04, ctx.currentTime + 1.2)

      const osc1 = ctx.createOscillator()
      osc1.type = 'sine'
      osc1.frequency.value = 65.41 // C2
      const osc2 = ctx.createOscillator()
      osc2.type = 'triangle'
      osc2.frequency.value = 98.0 // G2

      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.value = 340

      osc1.connect(filter)
      osc2.connect(filter)
      filter.connect(bus)
      bus.connect(this.master)

      osc1.start()
      osc2.start()
      this.ambientNodes = [bus, osc1, osc2, filter]
    } catch {
      this.ambientNodes = []
    }
  }

  stopAmbient() {
    if (!this.ctx || !this.ambientNodes.length) return
    try {
      const now = this.ctx.currentTime
      this.ambientNodes.forEach((node) => {
        if (typeof node.stop === 'function') {
          try {
            node.stop(now + 0.25)
          } catch {
            // Already stopped.
          }
        }
        if (typeof node.disconnect === 'function') {
          setTimeout(() => node.disconnect(), 300)
        }
      })
    } catch {
      // Ignore cleanup errors.
    }
    this.ambientNodes = []
  }

  click() {
    this.tone({ freq: 620, endFreq: 860, duration: 0.055, type: 'sine', gain: 0.06 })
  }

  start() {
    this.tone({ freq: 262, endFreq: 523, duration: 0.14, type: 'triangle', gain: 0.07 })
    this.tone({ freq: 392, endFreq: 784, duration: 0.18, type: 'sine', gain: 0.06, when: 0.08 })
  }

  score() {
    this.tone({ freq: 587, endFreq: 880, duration: 0.08, type: 'triangle', gain: 0.07 })
  }

  powerup() {
    this.tone({ freq: 440, endFreq: 880, duration: 0.12, type: 'sine', gain: 0.07 })
    this.tone({ freq: 660, endFreq: 1320, duration: 0.14, type: 'triangle', gain: 0.06, when: 0.06 })
  }

  hit() {
    this.tone({ freq: 180, endFreq: 72, duration: 0.16, type: 'sawtooth', gain: 0.06 })
  }

  achievement() {
    this.tone({ freq: 523.25, duration: 0.12, type: 'triangle', gain: 0.07 })
    this.tone({ freq: 659.25, duration: 0.12, type: 'triangle', gain: 0.07, when: 0.09 })
    this.tone({ freq: 783.99, duration: 0.24, type: 'sine', gain: 0.08, when: 0.18 })
  }

  gameOver() {
    this.tone({ freq: 280, endFreq: 130, duration: 0.26, type: 'sawtooth', gain: 0.06 })
    this.tone({ freq: 140, endFreq: 65, duration: 0.32, type: 'triangle', gain: 0.07, when: 0.14 })
  }

  dispose() {
    this.enabled = false
    this.ambientOn = false
    this.stopAmbient()
    try {
      this.ctx?.close()
    } catch {
      // Ignore.
    }
    this.ctx = null
    this.master = null
  }
}

export const arcadeAudio = new ArcadeAudio()
