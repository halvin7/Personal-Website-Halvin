import { PROJECTS } from '../data'
import { useReveal } from '../hooks/useReveal'
import { cn } from '../lib/utils'
import { SectionHeader } from '../components/ui/SectionHeader'

const ExternalIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
)

const LockIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0110 0v4"/>
  </svg>
)

function ProjectCard({ project, index }) {
  const { ref, visible } = useReveal()
  const colors = {
    'Enterprise': 'text-purple-300 bg-purple-500/10 border-purple-500/20',
    'Manufacturing': 'text-cyan-300 bg-cyan-500/10 border-cyan-500/20',
    'Internal Tool': 'text-amber-300 bg-amber-500/10 border-amber-500/20',
  }

  return (
    <div
      ref={ref}
      className={cn(
        'group bg-[#141428] border border-[rgba(99,102,241,0.12)] rounded-xl overflow-hidden transition-all duration-500',
        'hover:border-[rgba(99,102,241,0.4)] hover:-translate-y-1.5 hover:shadow-[0_16px_48px_rgba(99,102,241,0.12)]',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Project preview */}
      <div className="relative aspect-video bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0d0d1a] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-30" />
        <div className="relative text-center p-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center mx-auto mb-2">
            <span className="text-indigo-400 font-bold font-mono text-base">&lt;/&gt;</span>
          </div>
          <p className="text-slate-500 text-xs">Enterprise Project</p>
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <span className={cn('text-xs font-semibold px-2 py-0.5 rounded border mb-2 inline-block', colors[project.type] || colors['Enterprise'])}>
              {project.type}
            </span>
            <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors">
              {project.title}
            </h3>
          </div>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-white hover:border-indigo-500 transition-all flex-shrink-0 ml-2">
            {project.href ? <ExternalIcon /> : <LockIcon />}
          </button>
        </div>

        <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.desc}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <span key={t} className="text-xs px-2.5 py-1 rounded bg-[rgba(99,102,241,0.1)] border border-[rgba(99,102,241,0.2)] text-indigo-300 font-medium">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const { ref, visible } = useReveal()

  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className={cn('flex items-end justify-between mb-12 transition-all duration-700', visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8')}
        >
          <div>
            <span className="text-xs font-bold tracking-widest uppercase text-indigo-400 mb-2 block">
              FEATURED PROJECTS
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Some things I've built
            </h2>
            <div className="w-12 h-0.5 bg-indigo-500 rounded-full mt-3" />
          </div>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 text-sm hover:text-white hover:border-indigo-500 transition-all duration-200 whitespace-nowrap"
          >
            View All Projects
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => <ProjectCard key={p.title} project={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}
