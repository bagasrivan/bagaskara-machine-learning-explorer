'use client'

import { useMemo } from 'react'
import { Activity, ArrowRight, Boxes, Database, ListChecks } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import StatCard from '../components/dashboard/StatCard'
import OverviewCharts from '../components/dashboard/OverviewCharts'
import RecentAlgorithms from '../components/dashboard/RecentAlgorithms'
import { allAlgorithms } from '../data/algorithms'

export default function Overview() {
  const stats = useMemo(() => {
    const categories = new Set(allAlgorithms.flatMap(({ categories: values }) => values))
    const inputs = new Set(allAlgorithms.flatMap(({ inputs: values }) => values))
    const tasks = new Set(allAlgorithms.map(({ task }) => task))
    return { algorithms: allAlgorithms.length, categories: categories.size, inputs: inputs.size, tasks: tasks.size }
  }, [])

  return (
    <div className="animate-enter space-y-7">
      <div className="hero-panel relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-white via-white to-blue-50 px-5 py-6 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-blue-950/30 sm:px-7 sm:py-7">
        <div className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full border border-blue-100/80 dark:border-blue-900/50" />
        <div className="pointer-events-none absolute -right-1 top-1 h-40 w-40 rounded-full border border-blue-100/70 dark:border-blue-900/40" />
        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-blue-600 dark:text-blue-400"><span className="h-1.5 w-1.5 rounded-full bg-blue-500" /> YOUR ML REFERENCE CENTER</p>
          <h2 className="mt-2 font-display text-[27px] leading-tight tracking-tight text-slate-900 dark:text-white sm:text-3xl">Machine Learning Overview</h2>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">A considered guide to the algorithms and learning tasks in your library.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Image src="/ml-explorer-logo.jpg" alt="Machine Learning Explorer logo" width={112} height={112} className="hidden h-24 w-24 rounded-2xl object-cover shadow-lg shadow-slate-900/10 ring-1 ring-slate-900/10 sm:block" />
          <span className="inline-flex items-center gap-2 rounded-lg border border-white/80 bg-white/80 px-3 py-2 text-[11px] font-medium text-slate-500 shadow-sm dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {allAlgorithms.length} curated models
          </span>
          <Link href="/classification" className="inline-flex h-9 items-center gap-2 rounded-lg bg-blue-600 px-3.5 text-[11px] font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 hover:shadow-md">
            Explore library <ArrowRight size={14} />
          </Link>
        </div>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Algorithms" value={stats.algorithms} note="Models in the reference library" icon={Database} tone="blue" />
        <StatCard label="Machine Learning Tasks" value={stats.tasks} note="Distinct learning tasks covered" icon={ListChecks} tone="violet" />
        <StatCard label="Algorithm Categories" value={stats.categories} note="Unique algorithm classifications" icon={Boxes} tone="cyan" />
        <StatCard label="Supported Input Types" value={stats.inputs} note="Unique data input formats" icon={Activity} tone="amber" />
      </div>
      <OverviewCharts />
      <RecentAlgorithms />
    </div>
  )
}
