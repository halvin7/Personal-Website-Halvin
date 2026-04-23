export function SectionHeader({ tag, title, subtitle, center = false }) {
  return (
    <div className={center ? 'text-center mb-12' : 'mb-12'}>
      <span className="text-xs font-semibold tracking-widest uppercase text-indigo-400 mb-2 block">
        {tag}
      </span>
      <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-3">
        {title}
      </h2>
      {subtitle && (
        <div className={`w-12 h-0.5 bg-indigo-500 rounded-full ${center ? 'mx-auto mt-2' : 'mt-2'}`} />
      )}
    </div>
  )
}
