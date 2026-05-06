import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

function useAnimatedNumber(target: number, active: boolean, duration = 1400) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active) return
    const start = performance.now()
    let frame: number
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setVal(Math.round(eased * target))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, target, duration])
  return val
}

export function Metrics() {
  const ref = useRef<HTMLDivElement>(null)
  const active = useInView(ref, { once: true, margin: '-80px' })
  const records = useAnimatedNumber(10, active)
  const preds = useAnimatedNumber(500, active)

  return (
    <section id="metrics" ref={ref} className="relative px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.25em] text-cyan-400 uppercase">Scale</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-white md:text-4xl">
            Built for Scale & Performance
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/15 to-transparent p-6 text-left shadow-[0_0_40px_-20px_rgba(0,229,255,0.6)] lg:col-span-1"
          >
            <p className="font-display text-3xl font-bold text-white">99.99%</p>
            <p className="mt-2 text-sm text-slate-400">Uptime</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="rounded-2xl border border-white/10 bg-[#0b1120]/60 p-6"
          >
            <p className="font-display text-3xl font-bold text-white">
              {records}
              M+
            </p>
            <p className="mt-2 text-sm text-slate-400">Patient Records</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-white/10 bg-[#0b1120]/60 p-6"
          >
            <p className="font-display text-3xl font-bold text-white">
              {preds}
              K+
            </p>
            <p className="mt-2 text-sm text-slate-400">AI Predictions Daily</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="rounded-2xl border border-white/10 bg-[#0b1120]/60 p-6 sm:col-span-2 lg:col-span-2"
          >
            <p className="font-display text-lg font-bold text-white md:text-xl">Enterprise Security Compliance</p>
            <p className="mt-2 text-sm text-slate-400">SOC 2, HIPAA-minded architecture, audited change management.</p>
            <p className="mt-4 font-medium text-teal-300">Real-time infrastructure across regions</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
