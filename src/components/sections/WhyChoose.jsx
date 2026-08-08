import { m } from 'framer-motion'
import FadeInView from '@/components/motion/FadeInView'
import useGlassPointer from '@/components/motion/useGlassPointer'

const EASE = [0.22, 1, 0.36, 1]

/* Card internals are expressed in cqw — percentages of the card's own width —
   so the figure, the copy and the citation hold the reference proportions at
   every card size. Mixing viewport-clamped type with a fixed-ratio box is what
   let the citation collide with the copy at mid-size viewports. */
const CARD = {
  pad: 6.9,      // side and bottom padding
  figure: 21,    // the percentage figure
  figureTop: 26.5,
  body: 4.15,
  bodyGap: 3,
  bodyMeasure: 52,
  cite: 3.2,
  citeGap: 3.4,
}

/* Scrim over each photograph. Two axes, both load-bearing: the bottom lift
   carries the citation rule, the left wash carries the figure and its line of
   copy. The four assets run from near-black (the mirror) to near-white (the
   phone), and only scrimming both directions keeps white type legible across
   that range without flattening the images that are already dark. */
const SCRIM = [
  'linear-gradient(to top, rgba(12,10,9,0.64) 0%, rgba(12,10,9,0.18) 36%, rgba(12,10,9,0) 64%)',
  'linear-gradient(to right, rgba(12,10,9,0.58) 0%, rgba(12,10,9,0.26) 48%, rgba(12,10,9,0) 84%)',
].join(', ')

const stats = [
  {
    value: '87%',
    body: (
      <>
        of people see looks they love but can&rsquo;t find or identify.<sup>1</sup>
      </>
    ),
    source: '1. Google/Ipsos, 2023',
    image: '/images/problem-street-style.jpg',
  },
  {
    value: '80%',
    body: (
      <>
        of wardrobes are underused — people wear the same 20% on repeat.<sup>2</sup>
      </>
    ),
    source: '2. McKinsey & Company, 2022',
    image: '/images/problem-wardrobe.jpg',
  },
  {
    value: '73%',
    body: (
      <>
        of online fashion recommendations aren&rsquo;t relevant to your style.<sup>3</sup>
      </>
    ),
    source: '3. Accenture, 2023',
    image: '/images/problem-recommendations.jpg',
  },
  {
    value: '62%',
    body: (
      <>
        of people say good style advice is hard to access or inconsistent.<sup>4</sup>
      </>
    ),
    source: '4. Statista, 2023',
    image: '/images/problem-mirror.jpg',
  },
]

function StatCard({ stat, index }) {
  const glass = useGlassPointer()

  return (
    <m.article
      ref={glass.ref}
      onPointerMove={glass.onPointerMove}
      /* 7:6 is the reference ratio and holds from xl up. Below that the card is
         narrow enough that the copy wraps a line deeper while the type floors
         stop it scaling down with the box, so the card takes a little height
         back rather than letting the copy crowd the citation. */
      className="problem-card relative overflow-hidden rounded-[14px] aspect-[13/12] xl:aspect-[7/6]"
      /* containerType makes every cqw below resolve against this card's width.
         backgroundColor is the fallback ground: the card stays readable for the
         beat before the photograph decodes. */
      style={{ containerType: 'inline-size', backgroundColor: '#2A2520' }}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      /* The lift is framer's, not CSS: the entrance already owns this element's
         transform, and a competing CSS transition on it would fight the inline
         style motion writes. */
      /* Its own transition, or the stagger delay below would land on the hover
         too and the lift would start a third of a second after the cursor. */
      whileHover={{ y: -6, transition: { duration: 0.5, ease: EASE } }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: EASE, delay: index * 0.1 }}
    >
      <img
        src={stat.image}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="problem-card__img absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0" style={{ background: SCRIM }} />

      {/* ── Liquid glass, three passes: the blurred pane, the specular
          highlight riding it, and the bevel that closes the pane's edge.
          Above the scrim so the glass sits on the photograph, below the copy
          so the figures never blur. See .problem-card in index.css. */}
      <div aria-hidden="true" className="problem-card__layer problem-card__lens" />
      <div aria-hidden="true" className="problem-card__layer problem-card__sheen" />
      <div aria-hidden="true" className="problem-card__layer problem-card__rim" />

      <div
        className="relative h-full"
        style={{ padding: `${CARD.figureTop}cqw ${CARD.pad}cqw ${CARD.pad}cqw` }}
      >
        {/* leading below 1 crops the figure's line box to roughly its own cap
            height, so the line of copy tucks under it at the same optical gap
            whatever size the card is. */}
        <p
          className="font-display text-white"
          style={{ fontSize: `${CARD.figure}cqw`, lineHeight: 0.82 }}
        >
          {stat.value}
        </p>

        <p
          className="font-sans font-light text-white/90"
          style={{
            fontSize: `max(11px, ${CARD.body}cqw)`,
            lineHeight: 1.45,
            marginTop: `${CARD.bodyGap}cqw`,
            maxWidth: `${CARD.bodyMeasure}cqw`,
          }}
        >
          {stat.body}
        </p>

        {/* Pinned rather than pushed to the bottom by the flow: the cards hold a
            fixed 7:6 ratio, so a line of copy wrapping one deeper than expected
            would otherwise shove the citation past the clip edge.
            items-baseline drops the hairline onto the citation's baseline — an
            empty inline box takes its bottom edge as its baseline. */}
        <div
          className="absolute flex items-baseline"
          style={{
            left: `${CARD.pad}cqw`,
            right: `${CARD.pad}cqw`,
            bottom: `${CARD.pad}cqw`,
            gap: `${CARD.citeGap}cqw`,
          }}
        >
          <span
            className="whitespace-nowrap font-sans text-white/70"
            style={{ fontSize: `max(8.5px, ${CARD.cite}cqw)` }}
          >
            {stat.source}
          </span>
          <span className="h-px flex-1 bg-white/25" />
        </div>
      </div>
    </m.article>
  )
}

export default function WhyChoose() {
  return (
    <section
      id="why"
      className="relative px-[8vw] pt-20 pb-16 lg:pb-section lg:pt-32"
      style={{ background: '#F5F2EF' }}
    >
      {/* The rule on the column break, drawn on the same grid as the page
          gutters: 8vw gutter + 39.2% of the 84vw content column. Full section
          height, so it reads as part of the grid rather than a card border. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 hidden w-px lg:block"
        style={{ left: '40.93vw', background: 'rgba(26, 26, 26, 0.09)' }}
      />

      <div className="grid items-center gap-y-14 lg:grid-cols-[39.2fr_60.8fr] lg:gap-y-0">
        {/* ── Copy ── */}
        <FadeInView className="lg:pr-[3.5vw]">
          {/* text-gold and .gold-shimmer are the same two marks the sections
              below use for eyebrows and gold headline words. */}
          <p
            className="font-sans font-medium uppercase tracking-editorial text-gold"
            style={{ fontSize: 'clamp(11px, 0.78vw, 13px)' }}
          >
            The Problem
          </p>

          {/* The gaps down this column are vw-based like the type itself: fixed
              pixel margins read tight at 1672 and gaping at 1152. */}
          <h2
            className="font-display leading-[1.15] text-charcoal"
            style={{
              fontSize: 'clamp(34px, 4vw, 66px)',
              marginTop: 'clamp(16px, 2.45vw, 41px)',
            }}
          >
            Fashion is personal.
            <br />
            <span className="gold-shimmer">The experience isn&rsquo;t.</span>
          </h2>

          <p
            className="max-w-[26em] font-sans font-light leading-[1.95] text-charcoal/70"
            style={{
              fontSize: 'clamp(15px, 1.02vw, 17.5px)',
              marginTop: 'clamp(20px, 2.8vw, 47px)',
            }}
          >
            {/* The space before the break is load-bearing: the break is hidden
                below lg, and without it the two sentences run together. */}
            Discovery is fragmented. Advice is inconsistent.{' '}
            <br className="hidden lg:block" />
            Shopping is built for everyone, not you.
          </p>
        </FadeInView>

        {/* ── Evidence ── */}
        {/* pr holds the cards clear of the right gutter rule the way the
            reference does, and takes a little size out of them. */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-[1.3vw] lg:pl-[3vw] lg:pr-[2.5vw]">
          {stats.map((stat, i) => (
            <StatCard key={stat.value} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
