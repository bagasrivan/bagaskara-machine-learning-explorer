export default function StatCard({ label, value, note, icon: Icon, tone = 'blue' }) {
  const tones = {
    blue: 'bg-blue-50 text-blue-600 ring-blue-100 dark:bg-blue-500/10 dark:text-blue-300 dark:ring-blue-500/10',
    violet: 'bg-violet-50 text-violet-600 ring-violet-100 dark:bg-violet-500/10 dark:text-violet-300 dark:ring-violet-500/10',
    cyan: 'bg-cyan-50 text-cyan-700 ring-cyan-100 dark:bg-cyan-500/10 dark:text-cyan-300 dark:ring-cyan-500/10',
    amber: 'bg-amber-50 text-amber-700 ring-amber-100 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/10',
  }
  const accent = {
    blue: 'bg-blue-500',
    violet: 'bg-violet-500',
    cyan: 'bg-cyan-500',
    amber: 'bg-amber-500',
  }
  return (
    <article className="surface-card group relative overflow-hidden p-5 transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/50 dark:hover:border-slate-700 dark:hover:shadow-black/20">
      <span className={`absolute inset-x-0 top-0 h-0.5 ${accent[tone]}`} />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-3 font-display text-3xl leading-none tracking-tight text-slate-900 dark:text-white">{value}</p>
        </div>
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ring-1 transition duration-200 group-hover:rotate-[-5deg] group-hover:scale-105 ${tones[tone]}`}><Icon size={19} strokeWidth={1.9} /></span>
      </div>
      <p className="mt-4 text-[10px] text-slate-400 dark:text-slate-500">{note}</p>
    </article>
  )
}
