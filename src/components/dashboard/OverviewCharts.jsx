'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from 'recharts'
import { allAlgorithms } from '../../data/algorithms'

const palette = ['#3b82f6', '#8b5cf6', '#06b6d4', '#f59e0b', '#10b981', '#ec4899', '#64748b', '#f97316']

function ChartCard({ title, subtitle, children, className = '' }) {
  return <section className={`surface-card p-5 sm:p-6 ${className}`}>
    <div className="mb-5">
      <h2 className="font-display text-base text-slate-900 dark:text-white">{title}</h2>
      <p className="mt-1 text-[11px] text-slate-400">{subtitle}</p>
    </div>
    {children}
  </section>
}

export default function OverviewCharts() {
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedInput, setSelectedInput] = useState('')
  const taskData = useMemo(() => {
    const counts = new Map()
    allAlgorithms.forEach(({ task }) => counts.set(task, (counts.get(task) ?? 0) + 1))
    return [...counts].map(([name, count]) => ({ name: name === 'Association Rule Learning' ? 'Association' : name, count }))
  }, [])
  const categoryData = useMemo(() => {
    const counts = new Map()
    allAlgorithms.forEach(({ categories }) => categories.forEach((category) => counts.set(category, (counts.get(category) ?? 0) + 1)))
    return [...counts].map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value).slice(0, 8)
  }, [])
  const inputData = useMemo(() => {
    const counts = new Map()
    allAlgorithms.forEach(({ inputs }) => inputs.forEach((input) => counts.set(input, (counts.get(input) ?? 0) + 1)))
    return [...counts].map(([name, count]) => ({ name, count }))
  }, [])
  const tickColor = 'var(--chart-tick)'
  const gridColor = 'var(--chart-grid)'
  const taskRoutes = {
    Classification: '/classification',
    Regression: '/regression',
    Clustering: '/clustering',
    Association: '/association-rule',
  }

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <ChartCard title="Algorithms by task" subtitle="Select a bar to open that task’s algorithm library">
        <div className="h-[245px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={taskData} margin={{ top: 4, right: 8, left: -22, bottom: 0 }} barSize={34}>
              <CartesianGrid vertical={false} stroke={gridColor} strokeDasharray="3 3" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 10 }} />
              <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 10 }} />
              <Tooltip cursor={{ fill: 'rgba(148,163,184,0.10)' }} contentStyle={{ borderRadius: 12, border: '1px solid var(--chart-grid)', background: 'var(--chart-bg)', color: 'var(--chart-text)', fontSize: 12 }} />
              <Bar
                dataKey="count"
                name="Algorithms"
                fill="#3b82f6"
                radius={[6, 6, 0, 0]}
                cursor="pointer"
                onClick={(entry) => {
                  const route = taskRoutes[entry?.payload?.name ?? entry?.name]
                  if (route) router.push(route)
                }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>
      <ChartCard title="Category distribution" subtitle="Select a slice or legend item to highlight a category">
        <div className="flex h-[245px] items-center">
          <div className="relative h-full min-w-0 flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="82%" paddingAngle={3} stroke="none">
                  {categoryData.map((item, index) => <Cell key={item.name} fill={palette[index % palette.length]} fillOpacity={!selectedCategory || selectedCategory === item.name ? 1 : 0.28} cursor="pointer" onClick={() => setSelectedCategory((value) => value === item.name ? '' : item.name)} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid var(--chart-grid)', background: 'var(--chart-bg)', color: 'var(--chart-text)', fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="max-w-[90px] truncate text-base font-semibold text-slate-800 dark:text-slate-100">{selectedCategory ? categoryData.find((item) => item.name === selectedCategory)?.value : categoryData.reduce((total, item) => total + item.value, 0)}</span>
              <span className="mt-0.5 text-[9px] text-slate-400">{selectedCategory ? 'models tagged' : 'top categories'}</span>
            </div>
          </div>
          <div className="hidden w-[42%] space-y-2 sm:block">
            {categoryData.map((item, index) => <button type="button" key={item.name} aria-pressed={selectedCategory === item.name} onClick={() => setSelectedCategory((value) => value === item.name ? '' : item.name)} className={`flex w-full items-center gap-2 rounded-md px-1 py-1 text-left text-[10px] transition ${selectedCategory === item.name ? 'bg-slate-100 dark:bg-slate-800' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
              <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: palette[index % palette.length] }} />
              <span className="min-w-0 flex-1 truncate text-slate-500 dark:text-slate-400">{item.name}</span>
              <span className="font-semibold text-slate-700 dark:text-slate-200">{item.value}</span>
            </button>)}
            {selectedCategory && <button type="button" onClick={() => setSelectedCategory('')} className="mt-1 text-[10px] font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400">Clear selection</button>}
          </div>
        </div>
      </ChartCard>
      <ChartCard title="Supported input types" subtitle="Select a bar to inspect the number of models supporting that data format" className="xl:col-span-2">
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={inputData} margin={{ top: 4, right: 10, left: -18, bottom: 0 }} barSize={42}>
              <CartesianGrid vertical={false} stroke={gridColor} strokeDasharray="3 3" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 10 }} />
              <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 10 }} />
              <Tooltip cursor={{ fill: 'rgba(148,163,184,0.10)' }} contentStyle={{ borderRadius: 12, border: '1px solid var(--chart-grid)', background: 'var(--chart-bg)', color: 'var(--chart-text)', fontSize: 12 }} />
              <Bar dataKey="count" name="Algorithms" radius={[6, 6, 0, 0]} cursor="pointer">
                {inputData.map((item) => <Cell key={item.name} fill={selectedInput === item.name ? '#2563eb' : '#8b5cf6'} fillOpacity={!selectedInput || selectedInput === item.name ? 1 : 0.35} onClick={() => setSelectedInput((value) => value === item.name ? '' : item.name)} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-1 flex min-h-7 items-center justify-between">
          <p aria-live="polite" className="text-[10px] text-slate-400">{selectedInput ? <><span className="font-semibold text-blue-600 dark:text-blue-400">{inputData.find((item) => item.name === selectedInput)?.count}</span> models support {selectedInput}</> : 'Input coverage across the full algorithm library'}</p>
          {selectedInput && <button type="button" onClick={() => setSelectedInput('')} className="text-[10px] font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400">Clear</button>}
        </div>
      </ChartCard>
    </div>
  )
}
