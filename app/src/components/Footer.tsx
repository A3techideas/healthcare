import { Github, Linkedin, Twitter } from 'lucide-react'

const nav = [
  { href: '#features', label: 'Solutions' },
  { href: '#technology', label: 'Technology' },
  { href: '#case-studies', label: 'Case Studies' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#050816] px-4 pb-12 pt-16 md:px-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <a href="#home" className="flex items-center gap-2 font-display text-lg font-bold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/30 to-violet-500/30 ring-1 ring-white/15">
              <span className="h-2 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#00e5ff]" />
            </span>
            A3ideanix Healthcare
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
            Intelligent healthcare infrastructure for teams who cannot compromise on safety, scale, or experience.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="https://twitter.com"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-300"
              aria-label="Twitter"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://github.com"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-300"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">Explore</p>
          <ul className="mt-4 space-y-2">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-sm text-slate-400 transition hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">Newsletter</p>
          <p className="mt-4 text-sm text-slate-500">Product notes for clinical engineering leaders—no fluff.</p>
          <form
            className="mt-4 flex flex-col gap-2 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <label htmlFor="footer-email" className="sr-only">
              Email
            </label>
            <input
              id="footer-email"
              type="email"
              placeholder="you@org.com"
              className="h-11 flex-1 rounded-xl border border-white/10 bg-[#0b1120] px-4 text-sm text-white outline-none ring-cyan-400/0 transition focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/30"
            />
            <button
              type="submit"
              className="h-11 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 text-sm font-semibold text-[#050816] shadow-[0_0_24px_-8px_rgba(0,229,255,0.5)]"
            >
              Subscribe
            </button>
          </form>
          <p className="mt-6 text-xs text-slate-600">
            Contact: <span className="text-slate-400">hello@a3ideanixhealthcare.example</span>
            <br />
            New York · London · Singapore
          </p>
        </div>
      </div>
      <p className="mx-auto mt-14 max-w-6xl text-center text-xs text-slate-600">
        © {new Date().getFullYear()} A3ideanix Healthcare. All rights reserved.
      </p>
    </footer>
  )
}
