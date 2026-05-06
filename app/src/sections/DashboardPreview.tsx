import { motion } from 'framer-motion'
import { Activity, Radio, TrendingUp } from 'lucide-react'
import { Suspense, lazy } from 'react'

const DashboardCanvas = lazy(() =>
  import('@/components/three/DashboardCanvas').then((m) => ({ default: m.DashboardCanvas })),
)

const bars = [42, 68, 55, 82, 74, 91, 63]

export function DashboardPreview() {
  return (
    <section id="dashboard" className="relative px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.25em] text-violet-400 uppercase">Command Center</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-white md:text-4xl">
            Interactive 3D Dashboard
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            A live preview of the telemetry, AI insight, and operational signal your clinical and engineering
            teams see—rendered with depth, motion, and clarity.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8 }}
          className="relative mt-14 overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b1120]/70 shadow-[0_40px_120px_-60px_rgba(59,130,246,0.5)]"
        >
          <Suspense fallback={null}>
            <DashboardCanvas />
          </Suspense>

          <div className="relative z-10 grid gap-6 p-6 md:grid-cols-[1.2fr_0.8fr] md:p-10">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500">Live cohort</p>
                  <p className="font-display text-2xl font-bold text-white">Critical care · North</p>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  <Radio className="h-3.5 w-3.5 animate-pulse" />
                  Real-time
                </div>
              </div>

              <div className="flex h-40 items-end gap-2 rounded-2xl border border-white/5 bg-[#050816]/50 p-4 backdrop-blur-sm">
                {bars.map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 rounded-t-md bg-gradient-to-t from-cyan-500/30 to-cyan-400/90"
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="rounded-2xl border border-white/10 bg-[#050816]/60 p-4 backdrop-blur-md">
                <div className="flex items-center gap-2 text-sm font-medium text-white">
                  <Activity className="h-4 w-4 text-red-400" />
                  Heartbeat analytics
                </div>
                <svg viewBox="0 0 200 48" className="mt-3 h-12 w-full" aria-hidden>
                  <path
                    d="M0 28 L20 28 L28 8 L36 40 L44 14 L52 28 L200 28"
                    fill="none"
                    stroke="url(#hb)"
                    strokeWidth="1.5"
                  />
                  <defs>
                    <linearGradient id="hb" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#f87171" />
                      <stop offset="100%" stopColor="#00e5ff" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="flex flex-1 flex-col justify-between rounded-2xl border border-white/10 bg-[#050816]/60 p-4 backdrop-blur-md">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-slate-500">AI insight</p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Predicted bed pressure spike in 6–9h · confidence 0.91
                    </p>
                  </div>
                  <TrendingUp className="h-5 w-5 shrink-0 text-cyan-400" />
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full bg-gradient-to-r from-violet-500 to-cyan-400"
                    initial={{ width: 0 }}
                    whileInView={{ width: '91%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
