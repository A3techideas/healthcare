import { motion, useScroll, useTransform } from 'framer-motion'
import { Activity, ArrowRight, BarChart3, Sparkles } from 'lucide-react'
import { Suspense, lazy, useRef } from 'react'

import { Button } from '@/components/ui/button'

const HeroCanvas = lazy(() =>
  import('@/components/three/HeroCanvas').then((m) => ({ default: m.HeroCanvas })),
)

function EcgWave() {
  return (
    <svg viewBox="0 0 400 60" className="h-14 w-full max-w-md overflow-visible" aria-hidden>
      <defs>
        <linearGradient id="ecg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#00e5ff" />
          <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <motion.path
        d="M0 35 L40 35 L48 35 L56 10 L64 60 L72 20 L80 35 L120 35 L128 35 L136 12 L144 58 L152 22 L160 35 L200 35 L208 35 L216 15 L224 52 L232 28 L240 35 L280 35 L288 35 L296 8 L304 55 L312 18 L320 35 L360 35 L400 35"
        fill="none"
        stroke="url(#ecg)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  )
}

const floatCards = [
  { title: 'Live vitals', sub: 'Streaming', icon: Activity, top: '12%', right: '4%' },
  { title: 'AI triage', sub: '94% accuracy', icon: Sparkles, bottom: '18%', left: '0%' },
  { title: 'Population', sub: 'Analytics', icon: BarChart3, top: '38%', right: '0%' },
]

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const op = useTransform(scrollYProgress, [0, 0.6], [1, 0.2])

  return (
    <section
      ref={ref}
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-center px-4 pb-24 pt-28 md:px-8 md:pb-32 md:pt-32"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <motion.div style={{ y, opacity: op }} className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/5 px-4 py-1.5 text-xs font-medium tracking-wide text-cyan-200/90"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            AI-native healthcare infrastructure
          </motion.div>

          <motion.h1
            className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            Redefining Healthcare Through{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-teal-300 to-violet-400 bg-clip-text text-transparent">
              Intelligent Digital Innovation
            </span>
          </motion.h1>

          <motion.p
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 md:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
          >
            We engineer next-generation healthcare platforms powered by AI, cloud infrastructure,
            automation, and immersive digital experiences.
          </motion.p>

          <motion.div
            className="mt-4 max-w-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
          >
            <EcgWave />
          </motion.div>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <Button size="lg" type="button" className="group">
              Book a Demo
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Button>
            <Button variant="secondary" size="lg" type="button">
              Explore Platform
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative z-10 min-h-[320px]"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-500/15 via-transparent to-violet-600/15 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b1120]/50 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset,0_40px_100px_-40px_rgba(0,229,255,0.35)] backdrop-blur-xl">
            {floatCards.map((c, i) => (
              <motion.div
                key={c.title}
                className="pointer-events-none absolute z-10 hidden max-w-[140px] rounded-2xl border border-white/10 bg-[#050816]/70 p-3 shadow-lg backdrop-blur-md md:block"
                style={{ top: c.top, right: c.right, bottom: c.bottom, left: c.left }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
              >
                <c.icon className="h-4 w-4 text-cyan-300" />
                <p className="mt-2 text-xs font-semibold text-white">{c.title}</p>
                <p className="text-[10px] text-slate-500">{c.sub}</p>
              </motion.div>
            ))}
            <Suspense
              fallback={
                <div className="flex h-[420px] w-full items-center justify-center text-sm text-slate-500">
                  Loading visualization…
                </div>
              }
            >
              <HeroCanvas />
            </Suspense>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
