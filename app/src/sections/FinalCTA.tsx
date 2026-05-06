import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

import { Button } from '@/components/ui/button'

export function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative px-4 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#0b1120] via-[#050816] to-[#0f172a] p-10 text-center shadow-[0_40px_120px_-50px_rgba(139,92,246,0.55)] md:p-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 bottom-0 h-48 w-48 rounded-full bg-violet-500/25 blur-3xl" />

          <div className="relative inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-cyan-200">
            <Sparkles className="h-3.5 w-3.5" />
            Ready when you are
          </div>
          <h2 className="relative mt-6 font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
            The Future of Healthcare Starts Here
          </h2>
          <p className="relative mx-auto mt-5 max-w-2xl text-slate-400 md:text-lg">
            Build intelligent healthcare experiences with cutting-edge technology, immersive design, and scalable cloud
            infrastructure.
          </p>
          <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" type="button" className="group">
              Start Your Project
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Button>
            <Button variant="secondary" size="lg" type="button">
              Schedule Consultation
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
