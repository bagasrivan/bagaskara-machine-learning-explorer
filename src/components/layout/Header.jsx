'use client'

import { Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { allAlgorithms } from '../../data/algorithms'
import { usePathname, useRouter } from 'next/navigation'

const titles = {
  '/': 'Overview',
  '/classification': 'Classification',
  '/regression': 'Regression',
  '/clustering': 'Clustering',
  '/association-rule': 'Association Rule Learning',
}

export default function Header({ dark, onToggleTheme, onOpenMenu }) {
  const pathname = usePathname()
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const searchInputRef = useRef(null)
  const matches = useMemo(() => query.trim()
    ? allAlgorithms.filter((algorithm) => algorithm.name.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 5)
    : [], [query])
  const title = titles[pathname] ?? (pathname.startsWith('/algorithms/') ? 'Algorithm detail' : 'Overview')

  useEffect(() => {
    function handleShortcut(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (window.innerWidth < 640) setMobileSearchOpen(true)
        else searchInputRef.current?.focus()
      }
      if (event.key === 'Escape') {
        setMobileSearchOpen(false)
        setFocused(false)
      }
    }

    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  function openAlgorithm(algorithm) {
    router.push(`/algorithms/${algorithm.id}`)
    setQuery('')
    setFocused(false)
    setMobileSearchOpen(false)
  }

  function submitSearch(event) {
    event.preventDefault()
    if (matches[0]) {
      openAlgorithm(matches[0])
    } else if (query.trim()) {
      router.push(`/classification?search=${encodeURIComponent(query.trim())}`)
      setFocused(false)
      setMobileSearchOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between gap-4 border-b border-slate-200/80 bg-white/90 px-4 shadow-[0_2px_12px_rgba(15,23,42,0.025)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90 dark:shadow-black/10 sm:px-7 lg:px-9">
      <div className="flex min-w-0 items-center gap-3">
        <button onClick={onOpenMenu} aria-label="Open navigation" className="icon-button lg:hidden"><Menu size={20} /></button>
        <div className="min-w-0">
          <p className="hidden text-[11px] font-medium text-slate-400 sm:block">Machine Learning Explorer <span className="px-1 text-slate-300">/</span> {title}</p>
          <h1 className="truncate text-base font-semibold text-slate-900 dark:text-slate-100 sm:mt-0.5 sm:text-lg">{title}</h1>
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <form onSubmit={submitSearch} className="relative hidden sm:block">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input ref={searchInputRef} value={query} onChange={(event) => setQuery(event.target.value)} onFocus={() => setFocused(true)} onBlur={() => setTimeout(() => setFocused(false), 120)} placeholder="Search algorithms..." aria-label="Search algorithms" className="h-10 w-48 rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-14 text-xs text-slate-700 outline-none transition focus:border-blue-300 focus:bg-white focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:focus:bg-slate-900 md:w-60" />
          <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[9px] text-slate-400 md:block dark:border-slate-700 dark:bg-slate-800">⌘ K</kbd>
          {focused && matches.length > 0 && (
            <div className="absolute right-0 top-12 z-30 w-72 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl dark:border-slate-700 dark:bg-slate-900">
              {matches.map((algorithm) => <button type="button" key={algorithm.id} onMouseDown={() => openAlgorithm(algorithm)} className="block w-full rounded-lg px-3 py-2 text-left text-xs text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800">{algorithm.name}</button>)}
            </div>
          )}
        </form>
        <button type="button" onClick={() => { setMobileSearchOpen((value) => !value); setFocused(false) }} aria-label={mobileSearchOpen ? 'Close search' : 'Open search'} aria-expanded={mobileSearchOpen} className="icon-button sm:hidden">
          {mobileSearchOpen ? <X size={18} /> : <Search size={18} />}
        </button>
        <button onClick={onToggleTheme} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Switch to light mode' : 'Switch to dark mode'} className="icon-button h-10 w-10">
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
      {mobileSearchOpen && <form onSubmit={submitSearch} className="absolute left-3 right-3 top-[68px] z-30 rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:hidden">
        <div className="relative">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} onFocus={() => setFocused(true)} onBlur={() => setTimeout(() => setFocused(false), 120)} placeholder="Search algorithms..." aria-label="Search algorithms" className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs text-slate-700 outline-none focus:border-blue-300 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200" />
        </div>
        {focused && matches.length > 0 && <div className="mt-1 max-h-56 overflow-y-auto">
          {matches.map((algorithm) => <button type="button" key={algorithm.id} onMouseDown={() => openAlgorithm(algorithm)} className="block w-full rounded-lg px-3 py-2 text-left text-xs text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800">{algorithm.name}</button>)}
        </div>}
      </form>}
    </header>
  )
}
