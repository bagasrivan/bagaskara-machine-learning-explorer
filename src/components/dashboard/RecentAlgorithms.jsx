import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Boxes } from 'lucide-react'
import Link from 'next/link'
import { algorithmsByTask, allAlgorithms, taskLabels } from '../../data/algorithms'

const taskOptions = [
  { key: 'all', label: 'All models', href: '/classification' },
  { key: 'classification', label: 'Classification', href: '/classification' },
  { key: 'regression', label: 'Regression', href: '/regression' },
  { key: 'clustering', label: 'Clustering', href: '/clustering' },
  { key: 'associationRule', label: 'Association', href: '/association-rule' },
]

export default function RecentAlgorithms() {
  const [selectedTask, setSelectedTask] = useState('all')
  const algorithms = selectedTask === 'all' ? allAlgorithms : algorithmsByTask[selectedTask]
  const visibleAlgorithms = selectedTask === 'all'
    ? Object.values(algorithmsByTask).map((taskAlgorithms) => taskAlgorithms[0])
    : algorithms.slice(0, 5)
  const selectedLabel = taskOptions.find(({ key }) => key === selectedTask)?.label

  return (
    <section className="surface-card overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-4 dark:border-slate-800 sm:px-6">
       <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg text-slate-900 dark:text-white">Explore the library</h2>
          <p className="mt-1 text-[11px] text-slate-400">Browse a few models by learning task</p>
        </div>
        <span className="hidden items-center gap-1.5 text-[10px] text-slate-400 sm:inline-flex"><Boxes size={14} />{algorithms.length} models</span>
       </div>
       <div className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-0.5">
         {taskOptions.map(({ key, label }) => <button key={key} type="button" aria-pressed={selectedTask === key} onClick={() => setSelectedTask(key)} className={`shrink-0 rounded-lg px-3 py-1.5 text-[10px] font-medium transition ${selectedTask === key ? 'bg-slate-900 text-white shadow-sm dark:bg-slate-100 dark:text-slate-900' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'}`}>{label}</button>)}
       </div>
      </div>
      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {visibleAlgorithms.map((algorithm, index) => (
          <Link href={`/algorithms/${algorithm.id}`} key={algorithm.id} className="group flex items-center gap-3 px-5 py-3.5 transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40 sm:px-6">
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[10px] font-semibold ${index === 0 ? 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300'}`}>{String(index + 1).padStart(2, '0')}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-semibold text-slate-800 dark:text-slate-100">{algorithm.name}</span>
              <span className="mt-1 block truncate text-[10px] text-slate-400">{algorithm.categories.join(' · ')}</span>
            </span>
            <span className="hidden text-[10px] text-slate-500 sm:block">{selectedTask === 'all' ? algorithm.task : taskLabels[selectedTask]}</span>
            <ArrowUpRight size={15} className="text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        ))}
      </div>
      <div className="border-t border-slate-100 px-5 py-3 dark:border-slate-800 sm:px-6">
        <Link href={taskOptions.find(({ key }) => key === selectedTask)?.href ?? '/classification'} className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-blue-600 transition hover:gap-2.5 dark:text-blue-400">
          {selectedTask === 'all' ? 'Start with a task' : `Browse ${selectedLabel}`} <ArrowRight size={13} />
        </Link>
      </div>
    </section>
  )
}
