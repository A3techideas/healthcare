import { motion } from 'framer-motion'
import { Lock, LineChart, Cloud, Gauge, ShieldCheck } from 'lucide-react'

const items = [
  { title: 'AI-first architecture', icon: Gauge },
  { title: 'Enterprise-grade security', icon: Lock },
  { title: 'Cloud-native systems', icon: Cloud },
  { title: 'Real-time analytics', icon: LineChart },
  { title: 'Scalable infrastructure', icon: ShieldCheck },
]

export function About() {
  return (
    <section id="about" className="relative px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-semibold tracking-[0.25em] text-cyan-400 uppercase">About</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
            Engineering the Future of Healthcare
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-400">
            We help healthcare organizations transform digitally through AI-powered platforms, secure cloud
            systems, immersive user experiences, and enterprise-scale healthcare technology.
          </p>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-5 shadow-[0_0_0_1px_rgba(0,229,255,0.06)_inset] backdrop-blur-md"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-cyan-500/10 blur-2xl transition group-hover:bg-cyan-400/20" />
              <it.icon className="relative h-8 w-8 text-cyan-300" />
              <p className="relative mt-3 text-sm font-semibold text-white">{it.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
