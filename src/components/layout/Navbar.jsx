import { useEffect, useRef, useState } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import GoldEyeLogo from '@/components/ui/GoldEyeLogo'

const EASE = [0.22, 1, 0.36, 1]

function GlowAnchor({ href, onClick, className, children }) {
  const anchorRef = useRef(null)
  const glowRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!anchorRef.current || !glowRef.current) return
    const rect = anchorRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    glowRef.current.style.background = `radial-gradient(circle 70px at ${x}px ${y}px, rgba(196,169,110,0.4) 0%, rgba(196,169,110,0.12) 55%, transparent 100%)`
    glowRef.current.style.opacity = '1'
  }

  const handleMouseLeave = () => {
    if (glowRef.current) glowRef.current.style.opacity = '0'
  }

  return (
    <a
      ref={anchorRef}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${className} overflow-hidden`}
    >
      <span
        ref={glowRef}
        aria-hidden="true"
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{ opacity: 0, transition: 'opacity 0.3s ease' }}
      />
      <span className="relative z-10">{children}</span>
    </a>
  )
}

const navLinks = [
  { label: 'Why use it', href: '#why' },
  { label: "What's Inside", href: '#features' },
  { label: 'Preview', href: '#preview' },
  { label: 'FAQ', href: '#faq' },
]

/* The at-top state is always over the black hero, so its transparent colours are
   the *dark* pill's colours at zero alpha. Framer interpolates every rgba channel,
   not just alpha: starting from transparent cream (245,242,239,0) made the bar
   pass through a pale grey wash on its way to (18,18,18,0.96) — that mid-fade
   grey over black was the flash. Matching the channels keeps the fade purely in
   alpha, so the bar simply materialises. */
const AT_TOP_DESKTOP = {
  width: '100%',
  marginTop: 0,
  borderRadius: 0,
  backgroundColor: 'rgba(18,18,18,0)',
  borderColor: 'rgba(255,255,255,0)',
  boxShadow: '0 2px 20px rgba(0,0,0,0)',
  paddingTop: 18,
  paddingBottom: 14,
  paddingLeft: 40,
  paddingRight: 40,
}

const AT_TOP_MOBILE = {
  width: '100%',
  marginTop: 0,
  borderRadius: 0,
  backgroundColor: 'rgba(18,18,18,0)',
  borderColor: 'rgba(255,255,255,0)',
  boxShadow: '0 2px 12px rgba(0,0,0,0)',
  paddingTop: 16,
  paddingBottom: 16,
  paddingLeft: 26,
  paddingRight: 26,
}

// Cream pill — past the hero section
const PILL = {
  width: '86%',
  marginTop: 8,
  borderRadius: 9999,
  backgroundColor: 'rgba(245,242,239,0.96)',
  borderColor: 'rgba(232,229,225,1)',
  boxShadow: '0 2px 20px rgba(0,0,0,0.06)',
  paddingTop: 12,
  paddingBottom: 12,
  paddingLeft: 26,
  paddingRight: 26,
}

// Dark pill — scrolled but still within the hero section
const PILL_DARK = {
  width: '86%',
  marginTop: 8,
  borderRadius: 9999,
  backgroundColor: 'rgba(18,18,18,0.96)',
  borderColor: 'rgba(255,255,255,0.1)',
  boxShadow: '0 2px 20px rgba(0,0,0,0.35)',
  paddingTop: 12,
  paddingBottom: 12,
  paddingLeft: 26,
  paddingRight: 26,
}

// Cream mobile bar — past the hero section
const SCROLLED_MOBILE = {
  width: '100%',
  marginTop: 0,
  borderRadius: 0,
  backgroundColor: 'rgba(245,242,239,0.96)',
  borderColor: 'rgba(232,229,225,1)',
  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
  paddingTop: 12,
  paddingBottom: 12,
  paddingLeft: 24,
  paddingRight: 24,
}

// Dark mobile bar — scrolled but still within the hero section
const SCROLLED_MOBILE_DARK = {
  width: '100%',
  marginTop: 0,
  borderRadius: 0,
  backgroundColor: 'rgba(18,18,18,0.96)',
  borderColor: 'rgba(255,255,255,0.1)',
  boxShadow: '0 2px 12px rgba(0,0,0,0.35)',
  paddingTop: 12,
  paddingBottom: 12,
  paddingLeft: 24,
  paddingRight: 24,
}

// Hysteresis band for the condense trigger: one threshold meant a trackpad
// nudge around it could re-fire the 450ms animation over and over.
const CONDENSE_ON = 56
const CONDENSE_OFF = 24

export default function Navbar() {
  // Seeded from the live scroll position: a reload part-way down the page used to
  // paint the full-width bar for a frame and then animate into the pill.
  const [scrolled, setScrolled] = useState(
    () => typeof window !== 'undefined' && window.scrollY > CONDENSE_ON
  )
  const [pastHero, setPastHero] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= 1024
  )
  // 1024–1279px: the desktop nav is present but a 74%-wide bar leaves the links,
  // "Log in" and the CTA fighting for the same pixels, so the bar goes full-bleed.
  const [compact, setCompact] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 1280
  )

  useEffect(() => {
    // Colour theme switches when the viewport reaches the #why section. Measured
    // once rather than per scroll event: reading offsetTop forces a synchronous
    // layout, and doing that on every event is what made the bar stutter while
    // it was mid-animation.
    let heroBottom = window.innerHeight
    let queued = false

    const measure = () => {
      const why = document.getElementById('why')
      heroBottom = why ? why.offsetTop - 60 : window.innerHeight
    }

    const update = () => {
      queued = false
      const y = window.scrollY
      setScrolled(prev => (prev ? y > CONDENSE_OFF : y > CONDENSE_ON))
      setPastHero(prev => (prev ? y >= heroBottom - 48 : y >= heroBottom))
    }

    const onScroll = () => {
      if (queued) return
      queued = true
      requestAnimationFrame(update)
    }

    measure()
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
    }
  }, [])

  useEffect(() => {
    const onResize = () => {
      setIsDesktop(window.innerWidth >= 1024)
      setCompact(window.innerWidth < 1280)
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const close = () => setMenuOpen(false)
    window.addEventListener('scroll', close, { passive: true, once: true })
    return () => window.removeEventListener('scroll', close)
  }, [menuOpen])

  const solidActive = scrolled || menuOpen
  const pillActive = isDesktop && solidActive

  // true while the navbar is still over the dark hero background
  const onDark = !pastHero

  const baseDesktopStyle = pillActive ? (pastHero ? PILL : PILL_DARK) : AT_TOP_DESKTOP
  const desktopStyle = compact
    ? { ...baseDesktopStyle, width: pillActive ? '95%' : '94%', paddingLeft: pillActive ? 22 : 30, paddingRight: pillActive ? 22 : 30 }
    : baseDesktopStyle
  const mobileStyle  = solidActive ? (pastHero ? SCROLLED_MOBILE : SCROLLED_MOBILE_DARK) : AT_TOP_MOBILE

  return (
    <>
      {/* Outer wrapper: full-width fixed, centers the pill */}
      <div className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center pointer-events-none">

        {/* Inner pill: the actual navbar */}
        <m.header
          className="pointer-events-auto flex items-center justify-between w-full"
          style={{ border: '1px solid transparent' }}
          animate={isDesktop ? desktopStyle : mobileStyle}
          /* Geometry eases over 450ms; the colour channels run at 300ms to stay in
             step with the Tailwind `duration-300` colour transitions on the links,
             logo and hamburger. When they ran at different speeds the theme swap
             put parchment text on a half-lit cream bar for a beat, which read as
             a flicker. */
          transition={{
            duration: 0.45,
            ease: EASE,
            backgroundColor: { duration: 0.3, ease: 'easeOut' },
            borderColor: { duration: 0.3, ease: 'easeOut' },
            boxShadow: { duration: 0.3, ease: 'easeOut' },
          }}
        >
          <a
            href="#top"
            className="relative z-10 block h-[28px] w-[112px] shrink-0"
            aria-label="Soho Observer home"
          >
            <GoldEyeLogo
              size={20}
              className={`transition-opacity duration-300 ${onDark ? 'opacity-90' : 'opacity-100'}`}
            />
          </a>

          {/* Desktop nav links */}
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-5 lg:flex xl:gap-6">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className={`font-sans text-[12px] xl:text-[13px] transition-colors duration-300 whitespace-nowrap ${
                  onDark ? 'text-parchment/85 hover:text-gold' : 'text-gray-warm hover:text-gold'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="ml-auto hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
            <button
              onClick={() => {
                window.dispatchEvent(new CustomEvent('soho:switch-to-login'))
                document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="font-sans text-[12px] xl:text-[13px] text-gray-warm hover:text-gold transition-colors duration-300 whitespace-nowrap"
            >
              Log in
            </button>
          <div className="relative">
            <m.div
              className="absolute -inset-3 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at 50% 50%, rgba(196,169,110,0.55) 0%, rgba(196,169,110,0.24) 45%, transparent 68%)',
                filter: 'blur(16px)',
              }}
              animate={{ opacity: [0.5, 0.88, 0.5], scale: [1, 1.05, 1] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <m.div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{ boxShadow: '0 0 9px 2px rgba(196,169,110,0.48), 0 0 20px 5px rgba(196,169,110,0.18)' }}
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            />
            <div
              className="relative rounded-full overflow-hidden"
              style={{ padding: '2px', background: 'rgba(196,169,110,0.38)' }}
            >
              <div className="magic-trace absolute inset-0 pointer-events-none" aria-hidden="true" />
              <GlowAnchor
                href="#waitlist"
                onClick={() => window.dispatchEvent(new CustomEvent('soho:switch-to-join'))}
                className="relative z-10 inline-flex font-sans text-[11px] font-medium rounded-full px-4 py-2 whitespace-nowrap bg-charcoal text-parchment"
              >
                Join the Waitlist
              </GlowAnchor>
            </div>
          </div>
          </div>

          {/* Mobile hamburger */}
          <button
            className="ml-auto lg:hidden flex flex-col justify-center gap-[5px] p-1 focus:outline-none"
            onClick={() => setMenuOpen(o => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <m.span
              className={`block h-px ${solidActive && !onDark ? 'bg-charcoal' : 'bg-parchment'}`}
              style={{ width: 22 }}
              animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.28, ease: EASE }}
            />
            <m.span
              className={`block h-px ${solidActive && !onDark ? 'bg-charcoal' : 'bg-parchment'}`}
              style={{ width: 22 }}
              animate={menuOpen ? { opacity: 0, x: -4 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
            />
            <m.span
              className={`block h-px ${solidActive && !onDark ? 'bg-charcoal' : 'bg-parchment'}`}
              style={{ width: 22 }}
              animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.28, ease: EASE }}
            />
          </button>
        </m.header>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <m.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE }}
              className={`pointer-events-auto lg:hidden backdrop-blur-sm px-8 pt-6 pb-8 flex flex-col items-center ${
                onDark ? 'bg-charcoal/97' : 'bg-parchment/97'
              }`}
              style={{
                width: '100%',
                borderRadius: 0,
                borderTop: onDark
                  ? '1px solid rgba(255,255,255,0.1)'
                  : '1px solid rgba(232,229,225,0.6)',
                boxShadow: '0 8px 24px rgba(0,0,0,0.07)',
              }}
            >
              {navLinks.map(({ label, href }, i) => (
                <m.a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className={`font-sans text-sm transition-colors duration-300 py-4 border-b last:border-0 w-full text-center hover:text-gold ${
                    onDark
                      ? 'text-parchment/85 border-white/10'
                      : 'text-gray-warm border-card/60'
                  }`}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: EASE, delay: i * 0.05 }}
                >
                  {label}
                </m.a>
              ))}

              {/* Magic trace CTA */}
              <m.div
                className="relative mt-6 w-full max-w-xs"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE, delay: navLinks.length * 0.05 }}
              >
                <m.div
                  className="absolute -inset-3 rounded-full pointer-events-none"
                  style={{
                    background: 'radial-gradient(ellipse at 50% 50%, rgba(196,169,110,0.55) 0%, rgba(196,169,110,0.24) 45%, transparent 68%)',
                    filter: 'blur(16px)',
                  }}
                  animate={{ opacity: [0.5, 0.88, 0.5], scale: [1, 1.05, 1] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                />
                <m.div
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{ boxShadow: '0 0 9px 2px rgba(196,169,110,0.48), 0 0 20px 5px rgba(196,169,110,0.18)' }}
                  animate={{ opacity: [0.55, 1, 0.55] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                />
                <div
                  className="relative rounded-full overflow-hidden"
                  style={{ padding: '2px', background: 'rgba(196,169,110,0.38)' }}
                >
                  <div className="magic-trace absolute inset-0 pointer-events-none" aria-hidden="true" />
                  <GlowAnchor
                    href="#waitlist"
                    onClick={() => {
                      setMenuOpen(false)
                      window.dispatchEvent(new CustomEvent('soho:switch-to-join'))
                    }}
                    className="relative z-10 block font-sans text-xs font-medium rounded-full px-7 py-3.5 text-center bg-charcoal text-parchment"
                  >
                    Join the Waitlist
                  </GlowAnchor>
                </div>
              </m.div>

              <m.button
                onClick={() => {
                  setMenuOpen(false)
                  window.dispatchEvent(new CustomEvent('soho:switch-to-login'))
                  document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className={`mt-3 font-sans text-sm hover:text-gold transition-colors duration-300 text-center py-2 ${
                  onDark ? 'text-parchment' : 'text-charcoal'
                }`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE, delay: (navLinks.length + 1) * 0.05 }}
              >
                Already on the list? Log in
              </m.button>
            </m.nav>
          )}
        </AnimatePresence>
      </div>

      {/* Backdrop for mobile — outside pointer-events-none wrapper */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ top: 58 }}
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  )
}
