import { ABOUT } from '../data'
import { useReveal } from '../hooks/useReveal'
import { cn } from '../lib/utils'
import { SectionHeader } from '../components/ui/SectionHeader'

const TraitIcon = ({ type }) => {
  const p = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
  if (type === 'code') return <svg {...p}><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
  if (type === 'lightbulb') return <svg {...p}><line x1="9" y1="18" x2="15" y2="18"/><line x1="10" y1="22" x2="14" y2="22"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0018 8 6 6 0 006 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 018.91 14"/></svg>
  if (type === 'monitor') return <svg {...p}><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
  if (type === 'zap') return <svg {...p}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
  return null
}

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400 flex-shrink-0 mt-0.5">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)

export default function About() {
  const { ref, visible } = useReveal()

  return (
    <section id="about" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(99,102,241,0.02)] to-transparent pointer-events-none" />
      <div ref={ref} className={cn('max-w-7xl mx-auto px-6 transition-all duration-700', visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8')}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>
            <SectionHeader tag={ABOUT.tag} title={ABOUT.title} subtitle />
            <p className="text-slate-400 leading-relaxed mb-8 text-base">
              {ABOUT.bio}
            </p>
            <div className="space-y-3 mb-8">
              {ABOUT.traits.map((t) => (
                <div key={t.label} className="flex items-center gap-3 text-slate-300 text-sm">
                  <span className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0">
                    <TraitIcon type={t.icon} />
                  </span>
                  {t.label}
                </div>
              ))}
            </div>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-600 text-slate-300 text-sm font-semibold hover:border-indigo-500 hover:text-white hover:bg-indigo-500/8 transition-all duration-200"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
              More About Me
            </a>
          </div>

          {/* Right */}
          <div className="space-y-5">
            {/* Photo placeholder */}
            <div className="relative rounded-xl overflow-hidden border border-[rgba(99,102,241,0.2)]">
              <div className="aspect-[4/3] bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-indigo-500/20 border-2 border-indigo-500/40 flex items-center justify-center mx-auto mb-3">
                    <span className="text-3xl font-black text-indigo-400 font-mono">&lt;/&gt;</span>
                  </div>
                  <p className="text-slate-500 text-sm">Add your photo here</p>
                  <p className="text-slate-600 text-xs mt-1">Replace with: public/avatar.jpg</p>
                </div>
              </div>

              {/* Stats overlay */}
              <div className="absolute bottom-4 right-4 space-y-2">
                {ABOUT.stats.map((s) => (
                  <div key={s.label} className="flex items-center gap-2.5 bg-[#0d0d1a]/90 backdrop-blur border border-[rgba(99,102,241,0.2)] rounded-lg px-3 py-2">
                    <CheckIcon />
                    <span className="text-white font-bold text-sm">{s.num}</span>
                    <span className="text-slate-400 text-xs">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
