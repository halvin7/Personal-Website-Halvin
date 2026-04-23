import { SKILLS } from '../data'
import { useReveal } from '../hooks/useReveal'
import { cn } from '../lib/utils'
import { SectionHeader } from '../components/ui/SectionHeader'

export default function Skills() {
  const { ref, visible } = useReveal()

  return (
    <section id="skills" className="py-24 bg-[#0f0f1e]">
      <div
        ref={ref}
        className={cn('max-w-7xl mx-auto px-6 transition-all duration-700', visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8')}
      >
        <SectionHeader tag="MY SKILLS" title="Technologies I work with" subtitle center />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-12">
          {SKILLS.map((skill, i) => (
            <div
              key={skill.name}
              className="group bg-[#141428] border border-[rgba(99,102,241,0.12)] rounded-xl p-5 flex flex-col items-center gap-3 transition-all duration-300 hover:border-[rgba(99,102,241,0.4)] hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(99,102,241,0.12)] cursor-default"
              style={{ transitionDelay: visible ? `${i * 40}ms` : '0ms' }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-lg font-bold font-mono transition-transform duration-200 group-hover:scale-110"
                style={{ background: skill.bg, color: skill.color }}
              >
                {skill.letter}
              </div>
              <span className="text-xs font-medium text-slate-400 group-hover:text-slate-200 transition-colors text-center leading-tight">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
