import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'

import { gsap } from '@/lib/gsap'

const tech = [
  { label: 'AWS' },
  { label: 'Kubernetes' },
  { label: 'AI/ML' },
  { label: 'React' },
  { label: 'Node.js', short: 'Node.js' },
  { label: 'Serverless' },
  { label: 'DynamoDB' },
  { label: 'Docker' },
  { label: 'Cloud Infra', short: 'Cloud' },
  { label: 'RT Analytics', short: 'Analytics' },
]

export function TechStack() {
  const rootRef = useRef<HTMLDivElement>(null)
  const orbitRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = orbitRef.current
    if (!el) return
    const tween = gsap.to(el, {
      rotate: 360,
      ease: 'none',
      scrollTrigger: {
        trigger: rootRef.current,
        start: 'top 85%',
        end: 'bottom 15%',
        scrub: 1.2,
      },
    })
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  const angleStep = 360 / tech.length
  const radius = 'min(140px, 28vw)'

  return (
    <section id="technology" ref={rootRef} className="relative px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.25em] text-blue-400 uppercase">Stack</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-white md:text-4xl">
            Powered by Cutting-Edge Technology
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            From regulated data planes to AI inference—production patterns you would expect from a serious platform
            team.
          </p>
        </motion.div>

        <div className="relative mx-auto mt-16 flex aspect-square w-full max-w-md items-center justify-center md:mt-20 md:max-w-lg">
          <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.14),transparent_62%)]" />
          <div
            ref={orbitRef}
            className="relative aspect-square w-[78%] rounded-full border border-dashed border-white/10 md:w-[72%]"
          >
            {tech.map((item, i) => {
              const rot = angleStep * i
              return (
                <div
                  key={item.label}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{
                    transform: `translate(-50%, -50%) rotate(${rot}deg) translateY(calc(-1 * ${radius})) rotate(-${rot}deg)`,
                  }}
                >
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    className="rounded-2xl border border-cyan-400/25 bg-[#050816]/90 px-3 py-2 text-center shadow-[0_0_28px_-10px_rgba(0,229,255,0.45)] backdrop-blur-md"
                  >
                    <span className="text-[10px] font-semibold text-cyan-100 md:text-xs">
                      {item.short ?? item.label}
                    </span>
                  </motion.div>
                </div>
              )
            })}
          </div>
          <div className="pointer-events-none absolute flex h-24 w-24 items-center justify-center rounded-full border border-cyan-400/35 bg-[#050816]/95 shadow-[0_0_60px_-12px_rgba(0,229,255,0.55)] backdrop-blur-xl md:h-28 md:w-28">
            <span className="px-1 text-center font-display text-[0.55rem] font-bold leading-tight text-cyan-200 md:text-[0.65rem]">
              A3ideanix
              <br />
              Healthcare
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
