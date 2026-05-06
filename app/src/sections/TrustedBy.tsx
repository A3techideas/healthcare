import { motion } from 'framer-motion'

const brands = [
  'Summit Medical',
  'Helix Bio',
  'Orion Health AI',
  'PulseLab',
  'Nordic Care',
  'Vertex Pharma Cloud',
  'Catalyst Hospitals',
  'Aura Diagnostics',
]

export function TrustedBy() {
  const doubled = [...brands, ...brands]

  return (
    <section id="trusted" className="border-y border-white/5 bg-[#050816]/80 py-14">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          className="text-center text-xs font-semibold tracking-[0.3em] text-slate-500 uppercase"
        >
          Trusted By Healthcare Innovators
        </motion.p>
      </div>
      <div className="relative mt-8 overflow-hidden mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <motion.div
          className="flex w-max gap-16 pr-16"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
        >
          {doubled.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="shrink-0 whitespace-nowrap font-display text-lg font-semibold text-slate-600 transition hover:text-cyan-400/90 md:text-xl"
            >
              {name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
