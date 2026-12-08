import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useExperience } from '../context/experienceContextDef'

export function CustomCursor() {
  const { effectiveMotion, unknownMode } = useExperience()
  const [finePointer] = useState(() => {
    if (typeof window === 'undefined') return false
    return Boolean(window.matchMedia?.('(pointer: fine)')?.matches)
  })

  const [hovered, setHovered] = useState(false)
  const [cursorLabel, setCursorLabel] = useState('')
  const [visible, setVisible] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const smoothX = useSpring(cursorX, { stiffness: 480, damping: 34, mass: 0.35 })
  const smoothY = useSpring(cursorY, { stiffness: 480, damping: 34, mass: 0.35 })

  const enabled = finePointer && effectiveMotion !== 'off'

  useEffect(() => {
    if (!enabled) return

    const onMove = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      setVisible(true)
    }

    const onMouseOver = (e) => {
      const labeled = e.target?.closest?.('[data-cursor]')
      const label = labeled?.getAttribute?.('data-cursor') || ''
      setCursorLabel(label)
      const interactive = e.target?.closest?.('a, button, input, textarea, select, [role="button"]')
      setHovered(Boolean(interactive || label))
    }

    const onLeave = () => setVisible(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onMouseOver, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [cursorX, cursorY, enabled])

  if (!enabled || !visible) return null

  const hasLabel = Boolean(cursorLabel)

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: hasLabel ? 'auto' : hovered ? 36 : 11,
        height: hasLabel ? 28 : hovered ? 36 : 11,
        paddingLeft: hasLabel ? 10 : 0,
        paddingRight: hasLabel ? 10 : 0,
        backgroundColor: hasLabel
          ? unknownMode
            ? '#38BDF8'
            : '#FF5733'
          : hovered
            ? unknownMode
              ? 'rgba(56, 189, 248, 0.16)'
              : 'rgba(255, 87, 51, 0.15)'
            : unknownMode
              ? '#38BDF8'
              : 'rgba(255, 87, 51, 0.92)',
        borderColor: hovered ? (unknownMode ? '#38BDF8' : '#FF5733') : 'transparent',
      }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      className="pointer-events-none fixed top-0 left-0 z-[60] rounded-full border flex items-center justify-center shadow-sm"
    >
      {hasLabel && (
        <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-white whitespace-nowrap">
          {cursorLabel}
        </span>
      )}
    </motion.div>
  )
}
