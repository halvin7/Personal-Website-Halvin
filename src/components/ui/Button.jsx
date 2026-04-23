import { cn } from '../../lib/utils'

export function Button({ children, variant = 'primary', size = 'md', className, ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-200 cursor-pointer border-0 font-sans'
  const variants = {
    primary: 'bg-indigo-600 text-white hover:bg-indigo-500 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(99,102,241,0.35)]',
    outline: 'bg-transparent text-slate-200 border border-slate-600 hover:border-indigo-500 hover:bg-[rgba(99,102,241,0.08)]',
    ghost: 'bg-transparent text-slate-400 hover:text-white hover:bg-white/5',
  }
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base',
  }
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  )
}
