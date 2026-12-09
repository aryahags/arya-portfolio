import { motion } from 'framer-motion'
import { useExperience } from '../context/experienceContextDef'

/**
 * Kinetic editorial text reveal.
 * Splits copy into masked words that rise into place as the block enters view.
 * Segments allow per-fragment styling, with optional animated suffixes
 * (accent punctuation, outlined trailing words, etc.).
 */
export function SplitText({
  segments,
  as = 'span',
  className = '',
  delay = 0,
  stagger = 0.045,
  once = true,
  amount = 0.3,
}) {
  const { effectiveMotion } = useExperience()
  const reduced = effectiveMotion === 'off'
  const MotionTag = motion[as] || motion.span

  const label = segments
    .map((segment) => `${segment.text}${segment.suffix || ''}`)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()

  if (reduced) {
    return (
      <MotionTag className={className}>
        {segments.map((segment, index) => (
          <span key={`${segment.text}-${index}`} className={segment.className}>
            {segment.text}
            {segment.suffix ? (
              <span className={segment.suffixClassName}>{segment.suffix}</span>
            ) : null}
            {index < segments.length - 1 ? ' ' : ''}
          </span>
        ))}
      </MotionTag>
    )
  }

  const words = segments.flatMap((segment) => {
    const parts = segment.text.split(' ').filter(Boolean)
    return parts.map((word, index) => ({
      word,
      className: segment.className || '',
      suffix: index === parts.length - 1 ? segment.suffix : null,
      suffixClassName: segment.suffixClassName || '',
    }))
  })

  return (
    <MotionTag
      className={className}
      aria-label={label}
      initial="masked"
      whileInView="revealed"
      viewport={{ once, amount }}
    >
      {words.map(({ word, className: wordClass, suffix, suffixClassName }, index) => (
        <span key={`${word}-${index}`}>
          <span
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]"
          >
            <motion.span
              className={`inline-block ${wordClass}`}
              variants={{
                masked: { y: '115%', rotate: 2.2 },
                revealed: { y: '0%', rotate: 0 },
              }}
              transition={{
                duration: 0.78,
                delay: delay + index * stagger,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
              {suffix ? <span className={suffixClassName}>{suffix}</span> : null}
            </motion.span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </MotionTag>
  )
}
