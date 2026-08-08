import { useRef, useState } from 'react'
import { m } from 'framer-motion'
import { ArrowRight, Plus } from 'lucide-react'
import FadeInView from '@/components/motion/FadeInView'
import useGlassPointer from '@/components/motion/useGlassPointer'

const EASE = [0.22, 1, 0.36, 1]

/* One ramp for all six cards. Three-up, a card is ~455px wide and splits into
   a ~190px copy column and a ~190px artwork column; as a mobile carousel slide
   it is ~285px and stacks. Every step is a vw ramp with a floor: the ramp
   governs on desktop, the floor takes over on the phone where the cards are
   physically wider but the screen is not.

   The panel interiors (micro, action) stay on the old scale — the artwork
   column is the same width three-up as the whole card was six-up. */
const TYPE = {
  number: 'clamp(11px, 0.78vw, 13px)',
  title: 'clamp(20px, 1.5vw, 26px)',
  body: 'clamp(13px, 0.87vw, 15px)',
  action: 'clamp(11.5px, 0.76vw, 13px)',
  micro: 'clamp(9.5px, 0.63vw, 11px)',
}

const PAD = 'clamp(16px, 1.5vw, 26px)'
const HAIRLINE = 'rgba(26, 26, 26, 0.09)'

const wardrobe = Array.from(
  { length: 11 },
  (_, i) => `/images/solution-wardrobe-${String(i + 1).padStart(2, '0')}.webp`
)

/* Every pack ships on its own faintly different parchment ground (#f5f2ec
   through #faf0e8), so no single tile colour sits seamlessly behind all of
   them. The images therefore fill their tiles edge to edge and the ground you
   see is always the one baked into the asset. */
function Thumb({ src, className = '', radius = 7 }) {
  return (
    <div className={`overflow-hidden ${className}`} style={{ borderRadius: radius }}>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    </div>
  )
}

/* The two footer actions on cards 02 and 03 — a label and a circled glyph on
   the far edge. Card 03's label is the longer of the two and takes the smaller
   step so it holds one line at the width six columns leave it. */
function Action({ label, icon, size = TYPE.action, tight = false }) {
  return (
    <div
      className={`mt-[7px] flex items-center justify-between rounded-[9px] bg-white/70 py-[9px] ${
        tight ? 'gap-[6px] px-[9px]' : 'gap-2 px-[11px]'
      }`}
      style={{ border: `1px solid ${HAIRLINE}` }}
    >
      <span className="font-sans text-charcoal" style={{ fontSize: size }}>
        {label}
      </span>
      <span
        className={`flex shrink-0 items-center justify-center rounded-full bg-white text-charcoal ${
          tight ? 'h-[19px] w-[19px]' : 'h-[22px] w-[22px]'
        }`}
        style={{ border: `1px solid ${HAIRLINE}` }}
      >
        {icon}
      </span>
    </div>
  )
}

/* ── The six visuals ─────────────────────────────────────────────────────
   Each fills the full height of the card's artwork column, so the six cards
   share a common frame however deep their copy runs. Anything that reads as a
   footer — the two action pills, the coaching link — is pushed to the bottom
   edge with mt-auto rather than following the artwork in the flow. */

function Capture() {
  /* Fills the column three-up, where the row has a resolved height; stacked,
     there is no height to fill so it falls back to a 2:3 frame. Either way the
     crop it takes off the sides stays clear of the gallery and focus glyphs
     baked into the shot at 13% and 87%. */
  return (
    <Thumb
      src="/images/solution-capture.webp"
      className="aspect-[2/3] w-full lg:aspect-auto lg:h-full"
      radius={9}
    />
  )
}

function Matches() {
  return (
    <div className="flex h-full flex-col">
      <div className="grid grid-cols-2 gap-[6px]">
        {['jacket', 'tee', 'trousers', 'loafer'].map((piece) => (
          <Thumb key={piece} src={`/images/solution-match-${piece}.webp`} className="aspect-square" />
        ))}
      </div>
      <div className="mt-auto">
        <Action label="View matches" icon={<ArrowRight size={11} strokeWidth={1.8} />} />
      </div>
    </div>
  )
}

function Wardrobe() {
  return (
    <div className="flex h-full flex-col">
      {/* 11 garments cut out of the supplied wardrobe pack, plus the remainder
          chip — 11 shown and 16 more is the 27 the label claims. Three columns
          rather than four: twelve cells divide evenly either way, but at four
          the thumbs come out barely 40px and read as specks beside card 02's.
          This is the card that sets the row height for all six. */}
      <div className="grid grid-cols-3 gap-[5px]">
        {wardrobe.map((src) => (
          <Thumb key={src} src={src} className="aspect-square" radius={5} />
        ))}
        <div
          className="flex aspect-square items-center justify-center rounded-[5px] bg-white/60 font-sans text-charcoal/45"
          style={{ fontSize: TYPE.micro, border: `1px solid ${HAIRLINE}` }}
        >
          +16
        </div>
      </div>
      <div className="mt-auto">
        <Action
          label="27 pieces in your wardrobe"
          icon={<Plus size={10} strokeWidth={1.8} />}
          size={TYPE.micro}
          tight
        />
      </div>
    </div>
  )
}

function StyleDNA() {
  /* Contained, not cropped: the plot is a chart and loses its meaning the
     moment an axis label is cut off. Its ground is within a shade of the card,
     so the letterboxing this leaves does not read as a seam. */
  return (
    <div className="flex items-center justify-center lg:h-full">
      <img
        src="/images/solution-style-dna.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="max-h-full w-auto max-w-full object-contain"
      />
    </div>
  )
}

/* Cards 05 and 06 rebuild their panels in markup and take only the photography
   from the supplied renders. The renders are 4:3 landscape; dropped whole into
   a portrait card their type would land at two or three pixels tall. */
function Coaching() {
  return (
    <div
      className="flex h-full flex-col rounded-[11px] bg-white/55 p-[11px]"
      style={{ border: `1px solid ${HAIRLINE}` }}
    >
      <p className="font-sans text-charcoal/80" style={{ fontSize: TYPE.action }}>
        Today&rsquo;s coaching
      </p>

      <div className="mb-[11px] mt-[10px] flex items-center gap-[10px]">
        <img
          src="/images/solution-coach.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="h-[46px] w-[46px] shrink-0 rounded-full object-cover"
        />
        <p
          className="font-sans font-light text-charcoal/70"
          style={{ fontSize: TYPE.micro, lineHeight: 1.55 }}
        >
          Balance your relaxed styling with a structured outer layer. Add depth through texture.
        </p>
      </div>

      {/* mt-auto drops the link onto the panel's bottom edge; the sibling above
          carries the minimum gap for the case where there is no slack left. */}
      <div
        className="mt-auto flex items-center justify-between gap-2 pt-[10px]"
        style={{ borderTop: `1px solid ${HAIRLINE}` }}
      >
        <span className="font-sans text-charcoal" style={{ fontSize: TYPE.action }}>
          View outfit ideas
        </span>
        <span className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-white text-charcoal shadow-sm">
          <ArrowRight size={11} strokeWidth={1.8} />
        </span>
      </div>
    </div>
  )
}

function Harmony() {
  const r = 42
  const circumference = 2 * Math.PI * r

  return (
    <div className="flex h-full flex-col">
      <div
        className="flex flex-1 flex-col rounded-[11px] bg-white/55 p-[11px]"
        style={{ border: `1px solid ${HAIRLINE}` }}
      >
        <p className="font-sans text-charcoal/80" style={{ fontSize: TYPE.action }}>
          Style Harmony
        </p>

        <div className="mt-[8px] flex items-center gap-[10px]">
          <div className="relative h-[58px] w-[58px] shrink-0">
            {/* -rotate-90 starts the arc at twelve o'clock; the dash offset is
                the 13 points the score is short of 100. */}
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle cx="50" cy="50" r={r} fill="none" stroke="#EAE3D8" strokeWidth="7" />
              <circle
                cx="50"
                cy="50"
                r={r}
                fill="none"
                stroke="#A97C42"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * 0.13}
              />
            </svg>
            <span
              className="absolute inset-0 flex items-center justify-center font-display text-charcoal"
              style={{ fontSize: 'clamp(19px, 1.35vw, 23px)' }}
            >
              87
            </span>
          </div>
          <span className="font-sans font-light text-charcoal/45" style={{ fontSize: TYPE.action }}>
            /100
          </span>
        </div>

        <p
          className="mt-[10px] font-sans font-light text-charcoal/70"
          style={{ fontSize: TYPE.micro, lineHeight: 1.55 }}
        >
          Your wardrobe is coherent and true to your style.
        </p>

        <div className="mt-auto grid grid-cols-3 gap-[5px] pt-[10px]">
          {['01', '02', '03'].map((n) => (
            <Thumb key={n} src={`/images/solution-harmony-${n}.webp`} className="aspect-square" radius={5} />
          ))}
        </div>
      </div>

      <div
        className="mt-[7px] rounded-[9px] bg-white/70 px-[10px] py-[8px] text-center font-sans text-charcoal/60"
        style={{ fontSize: TYPE.micro, border: `1px solid ${HAIRLINE}` }}
      >
        Invest in less. Wear it more. Love it longer.
      </div>
    </div>
  )
}

const steps = [
  {
    number: '01',
    title: 'See something.',
    body: 'Spot a look in real life or online. We identify every piece for you.',
    Visual: Capture,
  },
  {
    number: '02',
    title: 'Shop identified pieces.',
    body: 'We find exact matches and curated alternatives across trusted retailers.',
    Visual: Matches,
  },
  {
    number: '03',
    title: 'Digitise your wardrobe.',
    body: "Add what you own and discover new outfit ideas from what's already in your closet.",
    Visual: Wardrobe,
  },
  {
    number: '04',
    title: 'Understand your style.',
    body: 'We analyse your taste and build your Style DNA to guide better choices.',
    Visual: StyleDNA,
  },
  {
    number: '05',
    title: 'Get coaching.',
    body: 'Personal guidance and outfit ideas tailored to you and your lifestyle.',
    Visual: Coaching,
  },
  {
    number: '06',
    title: 'Build a style that lasts.',
    body: 'Make better choices. Shop less randomly. Build a wardrobe that actually feels like you — over time.',
    Visual: Harmony,
  },
]

function StepCard({ step, index, className = '', animated = false }) {
  const glass = useGlassPointer()
  const { Visual } = step

  const motionProps = animated
    ? {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.6, ease: EASE, delay: index * 0.08 },
      }
    : {}

  return (
    <m.article
      ref={glass.ref}
      onPointerMove={glass.onPointerMove}
      className={`solution-card relative flex flex-col overflow-hidden rounded-[14px] ${className}`}
      /* The lift is framer's, not CSS: on the desktop cards the entrance
         animation already owns this element's transform. */
      whileHover={{ y: -6, transition: { duration: 0.5, ease: EASE } }}
      {...motionProps}
    >
      {/* ── Liquid glass, three passes: the blurred pane, the specular
          highlight riding it, and the bevel that closes the pane's edge.
          See .solution-card in index.css. */}
      <div aria-hidden="true" className="solution-card__layer solution-card__lens" />
      <div aria-hidden="true" className="solution-card__layer solution-card__sheen" />
      <div aria-hidden="true" className="solution-card__layer solution-card__rim" />

      {/* Two columns from lg up — copy left, artwork right. Below that the card
          is a carousel slide barely wider than one of those columns, so it
          stacks and the artwork follows the copy. */}
      <div
        className="relative flex h-full flex-col lg:grid lg:h-full lg:grid-cols-2 lg:items-stretch"
        style={{ padding: PAD, gap: 'clamp(14px, 1.35vw, 24px)' }}
      >
        <div className="flex flex-col">
          <p
            className="font-sans font-medium text-gold"
            style={{ fontSize: TYPE.number, letterSpacing: '0.04em' }}
          >
            {step.number}
          </p>

          <h3
            className="font-display text-charcoal"
            style={{
              fontSize: TYPE.title,
              lineHeight: 1.14,
              marginTop: 'clamp(10px, 0.9vw, 16px)',
            }}
          >
            {step.title}
          </h3>

          <p
            className="font-sans font-light text-charcoal/70"
            style={{
              fontSize: TYPE.body,
              lineHeight: 1.62,
              marginTop: 'clamp(9px, 0.75vw, 14px)',
            }}
          >
            {step.body}
          </p>
        </div>

        {/* min-h-0 stops the artwork column from being sized by its own content
            in the stacked case, which is what lets the images fill the card
            three-up without forcing every row taller. */}
        <div className="min-h-0 lg:h-full">
          <Visual />
        </div>
      </div>
    </m.article>
  )
}

export default function Solution() {
  const [active, setActive] = useState(0)
  const scrollRef = useRef(null)

  const GAP = 16 // matches gap-4 on the mobile strip

  function handleScroll() {
    const el = scrollRef.current
    if (!el || !el.children[0]) return
    const pitch = el.children[0].offsetWidth + GAP
    const i = Math.round(el.scrollLeft / pitch)
    setActive(Math.max(0, Math.min(i, steps.length - 1)))
  }

  function goTo(i) {
    const el = scrollRef.current
    if (!el || !el.children[0]) return
    const pitch = el.children[0].offsetWidth + GAP
    el.scrollTo({ left: i * pitch, behavior: 'smooth' })
    setActive(i)
  }

  return (
    <section
      id="solution"
      className="py-16 lg:py-section px-[8vw]"
      style={{ background: '#F5F2EF' }}
      aria-labelledby="solution-heading"
    >
      <FadeInView className="text-center">
        <p
          className="font-sans font-medium uppercase tracking-editorial text-gold"
          style={{ fontSize: 'clamp(11px, 0.78vw, 13px)' }}
        >
          The Solution
        </p>

        {/* .gold-shimmer is the same mark the Problem headline above uses on
            "The experience isn't." — the two sections are one argument. */}
        {/* The eyebrow above and this headline carry the Problem section's
            ramp exactly — clamp(11px, 0.78vw, 13px) and clamp(34px, 4vw, 66px)
            — so the two halves of the argument are set at one weight.

            At that size the sentence is wider than the measure and breaks;
            text-balance is what keeps the two lines even instead of dropping a
            word or two onto the second. */}
        <h2
          id="solution-heading"
          className="mx-auto text-balance font-display leading-[1.15] text-charcoal"
          style={{
            fontSize: 'clamp(34px, 4vw, 66px)',
            marginTop: 'clamp(16px, 2.45vw, 41px)',
            maxWidth: '17em',
          }}
        >
          Soho Observer connects <span className="gold-shimmer">every part</span> of your style.
        </h2>
      </FadeInView>

      {/* ── Desktop: three columns, two rows ──
          Two-up between lg and xl. Three 340px cards fit at 1280, but at 1024
          they come out 274px, and once the artwork column takes half of that
          the coaching copy is down to two words a line.

          gridAutoRows is `1fr` rather than Tailwind's auto-rows-fr, which
          compiles to minmax(0, 1fr) and would let a row shrink under its own
          content. Bare 1fr is minmax(auto, 1fr): every row comes out equal and
          none of them can clip. */}
      <div
        className="mt-[clamp(34px,3.2vw,54px)] hidden grid-cols-2 items-stretch lg:grid xl:grid-cols-3"
        style={{ gap: 'clamp(12px, 1.35vw, 24px)', gridAutoRows: '1fr' }}
      >
        {steps.map((step, i) => (
          <StepCard key={step.number} step={step} index={i} animated />
        ))}
      </div>

      {/* ── Mobile: one card at a time, swiped ──
          px matches (100vw - 74vw) / 2 so a slide sits centred when it snaps,
          and the negative margin lets the strip bleed past the section gutter.
          relative z-10 keeps it above the .page-grid rules. */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="relative z-10 -mx-[8vw] mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scrollbar-hide px-[13vw] pb-6 lg:hidden"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {steps.map((step, i) => (
          <StepCard
            key={step.number}
            step={step}
            index={i}
            className="w-[74vw] shrink-0 snap-center"
          />
        ))}
      </div>

      <div className="flex justify-center gap-2 lg:hidden">
        {steps.map((step, i) => (
          <button
            key={step.number}
            onClick={() => goTo(i)}
            aria-label={`Go to step ${i + 1}`}
            className="p-1 focus:outline-none"
          >
            <span
              className="block rounded-full transition-all duration-300"
              style={{
                width: i === active ? 20 : 6,
                height: 6,
                background: i === active ? '#BE9351' : '#D9C698',
              }}
            />
          </button>
        ))}
      </div>
    </section>
  )
}
