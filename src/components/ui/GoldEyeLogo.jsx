import { m } from 'framer-motion'

const LOGO_SPARKLES = [
  { left: '2%', top: '-18%', delay: 0, size: 6 },
  { left: '98%', top: '-12%', delay: 1.4, size: 4 },
  { left: '92%', top: '72%', delay: 2.8, size: 5 },
]

export default function GoldEyeLogo({ size = 20, className = '', restrained = false }) {
  const width = size * 5.6
  const height = width * (344 / 1362)

  return (
    <div
      className={`relative shrink-0 ${className}`}
      style={{ width, height }}
      role="img"
      aria-label="Soho Observer"
    >
      {!restrained && (
        <m.div
          className="absolute inset-[-25%] pointer-events-none rounded-full"
          style={{
            background: 'radial-gradient(ellipse, rgba(196,169,110,0.5) 0%, rgba(196,169,110,0.16) 42%, transparent 72%)',
            filter: 'blur(10px)',
          }}
          animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.06, 1] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        />
      )}

      <span className={`${restrained ? 'gold-logo-static' : 'gold-logo-shimmer'} absolute inset-0`} aria-hidden="true" />

      {!restrained && LOGO_SPARKLES.map((sparkle, index) => (
        <m.span
          key={index}
          className="absolute pointer-events-none select-none leading-none"
          style={{
            left: sparkle.left,
            top: sparkle.top,
            fontSize: sparkle.size,
            color: '#C4A96E',
          }}
          animate={{ opacity: [0, 1, 0], scale: [0.2, 1, 0.2] }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: sparkle.delay,
          }}
          aria-hidden="true"
        >
          ✦
        </m.span>
      ))}
    </div>
  )
}
