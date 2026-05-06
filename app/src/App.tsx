import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useState } from 'react'

import { AmbientBackground } from '@/components/AmbientBackground'
import { Footer } from '@/components/Footer'
import { LoadingScreen } from '@/components/LoadingScreen'
import { Navbar } from '@/components/Navbar'
import { About } from '@/sections/About'
import { CaseStudies } from '@/sections/CaseStudies'
import { DashboardPreview } from '@/sections/DashboardPreview'
import { FAQ } from '@/sections/FAQ'
import { Features } from '@/sections/Features'
import { FinalCTA } from '@/sections/FinalCTA'
import { Hero } from '@/sections/Hero'
import { Metrics } from '@/sections/Metrics'
import { TechStack } from '@/sections/TechStack'
import { Testimonials } from '@/sections/Testimonials'
import { TrustedBy } from '@/sections/TrustedBy'
import { WhyChooseUs } from '@/sections/WhyChooseUs'

export default function App() {
  const [ready, setReady] = useState(false)
  const onLoaded = useCallback(() => setReady(true), [])

  return (
    <>
      <AnimatePresence>{!ready && <LoadingScreen onDone={onLoaded} />}</AnimatePresence>
      <AmbientBackground />
      <Navbar />
      <main className={ready ? 'opacity-100' : 'opacity-0'} aria-hidden={!ready}>
        <Hero />
        <TrustedBy />
        <About />
        <Features />
        <DashboardPreview />
        <WhyChooseUs />
        <TechStack />
        <CaseStudies />
        <Testimonials />
        <Metrics />
        <FAQ />
        <FinalCTA />
        <Footer />
      </main>
      {ready && (
        <motion.div
          aria-hidden
          className="fixed bottom-6 right-6 z-40 hidden h-3 w-3 rounded-full bg-cyan-400/80 shadow-[0_0_20px_#00e5ff] md:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      )}
    </>
  )
}
