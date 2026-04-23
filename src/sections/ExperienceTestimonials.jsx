import { EXPERIENCE, TESTIMONIALS } from '../data'
import { useReveal } from '../hooks/useReveal'
import { cn } from '../lib/utils'

function TimelineItem({ exp, index }) {
  const { ref, visible } = useReveal()
  return (
    <div
      ref={ref}
      className={cn(
        'relative pl-8 pb-10 last:pb-0 transition-all duration-700',
        visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
      )}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {/* Line */}
      <div className="absolute left-[5px] top-5 bottom-0 w-px bg-[rgba(99,102,241,0.2)] last:hidden" />
      {/* Dot */}
      <div className={cn(
        'absolute left-0 top-1 w-3 h-3 rounded-full border-2 border-[#0d0d1a] z-10',
        exp.active ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.6)]' : 'bg-slate-600'
      )} />

      <div className="bg-[#141428] border border-[rgba(99,102,241,0.12)] rounded-xl p-5 hover:border-[rgba(99,102,241,0.3)] transition-colors duration-200">
        <div className="flex items-start justify-between gap-3 mb-1 flex-wrap">
          <span className={cn(
            'text-xs font-bold px-2.5 py-1 rounded-full',
            exp.active ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/25' : 'bg-slate-800 text-slate-400 border border-slate-700'
          )}>
            {exp.period}
          </span>
          {exp.active && (
            <span className="flex items-center gap-1.5 text-xs text-green-400">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Present
            </span>
          )}
        </div>
        <h3 className="text-white font-bold text-base mt-2">{exp.role}</h3>
        <p className="text-indigo-400 text-sm font-medium mb-3">{exp.company}</p>
        <p className="text-slate-400 text-sm leading-relaxed">{exp.desc}</p>
      </div>
    </div>
  )
}

function TestimonialCard({ t, index }) {
  const { ref, visible } = useReveal()
  return (
    <div
      ref={ref}
      className={cn(
        'bg-[#141428] border border-[rgba(99,102,241,0.12)] rounded-xl p-6 hover:border-[rgba(99,102,241,0.3)] transition-all duration-500',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      )}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {/* Quote icon */}
      <svg width="28" height="28" viewBox="0 0 24 24" fill="rgba(99,102,241,0.35)" className="mb-4">
        <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1zm12 0c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>
      </svg>
      <p className="text-slate-300 text-sm leading-relaxed mb-5 italic">"{t.quote}"</p>
      <div className="flex items-center gap-3 border-t border-slate-800 pt-4">
        <div className={cn('w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0', t.color)}>
          {t.avatar}
        </div>
        <div>
          <p className="text-white text-sm font-semibold">{t.name}</p>
          <p className="text-slate-500 text-xs">{t.title}</p>
        </div>
      </div>
    </div>
  )
}

export default function ExperienceTestimonials() {
  const { ref: expRef, visible: expVisible } = useReveal()
  const { ref: testRef, visible: testVisible } = useReveal()

  return (
    <section id="experience" className="py-24 bg-[#0f0f1e]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">

          {/* Experience */}
          <div>
            <div ref={expRef} className={cn('mb-10 transition-all duration-700', expVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8')}>
              <span className="text-xs font-bold tracking-widest uppercase text-indigo-400 mb-2 block">EXPERIENCE</span>
              <h2 className="text-3xl font-bold text-white">My professional journey</h2>
              <div className="w-12 h-0.5 bg-indigo-500 rounded-full mt-3" />
            </div>
            <div>
              {EXPERIENCE.map((exp, i) => <TimelineItem key={exp.role} exp={exp} index={i} />)}
            </div>
          </div>

          {/* Testimonials */}
          <div>
            <div ref={testRef} className={cn('mb-10 transition-all duration-700', testVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8')}>
              <span className="text-xs font-bold tracking-widest uppercase text-indigo-400 mb-2 block">TESTIMONIALS</span>
              <h2 className="text-3xl font-bold text-white">What clients say</h2>
              <div className="w-12 h-0.5 bg-indigo-500 rounded-full mt-3" />
            </div>
            <div className="space-y-5">
              {TESTIMONIALS.map((t, i) => <TestimonialCard key={t.name} t={t} index={i} />)}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
