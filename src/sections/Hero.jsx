import { useState, useEffect } from 'react'
import { HERO, CONTACT } from '../data'

const SOCIALS = [
  { href: CONTACT.github, icon: 'github' },
  { href: CONTACT.linkedin, icon: 'linkedin' },
  { href: '#', icon: 'twitter' },
  { href: `mailto:${CONTACT.email}`, icon: 'mail' },
]

// Syntax highlighting map
const tokenize = (line) => {
  const tokens = []
  const rules = [
    { re: /(\/\/.*$)/, cls: 'text-slate-500' },
    { re: /('.*?')/, cls: 'text-green-400' },
    { re: /\b(const|function|return)\b/, cls: 'text-purple-400' },
    { re: /\b(name|role|skills|passion|idea|strategy|design|development|result)\b(?=:)/, cls: 'text-sky-300' },
    { re: /(\d+)/, cls: 'text-orange-300' },
  ]
  // Simple per-word tokenize
  const words = line.split(/(\s+|[{}(),;[\]])/)
  return words.map((w, i) => {
    for (const r of rules) {
      if (r.re.test(w)) return <span key={i} className={r.cls}>{w}</span>
    }
    return <span key={i} className="text-slate-300">{w}</span>
  })
}

function CodeWindow({ code }) {
  const lines = code.split('\n')
  return (
    <div className="relative rounded-xl overflow-hidden border border-[rgba(99,102,241,0.2)] shadow-[0_20px_60px_rgba(0,0,0,0.6)] bg-[#0f0f1e]">
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#1a1a2e] border-b border-[rgba(99,102,241,0.15)]">
        <span className="w-3 h-3 rounded-full bg-red-500/80" />
        <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
        <span className="w-3 h-3 rounded-full bg-green-500/80" />
        <span className="ml-auto text-xs text-slate-500 font-mono">developer.js</span>
      </div>
      {/* Code body */}
      <div className="p-5 overflow-x-auto">
        <table className="text-xs font-mono leading-relaxed w-full">
          <tbody>
            {lines.map((line, i) => (
              <tr key={i} className="hover:bg-white/[0.02]">
                <td className="select-none text-slate-600 pr-5 text-right w-6">{i + 1}</td>
                <td className="whitespace-pre">{tokenize(line)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function SocialIcon({ type, size = 20 }) {
  const props = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
  if (type === 'github') return <svg {...props} fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>
  if (type === 'linkedin') return <svg {...props} fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
  if (type === 'twitter') return <svg {...props} fill="currentColor"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
  if (type === 'mail') return <svg {...props}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
  return null
}

export default function Hero() {
  const [typed, setTyped] = useState(0)
  const text = "the web."

  useEffect(() => {
    let i = 0
    const t = setInterval(() => {
      i++
      setTyped(i)
      if (i >= text.length) clearInterval(t)
    }, 80)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-[70px] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 dot-grid opacity-40" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-indigo-600/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-purple-600/5 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 w-full py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <div className="space-y-6">
            <span className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-indigo-400 border border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 rounded-full">
              {HERO.tag}
            </span>

            <div>
              <p className="text-slate-400 text-lg mb-1">{HERO.greeting}</p>
              <h1 className="text-5xl lg:text-6xl font-black text-white leading-[1.05] mb-3 tracking-tight">
                {HERO.name.split(' ')[0]}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                  {HERO.name.split(' ').slice(1).join(' ')}
                </span>
              </h1>
              <p className="text-2xl lg:text-3xl font-semibold text-slate-300">
                {HERO.tagline}
                <span className="text-indigo-400">
                  {text.slice(0, typed)}
                  <span className="animate-blink text-indigo-300">|</span>
                </span>
              </p>
            </div>

            <p className="text-slate-400 text-base leading-relaxed max-w-lg">
              {HERO.bio}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-500 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(99,102,241,0.35)]"
              >
                View My Work
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </a>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-600 text-slate-300 font-semibold text-sm hover:border-indigo-500 hover:text-white hover:bg-indigo-500/8 transition-all duration-200"
              >
                Contact Me
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
              </a>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-4 pt-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.icon}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-700 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/60 hover:bg-indigo-500/10 transition-all duration-200"
                >
                  <SocialIcon type={s.icon} size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Right — Code window */}
          <div className="hidden lg:block">
            <CodeWindow code={HERO.code} />
          </div>
        </div>
      </div>
    </section>
  )
}
