import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = window.setTimeout(() => setVisible(false), 1800)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050816]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-1/2 top-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.12),transparent_55%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(5,8,22,0.92))]" />
          </div>
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/30 bg-white/5 shadow-[0_0_40px_-10px_rgba(0,229,255,0.8)] backdrop-blur-xl"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.span
                className="absolute inset-2 rounded-xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
              <svg
                viewBox="0 0 32 32"
                className="relative z-10 h-8 w-8 text-cyan-300"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden
              >
                <path d="M8 20c2-4 4-8 8-8s6 4 8 8" />
                <path d="M6 12c3-2 7-4 10-1s3 7 1 10" opacity="0.7" />
                <circle cx="16" cy="10" r="2" fill="currentColor" stroke="none" />
              </svg>
            </motion.div>
            <div className="text-center">
              <motion.p
                className="font-display text-lg font-semibold tracking-tight text-white"
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 }}
              >
                A3ideanix Healthcare
              </motion.p>
              <motion.p
                className="mt-1 text-xs tracking-[0.35em] text-cyan-300/80 uppercase"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
              >
                Calibrating
              </motion.p>
            </div>
            <motion.div
              className="h-0.5 w-48 overflow-hidden rounded-full bg-white/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-400 to-violet-500"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}