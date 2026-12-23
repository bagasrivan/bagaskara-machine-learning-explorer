import { Search, X } from 'lucide-react'

export default function AlgorithmFilters({
  query, onQueryChange, category, onCategoryChange, input, onInputChange,
  categories, inputs, resultCount, totalCount,
}) {
  const hasFilters = query || category || input
  return (
    <div className="surface-card mb-4 p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="relative min-w-0 flex-1">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Search model name..." aria-label="Search model name" className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:focus:bg-slate-900" />
        </label>
        <div className="grid grid-cols-2 gap-3 sm:flex">
          <select aria-label="Filter by category" value={category} onChange={(event) => onCategoryChange(event.target.value)} className="h-10 min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-600 outline-none focus:border-blue-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 sm:w-44">
            <option value="">All categories</option>{categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <select aria-label="Filter by input type" value={input} onChange={(event) => onInputChange(event.target.value)} className="h-10 min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-600 outline-none focus:border-blue-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 sm:w-44">
            <option value="">All input types</option>{inputs.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <p className="mr-auto text-[11px] text-slate-400">Showing <span className="font-semibold text-slate-600 dark:text-slate-300">{resultCount}</span> of {totalCount} algorithms</p>
        {query && <button type="button" onClick={() => onQueryChange('')} className="filter-pill">{query}<X size={12} /></button>}
        {category && <button type="button" onClick={() => onCategoryChange('')} className="filter-pill">{category}<X size={12} /></button>}
        {input && <button type="button" onClick={() => onInputChange('')} className="filter-pill">{input}<X size={12} /></button>}
        {hasFilters && <button type="button" onClick={() => { onQueryChange(''); onCategoryChange(''); onInputChange('') }} className="inline-flex items-center gap-1 px-2 py-1 text-[10px] font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400">Clear all</button>}
      </div>
    </div>
  )
}
