import { m } from 'framer-motion'
import { Fingerprint, MessageCircleMore, Sparkles } from 'lucide-react'
import FadeInView from '@/components/motion/FadeInView'
import useGlassPointer from '@/components/motion/useGlassPointer'

const EASE = [0.22, 1, 0.36, 1]

/* The card ramps are the Solution cards' own — title on font-display, body at
   ~0.87vw — because these are the same card at a third of the content. The
   eyebrow and headline are the Problem's. Nothing here is a new scale. */
const TYPE = {
  title: 'clamp(18px, 1.35vw, 24px)',
  body: 'clamp(13px, 0.87vw, 15px)',
}

const PAD = 'clamp(16px, 1.5vw, 26px)'

/* Three of the six marks aren't in lucide — a hanger, a tag carrying a check,
   and a lens with an aperture inside it (lucide's Search is a bare circle) — so
   they are drawn here on lucide's own geometry: a 24-unit box, round caps and
   joins, stroke only, taking the strokeWidth passed to every icon below. That
   shared construction is what keeps the six domes reading as one set. */
function Lens(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="10.6" cy="10.6" r="7.6" />
      <circle cx="10.6" cy="10.6" r="3.1" />
      <path d="m16.1 16.1 4.4 4.4" />
    </svg>
  )
}

function Hanger(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 8.6V7.3a2.4 2.4 0 1 1 2.4-2.4" />
      <path d="M12 8.6 4.2 15.3a1.6 1.6 0 0 0 1.05 2.81h13.5a1.6 1.6 0 0 0 1.05-2.81L12 8.6Z" />
    </svg>
  )
}

function TagCheck(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42Z" />
      {/* The hole in the tag. Stroked rather than filled so it holds the same
          weight as every other mark when strokeWidth changes. */}
      <circle cx="7.3" cy="7.3" r="1.05" />
      <path d="m9.4 13.9 2.2 2.2 4.6-4.6" />
    </svg>
  )
}

const outcomes = [
  {
    title: 'Find it faster.',
    body: 'Identify the pieces that catch your eye.',
    Icon: Lens,
  },
  {
    title: 'Buy with certainty.',
    body: 'Choose what fits your taste and wardrobe.',
    Icon: TagCheck,
  },
  {
    title: 'Wear more.',
    body: 'Create more from what you already own.',
    Icon: Hanger,
  },
  {
    title: 'Know your style.',
    body: 'Understand your taste and where it is going.',
    Icon: Fingerprint,
  },
  {
    title: 'Dress with confidence.',
    body: 'Get personal direction when you need it.',
    Icon: MessageCircleMore,
  },
  {
    title: 'Build with purpose.',
    body: 'Develop a coherent wardrobe over time.',
    Icon: Sparkles,
  },
]

function OutcomeCard({ outcome, index }) {
  const glass = useGlassPointer()
  const { Icon } = outcome

  return (
    <m.article
      ref={glass.ref}
      onPointerMove={glass.onPointerMove}
      /* Same card as The Solution's steps — .solution-card, the same three
         glass passes, the same rounding — carrying a dome instead of an
         artwork panel. */
      className="solution-card result-item relative flex flex-col overflow-hidden rounded-[14px]"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      /* The lift is framer's, not CSS: the entrance animation already owns this
         element's transform. Its own transition, or the stagger delay below
         would land on the hover too. */
      whileHover={{ y: -6, transition: { duration: 0.5, ease: EASE } }}
      transition={{ duration: 0.6, ease: EASE, delay: index * 0.08 }}
    >
      <div aria-hidden="true" className="solution-card__layer solution-card__lens" />
      <div aria-hidden="true" className="solution-card__layer solution-card__sheen" />
      <div aria-hidden="true" className="solution-card__layer solution-card__rim" />

      <div
        /* justify-center because the rows are 1fr: a card whose copy runs one
           line shorter than its neighbour's would otherwise sit high in an
           equal-height box, and six domes on six different baselines is the
           first thing the eye picks up in a grid this regular. */
        className="relative flex h-full flex-col items-center justify-center text-center"
        style={{ padding: PAD }}
      >
        <div
          className="result-dome grid place-items-center"
          style={{ width: 'clamp(62px, 4.7vw, 82px)', aspectRatio: '1' }}
        >
          <Icon
            aria-hidden="true"
            strokeWidth={1.35}
            style={{ width: '46%', height: '46%', color: '#B08B4E' }}
          />
        </div>

        <h3
          className="font-display text-charcoal"
          style={{
            fontSize: TYPE.title,
            lineHeight: 1.14,
            marginTop: 'clamp(14px, 1.15vw, 20px)',
          }}
        >
          {outcome.title}
        </h3>

        <p
          className="font-sans font-light text-charcoal/70"
          style={{
            fontSize: TYPE.body,
            lineHeight: 1.62,
            marginTop: 'clamp(8px, 0.7vw, 13px)',
            maxWidth: '19em',
          }}
        >
          {outcome.body}
        </p>
      </div>
    </m.article>
  )
}

export default function Result() {
  return (
    <section
      id="result"
      className="relative px-[8vw] py-16 lg:py-section"
      style={{ background: '#F5F2EF' }}
      aria-labelledby="result-heading"
    >
      {/* The Problem's rule, on the same column break and the same arithmetic:
          8vw gutter + 39.2% of the 84vw content column. The two sections
          bookend the argument, so they are built on one composition. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 hidden w-px lg:block"
        style={{ left: '40.93vw', background: 'rgba(26, 26, 26, 0.09)' }}
      />

      <div className="grid items-center gap-y-14 lg:grid-cols-[39.2fr_60.8fr] lg:gap-y-0">
        {/* ── Claim ── */}
        <FadeInView className="lg:pr-[3.5vw]">
          <p
            className="font-sans font-medium uppercase tracking-editorial text-gold"
            style={{ fontSize: 'clamp(11px, 0.78vw, 13px)' }}
          >
            The Result
          </p>

          {/* The third line carries this section's gold-shimmer, the way "The
              experience isn't." carries the Problem's and "every part" the
              Solution's — one gold phrase per headline, and here it is the
              payoff the other two were building to. */}
          <h2
            id="result-heading"
            className="font-display leading-[1.15] text-charcoal"
            style={{
              fontSize: 'clamp(34px, 4vw, 66px)',
              marginTop: 'clamp(16px, 2.45vw, 41px)',
            }}
          >
            Less uncertainty.
            <br />
            More direction.
            <br />
            <span className="gold-shimmer italic">A style that lasts.</span>
          </h2>
        </FadeInView>

        {/* ── Outcomes ──
            The Problem's evidence column exactly: same gap, same inset off the
            rule and off the right gutter. Three-up only from xl, where a card
            is still wide enough for its title to hold one line — the same
            place The Solution's grid opens out. */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-[1.3vw] lg:pl-[3vw] lg:pr-[2.5vw] xl:grid-cols-3"
          style={{ gridAutoRows: '1fr' }}
        >
          {outcomes.map((outcome, i) => (
            <OutcomeCard key={outcome.title} outcome={outcome} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
