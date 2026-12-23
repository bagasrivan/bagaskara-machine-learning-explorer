'use client'

import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Database } from 'lucide-react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import AlgorithmFilters from '../components/algorithms/AlgorithmFilters'
import AlgorithmTable from '../components/algorithms/AlgorithmTable'
import { algorithmsByTask, taskLabels } from '../data/algorithms'

const PAGE_SIZE = 8

export default function AlgorithmList({ taskKey }) {
  const algorithms = algorithmsByTask[taskKey]
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const [category, setCategory] = useState('')
  const [input, setInput] = useState('')
  const [sortDirection, setSortDirection] = useState('asc')
  const [page, setPage] = useState(1)
  const query = searchParams.get('search') ?? ''
  const categories = useMemo(() => [...new Set(algorithms.flatMap(({ categories: values }) => values))].sort(), [algorithms])
  const inputs = useMemo(() => [...new Set(algorithms.flatMap(({ inputs: values }) => values))].sort(), [algorithms])
  const filtered = useMemo(() => algorithms
    .filter(({ name }) => name.toLowerCase().includes(query.trim().toLowerCase()))
    .filter(({ categories: values }) => !category || values.includes(category))
    .filter(({ inputs: values }) => !input || values.includes(input))
    .sort((a, b) => a.name.localeCompare(b.name) * (sortDirection === 'asc' ? 1 : -1)),
  [algorithms, category, input, query, sortDirection])
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const pageAlgorithms = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  function updateQuery(value) {
    const next = new URLSearchParams(searchParams.toString())
    if (value) next.set('search', value)
    else next.delete('search')
    const queryString = next.toString()
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false })
    setPage(1)
  }

  return (
    <div className="animate-enter space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div><p className="text-[10px] font-semibold tracking-[0.16em] text-blue-600 dark:text-blue-400">ALGORITHM LIBRARY</p><h2 className="mt-2 font-display text-3xl tracking-tight text-slate-900 dark:text-white">{taskLabels[taskKey]}</h2><p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">Browse and filter algorithms by category and supported input type.</p></div>
        <div className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-3 py-2 text-[11px] font-medium text-slate-500 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 sm:self-auto"><Database size={14} className="text-blue-500" />{algorithms.length} models</div>
      </div>
      <div>
        <AlgorithmFilters query={query} onQueryChange={updateQuery} category={category} onCategoryChange={(value) => { setCategory(value); setPage(1) }} input={input} onInputChange={(value) => { setInput(value); setPage(1) }} categories={categories} inputs={inputs} resultCount={filtered.length} totalCount={algorithms.length} />
        <AlgorithmTable algorithms={pageAlgorithms} onSort={() => setSortDirection((value) => value === 'asc' ? 'desc' : 'asc')} sortDirection={sortDirection} />
        {filtered.length > 0 && <div className="mt-4 flex items-center justify-between">
          <p className="text-[11px] text-slate-400">Page {currentPage} of {pageCount}</p>
          <div className="flex items-center gap-2">
            <button disabled={currentPage === 1} onClick={() => setPage((value) => value - 1)} className="pager-button"><ChevronLeft size={15} /> Previous</button>
            <button disabled={currentPage === pageCount} onClick={() => setPage((value) => value + 1)} className="pager-button">Next <ChevronRight size={15} /></button>
          </div>
        </div>}
      </div>
    </div>
  )
}
