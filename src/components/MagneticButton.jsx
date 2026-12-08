import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useExperience } from '../context/experienceContextDef'
import { soundEngine } from '../utils/soundEngine'

export function MagneticButton({
  children,
  className = '',
  strength = 0.26,
  as = 'button',
  onClick,
  onMouseEnter,
  ...props
}) {
  const ref = useRef(null)
  const { effectiveMotion } = useExperience()

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.4 })

  const isTouch =
    typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)')?.matches

  const handleMove = (e) => {
    if (effectiveMotion === 'off' || isTouch) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    const mult = effectiveMotion === 'reduced' ? strength * 0.45 : strength
    x.set(dx * mult)
    y.set(dy * mult)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  const handleEnter = (e) => {
    soundEngine.hover()
    onMouseEnter?.(e)
  }

  const handleClick = (e) => {
    soundEngine.click()
    onClick?.(e)
  }

  const Component = as === 'a' ? motion.a : motion.button

  return (
    <Component
      ref={ref}
      style={effectiveMotion === 'off' ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseEnter={handleEnter}
      onClick={handleClick}
      className={className}
      {...props}
    >
      {children}
    </Component>
  )
}
