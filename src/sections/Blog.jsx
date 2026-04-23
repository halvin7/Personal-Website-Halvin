import { useReveal } from '../hooks/useReveal'
import { cn } from '../lib/utils'

const POSTS = [
  {
    tag: 'Best Practices',
    title: 'Clean Code in .NET: Principles I Follow Daily',
    excerpt: 'A deep dive into the practices that keep enterprise .NET codebases maintainable and scalable over time.',
    date: 'Nov 2024',
    readTime: '5 min read',
    color: 'text-purple-300 bg-purple-500/10 border-purple-500/20',
  },
  {
    tag: 'React',
    title: 'Building Performant React Apps for Enterprise',
    excerpt: 'Lessons learned from building large-scale React frontends, from memoization to code splitting.',
    date: 'Oct 2024',
    readTime: '7 min read',
    color: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/20',
  },
  {
    tag: 'SQL',
    title: 'SQL Query Optimization: Real-World Techniques',
    excerpt: 'How I reduced query times by 40% in a production HR system using indexing and execution plan analysis.',
    date: 'Sep 2024',
    readTime: '6 min read',
    color: 'text-amber-300 bg-amber-500/10 border-amber-500/20',
  },
]

function BlogCard({ post, index }) {
  const { ref, visible } = useReveal()
  return (
    <div
      ref={ref}
      className={cn(
        'group bg-[#141428] border border-[rgba(99,102,241,0.12)] rounded-xl p-6 transition-all duration-500 hover:border-[rgba(99,102,241,0.4)] hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(99,102,241,0.1)] cursor-pointer',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <span className={cn('text-xs font-semibold px-2.5 py-1 rounded border mb-4 inline-block', post.color)}>
        {post.tag}
      </span>
      <h3 className="text-white font-bold text-base mb-2 group-hover:text-indigo-300 transition-colors leading-snug">
        {post.title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-4">{post.excerpt}</p>
      <div className="flex items-center justify-between text-xs text-slate-600 border-t border-slate-800 pt-4">
        <span>{post.date}</span>
        <span>{post.readTime}</span>
      </div>
    </div>
  )
}

export default function Blog() {
  const { ref, visible } = useReveal()
  return (
    <section id="blog" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className={cn('flex items-end justify-between mb-12 transition-all duration-700', visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8')}>
          <div>
            <span className="text-xs font-bold tracking-widest uppercase text-indigo-400 mb-2 block">BLOG</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Latest articles</h2>
            <div className="w-12 h-0.5 bg-indigo-500 rounded-full mt-3" />
          </div>
          <button className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 text-sm hover:text-white hover:border-indigo-500 transition-all duration-200">
            View All Posts
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {POSTS.map((p, i) => <BlogCard key={p.title} post={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}
