import { cn } from '../../lib/utils'

export function Card({ children, className, hover = true, ...props }) {
  return (
    <div
      className={cn(
        'bg-[#141428] border border-[rgba(99,102,241,0.15)] rounded-xl transition-all duration-300',
        hover && 'hover:border-[rgba(99,102,241,0.4)] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(99,102,241,0.12)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
