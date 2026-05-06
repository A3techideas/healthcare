import { motion } from 'framer-motion'
import {
  Activity,
  BarChart3,
  Brain,
  Cloud,
  Cpu,
  HeartPulse,
  Stethoscope,
  Video,
} from 'lucide-react'

const features = [
  { title: 'AI Diagnostics', desc: 'Models that triage, detect, and explain at clinical speed.', icon: Brain },
  { title: 'Telemedicine Platform', desc: 'Secure visits, devices, and continuity of care in one flow.', icon: Video },
  { title: 'Smart Patient Monitoring', desc: 'Edge-to-cloud streams with anomaly-aware alerting.', icon: HeartPulse },
  { title: 'Medical Analytics', desc: 'Population insight, cohorting, and outcomes in real time.', icon: BarChart3 },
  { title: 'Healthcare Automation', desc: 'Orchestrate workflows from intake to claims with guardrails.', icon: Cpu },
  { title: 'Cloud Infrastructure', desc: 'Resilient, audited environments built for PHI and scale.', icon: Cloud },
  { title: 'Predictive AI Models', desc: 'Forecast risk, utilization, and operational load before it spikes.', icon: Activity },
  { title: 'Real-Time Monitoring', desc: 'Unified telemetry across apps, APIs, and clinical systems.', icon: Stethoscope },
]

export function Features() {
  return (
    <section id="features" className="relative px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.25em] text-teal-400 uppercase">Capabilities</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-white md:text-4xl">
            Intelligent Healthcare Solutions
          </h2>
          <p className="mt-4 text-slate-400">
            Modular products that snap together into a single, intelligent operating layer for modern care delivery.
          </p>
        </motion.div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.article
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: (i % 4) * 0.05 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1120]/60 p-5 backdrop-blur-md"
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
                <div className="absolute inset-[-1px] rounded-2xl bg-gradient-to-br from-cyan-400/30 via-transparent to-violet-500/25 p-px" />
              </div>
              <div className="relative">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-600/20 ring-1 ring-white/10">
                  <f.icon className="h-5 w-5 text-cyan-300" />
                </div>
                <h3 className="mt-4 font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
