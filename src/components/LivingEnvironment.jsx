import { useEffect, useRef } from 'react'
import { useExperience } from '../context/experienceContextDef'

export function LivingEnvironment() {
  const canvasRef = useRef(null)
  const { activeSection, isDark, unknownMode, effectiveMotion } = useExperience()

  const stateRef = useRef({
    activeSection,
    isDark,
    unknownMode,
    effectiveMotion,
  })

  useEffect(() => {
    stateRef.current = { activeSection, isDark, unknownMode, effectiveMotion }
  }, [activeSection, isDark, unknownMode, effectiveMotion])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let isMobile = width < 768
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      isMobile = width < 768
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const particleTotal = isMobile ? 22 : 46
    const particles = Array.from({ length: particleTotal }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: 1.2 + (i % 3) * 0.7,
      phase: Math.random() * Math.PI * 2,
    }))

    const pointer = { x: width * 0.5, y: height * 0.35, tx: width * 0.5, ty: height * 0.35, active: false }
    const onPointerMove = (e) => {
      pointer.tx = e.clientX
      pointer.ty = e.clientY
      pointer.active = true
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('resize', resize, { passive: true })

    let rafId = 0
    let startTime = performance.now()

    const renderFrame = (now) => {
      const { activeSection: sec, isDark: dark, unknownMode: unknown, effectiveMotion: motion } =
        stateRef.current

      const t = (now - startTime) * 0.001
      const speedScale = motion === 'reduced' ? 0.35 : motion === 'off' ? 0 : 1

      pointer.x += (pointer.tx - pointer.x) * 0.07
      pointer.y += (pointer.ty - pointer.y) * 0.07

      ctx.clearRect(0, 0, width, height)

      // Palette tokens per state
      const accent = '#FF5733'
      const secondary = unknown ? '#38BDF8' : dark ? '#F3F1EC' : '#101010'
      const subtleAlpha = unknown ? 0.16 : dark ? 0.09 : 0.065

      // 1. Ambient Cursor Spotlight Glow (very subtle)
      if (!isMobile || unknown) {
        const glowRadius = unknown ? 340 : 280
        const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, glowRadius)
        grad.addColorStop(
          0,
          unknown
            ? 'rgba(56, 189, 248, 0.09)'
            : dark
              ? 'rgba(255, 92, 53, 0.07)'
              : 'rgba(255, 92, 53, 0.045)',
        )
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)')
        ctx.fillStyle = grad
        ctx.fillRect(0, 0, width, height)
      }

      // 2. Section-Evolving Generative Geometry
      ctx.save()
      if (unknown) {
        // Cybernetic perspective waves + telemetry crosshairs
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)'
        ctx.lineWidth = 1
        const rows = isMobile ? 5 : 8
        for (let r = 0; r < rows; r++) {
          const baseY = (height / (rows + 1)) * (r + 1)
          ctx.beginPath()
          for (let x = 0; x <= width; x += 48) {
            const dist = Math.hypot(x - pointer.x, baseY - pointer.y)
            const pull = Math.max(0, 1 - dist / 260) * 18
            const y = baseY + Math.sin(x * 0.008 + t * 1.4 * speedScale + r) * 8 - pull
            if (x === 0) ctx.moveTo(x, y)
            else ctx.lineTo(x, y)
          }
          ctx.stroke()
        }
      } else if (sec === 'selected-works') {
        // Geometric structural perspective grid
        const step = isMobile ? 72 : 96
        const ox = ((pointer.x - width * 0.5) / width) * 18
        const oy = ((pointer.y - height * 0.5) / height) * 18
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.045)' : 'rgba(16,16,16,0.045)'
        ctx.lineWidth = 1
        for (let x = (ox % step) - step; x < width + step; x += step) {
          ctx.beginPath()
          ctx.moveTo(x, 0)
          ctx.lineTo(x + ox * 0.4, height)
          ctx.stroke()
        }
        for (let y = (oy % step) - step; y < height + step; y += step) {
          ctx.beginPath()
          ctx.moveTo(0, y)
          ctx.lineTo(width, y + oy * 0.4)
          ctx.stroke()
        }
      } else if (sec === 'my-story') {
        // Calm ambient concentric geometry
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.05)' : 'rgba(23,23,23,0.045)'
        ctx.lineWidth = 1
        const cx = width * 0.72 + (pointer.x - width * 0.5) * 0.03
        const cy = height * 0.45 + (pointer.y - height * 0.5) * 0.03
        for (let i = 1; i <= 4; i++) {
          ctx.beginPath()
          ctx.arc(cx, cy, 90 * i + Math.sin(t * 0.7 * speedScale + i) * 6, 0, Math.PI * 2)
          ctx.stroke()
        }
      } else if (sec === 'behind-the-build') {
        // Editorial drafting matrix
        const gap = isMobile ? 52 : 64
        ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(23,23,23,0.08)'
        for (let x = gap / 2; x < width; x += gap) {
          for (let y = gap / 2; y < height; y += gap) {
            const d = Math.hypot(x - pointer.x, y - pointer.y)
            const radius = d < 160 ? 1.8 : 0.9
            ctx.fillRect(x - radius * 0.5, y - radius * 0.5, radius, radius)
          }
        }
      } else if (sec === 'experience') {
        // Chronological vertical depth markers
        ctx.strokeStyle = dark ? 'rgba(255,255,255,0.045)' : 'rgba(23,23,23,0.045)'
        const cols = isMobile ? 4 : 7
        for (let i = 1; i < cols; i++) {
          const x = (width / cols) * i
          ctx.beginPath()
          ctx.moveTo(x, 0)
          ctx.lineTo(x, height)
          ctx.stroke()
        }
      } else if (sec === 'contact') {
        // Closing orbital horizon arcs
        ctx.strokeStyle = 'rgba(255, 92, 53, 0.14)'
        ctx.lineWidth = 1
        for (let i = 0; i < 3; i++) {
          ctx.beginPath()
          ctx.ellipse(
            width * 0.5,
            height * 0.85,
            width * (0.32 + i * 0.14),
            120 + i * 55,
            0,
            Math.PI,
            Math.PI * 2,
          )
          ctx.stroke()
        }
      }
      ctx.restore()

      // 3. Animated Particle & Node Network (density/connections adapt per section)
      const connectRadius = sec === 'technology' || sec === 'experimentation' || unknown ? (isMobile ? 110 : 155) : isMobile ? 80 : 115
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        if (speedScale > 0) {
          p.x += p.vx * speedScale
          p.y += p.vy * speedScale
          if (p.x < -10) p.x = width + 10
          if (p.x > width + 10) p.x = -10
          if (p.y < -10) p.y = height + 10
          if (p.y > height + 10) p.y = -10
        }

        // Subtle cursor repulsion/attraction
        const dxMouse = pointer.x - p.x
        const dyMouse = pointer.y - p.y
        const distMouse = Math.hypot(dxMouse, dyMouse)
        if (pointer.active && distMouse < 180 && distMouse > 1) {
          const factor = (1 - distMouse / 180) * 0.25 * speedScale
          p.x -= (dxMouse / distMouse) * factor
          p.y -= (dyMouse / distMouse) * factor
        }

        const isAccentNode = i % 5 === 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = isAccentNode
          ? accent
          : unknown
            ? 'rgba(56, 189, 248, 0.55)'
            : dark
              ? 'rgba(244, 244, 240, 0.24)'
              : 'rgba(23, 23, 23, 0.2)'
        ctx.fill()

        if (sec === 'introduction' || sec === 'technology' || sec === 'selected-works' || unknown) {
          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j]
            const d = Math.hypot(p.x - q.x, p.y - q.y)
            if (d < connectRadius) {
              const alpha = (1 - d / connectRadius) * (sec === 'technology' || unknown ? subtleAlpha * 1.9 : subtleAlpha)
              ctx.beginPath()
              ctx.moveTo(p.x, p.y)
              ctx.lineTo(q.x, q.y)
              ctx.strokeStyle =
                isAccentNode && unknown
                  ? `rgba(255, 87, 51, ${alpha * 1.4})`
                  : secondary === '#101010'
                    ? `rgba(16, 16, 16, ${alpha})`
                    : secondary === '#38BDF8'
                      ? `rgba(56, 189, 248, ${alpha})`
                      : `rgba(243, 241, 236, ${alpha})`
              ctx.lineWidth = 0.8
              ctx.stroke()
            }
          }
        }
      }

      if (motion !== 'off' && !document.hidden) {
        rafId = requestAnimationFrame(renderFrame)
      }
    }

    const onVisibility = () => {
      cancelAnimationFrame(rafId)
      if (!document.hidden && stateRef.current.effectiveMotion !== 'off') {
        rafId = requestAnimationFrame(renderFrame)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    rafId = requestAnimationFrame(renderFrame)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [effectiveMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  )
}
