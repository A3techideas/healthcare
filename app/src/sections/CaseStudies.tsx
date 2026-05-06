import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const cases = [
  {
    title: 'AI Telemedicine Platform',
    desc: 'Regional network cut time-to-triage by 41% with AI-assisted intake.',
    tag: 'Virtual care',
  },
  {
    title: 'Smart Hospital Management',
    desc: 'Unified command center for beds, staff, and surgical throughput.',
    tag: 'Operations',
  },
  {
    title: 'Real-Time Patient Monitoring',
    desc: 'Streaming vitals with edge buffering and predictive alerting.',
    tag: 'Telemetry',
  },
  {
    title: 'Healthcare Analytics Dashboard',
    desc: 'Self-serve analytics for CFO, CMO, and quality leads.',
    tag: 'Insights',
  },
]

export function CaseStudies() {
  return (
    <section id="case-studies" className="relative px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.25em] text-teal-400 uppercase">Proof</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-white md:text-4xl">
            Healthcare Innovation in Action
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {cases.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0b1120]/50"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-violet-600/10 opacity-80 transition group-hover:opacity-100" />
              <div className="absolute -right-10 -top-24 h-48 w-48 rounded-full bg-cyan-400/15 blur-3xl transition group-hover:scale-110" />
              <div className="relative flex h-full flex-col p-8">
                <span className="inline-flex w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold tracking-wide text-cyan-200 uppercase">
                  {c.tag}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-white">{c.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{c.desc}</p>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-cyan-300">
                  View story
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
