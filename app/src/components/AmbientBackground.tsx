import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import { useEffect, useRef } from 'react'

export function AmbientBackground() {
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const raf = useRef<number>(0)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf.current)
      raf.current = requestAnimationFrame(() => {
        mx.set(e.clientX / window.innerWidth)
        my.set(e.clientY / window.innerHeight)
      })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf.current)
      window.removeEventListener('mousemove', onMove)
    }
  }, [mx, my])

  const spotlight = useMotionTemplate`radial-gradient(640px circle at ${mx}% ${my}%, rgba(0,229,255,0.09), transparent 55%)`

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div className="absolute inset-0" style={{ background: spotlight }} />
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,229,255,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,229,255,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 20%, black, transparent)',
        }}
      />
      <div className="absolute -left-40 top-1/4 h-[500px] w-[500px] rounded-full bg-cyan-500/15 blur-[120px]" />
      <div className="absolute -right-24 bottom-1/4 h-[420px] w-[420px] rounded-full bg-violet-600/12 blur-[100px]" />
      <div className="absolute left-1/2 top-0 h-[380px] w-[90%] max-w-5xl -translate-x-1/2 rounded-full bg-blue-600/10 blur-[90px]" />

      <svg className="absolute inset-0 h-full w-full opacity-[0.12]" aria-hidden>
        <defs>
          <linearGradient id="w" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00e5ff" stopOpacity="0" />
            <stop offset="50%" stopColor="#00e5ff" stopOpacity="1" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 320 Q 400 260 800 300 T 1600 280"
          stroke="url(#w)"
          strokeWidth="1"
          fill="none"
          opacity="0.8"
        />
      </svg>
    </div>
  )
}
