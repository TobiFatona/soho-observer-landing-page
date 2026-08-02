import appHomeReference from '../../../design-reference/app-home-reference.png'

function AppStoreBadge() {
  return (
    <a
      href="#waitlist"
      onClick={() => window.dispatchEvent(new CustomEvent('soho:switch-to-join'))}
      className="hero-app-store"
      aria-label="Join the Soho Observer waitlist for the App Store release"
    >
      <svg width="25" height="30" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
      </svg>
      <span className="hero-app-store-copy">
        <span>Coming soon to the</span>
        <strong>App Store</strong>
      </span>
    </a>
  )
}

function HeroPhone() {
  return (
    <div className="hero-phone-stage" aria-hidden="true">
      <div className="hero-phone-glow" aria-hidden="true" />
      <img
        className="hero-phone-art"
        src="/images/iphone-hero-transparent.png"
        alt=""
      />
      <div className="hero-phone-screen-plane">
        <img src={appHomeReference} alt="" />
        <span className="hero-phone-screen-sheen" />
      </div>
      <div className="hero-phone-status">
        <strong>11:41</strong>
        <span className="hero-phone-signal" />
        <span className="hero-phone-wifi" />
        <span className="hero-phone-battery">69</span>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="soho-hero" aria-labelledby="hero-heading">
      <HeroPhone />

      <div className="hero-copy">
        <h1 id="hero-heading">From inspiration<br />to discovery.</h1>
        <p>
          Soho Observer identifies every piece in an outfit<br className="hero-desktop-break" />
          from photo or saved image. Instantly see the brand,<br className="hero-desktop-break" />
          price, and where to buy it.
        </p>
        <AppStoreBadge />
      </div>
    </section>
  )
}
