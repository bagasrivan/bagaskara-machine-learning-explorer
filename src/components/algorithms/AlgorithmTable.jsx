import { ArrowDown, ArrowUp, ArrowUpDown, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

function SortIcon({ active, direction }) {
  if (!active) return <ArrowUpDown size={13} />
  return direction === 'asc' ? <ArrowUp size={13} /> : <ArrowDown size={13} />
}

export default function AlgorithmTable({ algorithms, onSort, sortDirection }) {
  if (!algorithms.length) return (
    <div className="surface-card flex min-h-[280px] flex-col items-center justify-center px-6 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800"><ArrowUpRight size={21} /></span>
      <h3 className="mt-4 text-sm font-semibold text-slate-800 dark:text-slate-100">No algorithms found</h3>
      <p className="mt-1.5 max-w-xs text-xs leading-5 text-slate-400">Try a different search term or adjust your filters to see available models.</p>
    </div>
  )

  return (
    <>
      <div className="surface-card hidden overflow-hidden md:block">
        <table className="w-full border-collapse text-left">
          <thead className="bg-slate-50/90 dark:bg-slate-800/50">
            <tr className="border-b border-slate-100 dark:border-slate-800">
              <th aria-sort={sortDirection === 'asc' ? 'ascending' : 'descending'} className="px-6 py-3.5"><button type="button" onClick={onSort} aria-label={`Sort by model name, ${sortDirection === 'asc' ? 'ascending' : 'descending'}`} className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">Model <SortIcon active direction={sortDirection} /></button></th>
              <th className="px-5 py-3.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">Category</th>
              <th className="px-5 py-3.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">Input</th>
              <th className="px-5 py-3.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">Task</th>
              <th className="w-10 px-4 py-3.5" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {algorithms.map((algorithm, index) => <tr key={algorithm.id} className={`group transition duration-150 hover:bg-blue-50/50 dark:hover:bg-blue-500/[0.04] ${index % 2 ? 'bg-slate-50/30 dark:bg-slate-950/20' : ''}`}>
              <td className="px-6 py-4"><Link href={`/algorithms/${algorithm.id}`} className="text-xs font-semibold text-slate-800 transition group-hover:text-blue-700 dark:text-slate-100 dark:group-hover:text-blue-300">{algorithm.name}</Link></td>
              <td className="px-5 py-4"><div className="flex flex-wrap gap-1.5">{algorithm.categories.map((category) => <span key={category} className="badge">{category}</span>)}</div></td>
              <td className="px-5 py-4"><div className="flex flex-wrap gap-1.5">{algorithm.inputs.map((input) => <span key={input} className="input-badge">{input}</span>)}</div></td>
              <td className="px-5 py-4"><span className="text-[11px] text-slate-500 dark:text-slate-400">{algorithm.task}</span></td>
              <td className="px-4 py-4"><Link aria-label={`View ${algorithm.name}`} href={`/algorithms/${algorithm.id}`} className="flex h-7 w-7 items-center justify-center rounded-md text-slate-400 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-within:opacity-100 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-500/10"><ArrowUpRight size={15} /></Link></td>
            </tr>)}
          </tbody>
        </table>
      </div>
      <div className="space-y-3 md:hidden">
        {algorithms.map((algorithm) => <article key={algorithm.id} className="surface-card p-4 transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:hover:border-slate-700">
          <div className="flex items-start justify-between gap-3">
            <Link href={`/algorithms/${algorithm.id}`} className="text-sm font-semibold text-slate-800 dark:text-slate-100">{algorithm.name}</Link>
            <Link aria-label={`View ${algorithm.name}`} href={`/algorithms/${algorithm.id}`} className="text-slate-400"><ArrowUpRight size={17} /></Link>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">{algorithm.categories.map((category) => <span key={category} className="badge">{category}</span>)}</div>
          <div className="mt-3 flex flex-wrap gap-1.5">{algorithm.inputs.map((input) => <span key={input} className="input-badge">{input}</span>)}</div>
          <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">{algorithm.task}</p>
        </article>)}
      </div>
    </>
  )
}
