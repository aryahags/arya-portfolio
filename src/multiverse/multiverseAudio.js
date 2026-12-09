// Optional cinematic audio for the multiverse layer.
// Silent by default, gesture-gated, and always disposed when the layer closes.

class MultiverseAudio {
  constructor() {
    this.ctx = null
    this.master = null
    this.ambient = []
    this.enabled = false
    this.volume = 0.32
  }

  ensure() {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return null
      this.ctx = new AudioCtx()
      this.master = this.ctx.createGain()
      this.master.gain.value = 0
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
      this.startAmbient()
    } else {
      this.stopAmbient()
    }
  }

  setVolume(value) {
    this.volume = Math.max(0, Math.min(1, value))
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.volume * 0.55, this.ctx.currentTime, 0.08)
    }
  }

  tone({ freq = 220, endFreq = null, duration = 0.12, type = 'sine', gain = 0.08, when = 0 }) {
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
        osc.frequency.exponentialRampToValueAtTime(Math.max(18, endFreq), start + duration)
      }
      env.gain.setValueAtTime(0.0001, start)
      env.gain.exponentialRampToValueAtTime(gain, start + 0.01)
      env.gain.exponentialRampToValueAtTime(0.0001, start + duration)
      osc.connect(env)
      env.connect(this.master)
      osc.start(start)
      osc.stop(start + duration + 0.02)
    } catch {
      // Ignore restricted audio contexts.
    }
  }

  startAmbient() {
    if (!this.enabled) return
    const ctx = this.ensure()
    if (!ctx || !this.master || this.ambient.length) return

    try {
      const bus = ctx.createGain()
      bus.gain.setValueAtTime(0.0001, ctx.currentTime)
      bus.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 2.4)
      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.value = 520
      bus.connect(filter)
      filter.connect(this.master)

      const low = ctx.createOscillator()
      low.type = 'sine'
      low.frequency.value = 55
      const lowGain = ctx.createGain()
      lowGain.gain.value = 0.55
      low.connect(lowGain)
      lowGain.connect(bus)

      const fifth = ctx.createOscillator()
      fifth.type = 'triangle'
      fifth.frequency.value = 82.5
      fifth.detune.value = 4
      const fifthGain = ctx.createGain()
      fifthGain.gain.value = 0.18
      fifth.connect(fifthGain)
      fifthGain.connect(bus)

      // Two seconds of filtered noise as an atmospheric bed.
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < data.length; i += 1) {
        data[i] = (Math.random() * 2 - 1) * 0.35
      }
      const noise = ctx.createBufferSource()
      noise.buffer = buffer
      noise.loop = true
      const noiseFilter = ctx.createBiquadFilter()
      noiseFilter.type = 'bandpass'
      noiseFilter.frequency.value = 320
      noiseFilter.Q.value = 0.7
      const noiseGain = ctx.createGain()
      noiseGain.gain.value = 0.08
      noise.connect(noiseFilter)
      noiseFilter.connect(noiseGain)
      noiseGain.connect(bus)

      low.start()
      fifth.start()
      noise.start()

      this.ambient = [bus, low, lowGain, fifth, fifthGain, noise, noiseFilter, noiseGain]
      this.setVolume(this.volume)
    } catch {
      this.ambient = []
    }
  }

  stopAmbient() {
    if (!this.ctx) return
    try {
      const now = this.ctx.currentTime
      this.master?.gain.setTargetAtTime(0, now, 0.12)
      this.ambient.forEach((node) => {
        if (typeof node.stop === 'function') {
          try {
            node.stop(now + 0.5)
          } catch {
            // Already stopped.
          }
        }
        if (typeof node.disconnect === 'function') {
          setTimeout(() => node.disconnect(), 600)
        }
      })
    } catch {
      // Ignore teardown races.
    }
    this.ambient = []
  }

  select() {
    this.tone({ freq: 660, endFreq: 880, duration: 0.07, type: 'sine', gain: 0.05 })
  }

  transition() {
    this.tone({ freq: 180, endFreq: 520, duration: 0.28, type: 'triangle', gain: 0.055 })
    this.tone({ freq: 90, endFreq: 240, duration: 0.4, type: 'sine', gain: 0.06, when: 0.04 })
  }

  portal() {
    this.tone({ freq: 70, endFreq: 640, duration: 1.5, type: 'sawtooth', gain: 0.045 })
    this.tone({ freq: 220, endFreq: 1320, duration: 1.2, type: 'sine', gain: 0.04, when: 0.15 })
  }

  anomaly() {
    this.tone({ freq: 120, endFreq: 48, duration: 0.7, type: 'square', gain: 0.035 })
    this.tone({ freq: 610, endFreq: 210, duration: 0.5, type: 'sawtooth', gain: 0.03, when: 0.2 })
  }

  finish() {
    this.tone({ freq: 392, endFreq: 392, duration: 0.4, type: 'sine', gain: 0.04 })
    this.tone({ freq: 587, endFreq: 587, duration: 0.5, type: 'sine', gain: 0.035, when: 0.12 })
    this.tone({ freq: 784, endFreq: 784, duration: 0.7, type: 'sine', gain: 0.03, when: 0.24 })
  }

  dispose() {
    this.enabled = false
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

export const multiverseAudio = new MultiverseAudio()
