import { cn } from '../../lib/utils'

export function Badge({ children, variant = 'default', className }) {
  const variants = {
    default: 'bg-[rgba(99,102,241,0.12)] text-indigo-300 border border-[rgba(99,102,241,0.25)]',
    outline: 'border border-slate-600 text-slate-400',
    accent: 'bg-indigo-600 text-white',
  }
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium', variants[variant], className)}>
      {children}
    </span>
  )
}
