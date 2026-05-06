import { motion } from 'framer-motion'

const people = [
  {
    name: 'Dr. Maya Chen',
    role: 'Chief Medical Officer',
    org: 'Summit Health Network',
    quote:
      'The platform feels less like software and more like infrastructure we can trust with patient lives and compliance.',
    initials: 'MC',
  },
  {
    name: 'Jordan Ellis',
    role: 'VP Engineering',
    org: 'Helix Bio',
    quote:
      'Our teams shipped clinical workflows in weeks. The observability and security posture is genuinely enterprise-grade.',
    initials: 'JE',
  },
  {
    name: 'Sofia Martins',
    role: 'Founder',
    org: 'PulseLab',
    quote:
      'Investors and hospital partners both responded to the product story immediately—rare in digital health.',
    initials: 'SM',
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="relative px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.25em] text-violet-400 uppercase">Voices</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-white md:text-4xl">
            What Healthcare Leaders Say
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {people.map((p, i) => (
            <motion.figure
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="flex flex-col rounded-[1.5rem] border border-white/10 bg-[#0b1120]/55 p-6 shadow-[0_20px_60px_-40px_rgba(139,92,246,0.35)] backdrop-blur-md"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/30 to-violet-600/40 font-display text-sm font-bold text-white">
                  {p.initials}
                </div>
                <div>
                  <figcaption className="text-sm font-semibold text-white">{p.name}</figcaption>
                  <p className="text-xs text-slate-500">
                    {p.role} · {p.org}
                  </p>
                </div>
              </div>
              <blockquote className="mt-5 text-sm leading-relaxed text-slate-300">&ldquo;{p.quote}&rdquo;</blockquote>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
