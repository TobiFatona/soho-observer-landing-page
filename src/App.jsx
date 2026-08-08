import { useState } from 'react'
import { LazyMotion, domAnimation } from 'framer-motion'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import WhatWeInclude from '@/components/sections/WhatWeInclude'
import WhyChoose from '@/components/sections/WhyChoose'
import Solution from '@/components/sections/Solution'
import HowItWorks from '@/components/sections/HowItWorks'
import Result from '@/components/sections/Result'
import Screenshots from '@/components/sections/Screenshots'
import FAQ from '@/components/sections/FAQ'
import DownloadCTA from '@/components/sections/DownloadCTA'

export default function App() {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem('soho_submitted') === 'true'
  )

  function handleUnlock() {
    sessionStorage.setItem('soho_submitted', 'true')
    setUnlocked(true)
  }

  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen bg-parchment">
        <Navbar />
        <main>
          <Hero />
          {/* Everything from the hero down to the footer rides on the editorial
              grid — see .page-grid in index.css. */}
          <div className="page-grid">
            <WhyChoose />
            <Solution />
            {/* Closes the Problem → Solution → Result argument, and is built on
                the Problem's composition so the three read as one run. */}
            <Result />
            <WhatWeInclude />
            <HowItWorks />
            <Screenshots locked={!unlocked} />
            <FAQ />
            <DownloadCTA onUnlock={handleUnlock} />
          </div>
        </main>
        <Footer />
      </div>
    </LazyMotion>
  )
}
