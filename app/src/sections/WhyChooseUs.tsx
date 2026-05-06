import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'

const legacy = ['Slow', 'Manual', 'Outdated', 'Fragmented', 'Poor scalability']
const modern = [
  'Intelligent automation',
  'Real-time analytics',
  'AI-powered diagnostics',
  'Cloud-native scalability',
  'Secure infrastructure',
]

export function WhyChooseUs() {
  return (
    <section id="why" className="relative px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.25em] text-cyan-400 uppercase">Comparison</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-white md:text-4xl">
            Why Modern Healthcare Leaders Choose Us
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[1.75rem] border border-white/10 bg-[#0b1120]/40 p-8 backdrop-blur-md"
          >
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">Traditional systems</p>
            <ul className="mt-6 space-y-4">
              {legacy.map((t, i) => (
                <motion.li
                  key={t}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-3 text-slate-400"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500/15 text-red-400">
                    <X className="h-4 w-4" />
                  </span>
                  {t}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[1.75rem] border border-cyan-400/25 bg-gradient-to-br from-cyan-500/10 via-[#0b1120]/80 to-violet-600/10 p-8 shadow-[0_0_60px_-30px_rgba(0,229,255,0.45)] backdrop-blur-md"
          >
            <div className="pointer-events-none absolute -right-20 top-0 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl" />
            <p className="relative text-xs font-semibold tracking-wider text-cyan-300 uppercase">
              Modern AI platform
            </p>
            <ul className="relative mt-6 space-y-4">
              {modern.map((t, i) => (
                <motion.li
                  key={t}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-3 text-white"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                    <Check className="h-4 w-4" />
                  </span>
                  {t}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
