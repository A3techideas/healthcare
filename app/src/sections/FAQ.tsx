import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

import { cn } from '@/lib/utils'

const faqs = [
  {
    q: 'How secure is the platform?',
    a: 'Zero-trust patterns, encryption in transit and at rest, strict RBAC, and continuous monitoring. We design for regulated workloads and routine third-party review.',
  },
  {
    q: 'Is the infrastructure scalable?',
    a: 'Yes—horizontal workers, autoscaling data planes, and multi-region patterns are first-class. We load-test critical paths before you onboard production traffic.',
  },
  {
    q: 'Does the platform support AI integrations?',
    a: 'Bring your models or use managed inference. We provide evaluation harnesses, guardrails, and audit trails so clinical and legal stakeholders stay aligned.',
  },
  {
    q: 'Is HIPAA compliance supported?',
    a: 'We implement HIPAA-oriented controls and BAAs with covered entities where required. Your posture still depends on configuration—we partner on shared responsibility.',
  },
  {
    q: 'Can hospitals customize workflows?',
    a: 'Deep configurability: intake rules, escalation paths, device hooks, and branded portals—without forking the core platform.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="relative px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.25em] text-slate-500 uppercase">FAQ</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-white md:text-4xl">Answers, upfront</h2>
        </motion.div>

        <ul className="mt-12 space-y-3">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <motion.li
                key={item.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={cn(
                  'overflow-hidden rounded-2xl border border-white/10 bg-[#0b1120]/50 transition hover:border-cyan-400/25',
                  isOpen && 'shadow-[0_0_40px_-24px_rgba(0,229,255,0.35)]',
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-semibold text-white md:text-base">{item.q}</span>
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
                    <ChevronDown className="h-5 w-5 shrink-0 text-cyan-400" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="border-t border-white/5 px-5 pb-4 pt-2 text-sm leading-relaxed text-slate-400">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
