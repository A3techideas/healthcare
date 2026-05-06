import { AnimatePresence, motion, useMotionValue, useScroll, useTransform } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { type MouseEvent, useState } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#features', label: 'Solutions' },
  { href: '#technology', label: 'Technology' },
  { href: '#case-studies', label: 'Case Studies' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  const shellBg = useTransform(
    scrollY,
    [0, 100],
    ['rgba(11, 17, 32, 0.42)', 'rgba(11, 17, 32, 0.86)'],
  )

  const magnetX = useMotionValue(0)
  const magnetY = useMotionValue(0)

  const onMagnetMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    magnetX.set((e.clientX - r.left - r.width / 2) * 0.12)
    magnetY.set((e.clientY - r.top - r.height / 2) * 0.12)
  }
  const onMagnetLeave = () => {
    magnetX.set(0)
    magnetY.set(0)
  }

  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 md:px-8"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border border-white/10 px-4 py-3 shadow-[0_8px_40px_-16px_rgba(0,0,0,0.8)] backdrop-blur-xl md:px-6',
        )}
        style={{ backgroundColor: shellBg }}
      >
        <a
          href="#home"
          className="group flex items-center gap-2 font-display text-lg font-bold tracking-tight text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/30 to-violet-500/30 ring-1 ring-white/15 transition group-hover:shadow-[0_0_24px_-4px_rgba(0,229,255,0.6)]">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#00e5ff]" />
          </span>
          A3ideanix Healthcare
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group text-sm text-slate-300 transition hover:text-white"
            >
              <span className="relative inline-block">
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-cyan-400 to-teal-400 transition-all group-hover:w-full" />
              </span>
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="secondary" size="sm" className="hidden xl:inline-flex" type="button">
            Book Demo
          </Button>
          <motion.div
            onMouseMove={onMagnetMove}
            onMouseLeave={onMagnetLeave}
            style={{ x: magnetX, y: magnetY }}
          >
            <Button size="sm" type="button">
              Get Started
            </Button>
          </motion.div>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mx-4 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1120]/95 p-4 shadow-xl backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="rounded-xl px-3 py-2.5 text-sm text-slate-200 hover:bg-white/5"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-3">
                <Button variant="secondary" size="sm" type="button" className="w-full">
                  Book Demo
                </Button>
                <Button size="sm" type="button" className="w-full">
                  Get Started
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
