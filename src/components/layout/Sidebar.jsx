'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Boxes, ChartNoAxesCombined, LayoutDashboard, ListTree, Shapes, X,
} from 'lucide-react'
import { algorithmsByTask } from '../../data/algorithms'

const primaryLinks = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/classification', label: 'Classification', icon: Shapes, taskKey: 'classification' },
  { to: '/regression', label: 'Regression', icon: ChartNoAxesCombined, taskKey: 'regression' },
  { to: '/clustering', label: 'Clustering', icon: Boxes, taskKey: 'clustering' },
  { to: '/association-rule', label: 'Association Rule Learning', icon: ListTree, taskKey: 'associationRule' },
]

export default function Sidebar({ open, onClose }) {
  const pathname = usePathname()
  const linkClass = (to) => `nav-link ${pathname === to ? 'nav-link-active' : ''}`

  return (
    <>
      {open && <button aria-label="Close navigation" onClick={onClose} className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="flex h-[76px] items-center justify-between border-b border-slate-200/80 px-6 dark:border-slate-800">
          <Link href="/" onClick={onClose} className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/20">
              <ChartNoAxesCombined size={19} strokeWidth={2.2} />
            </span>
            <span className="max-w-[150px] text-[13px] font-bold leading-4 tracking-tight text-slate-900 dark:text-white">Machine Learning Explorer</span>
          </Link>
          <button onClick={onClose} aria-label="Close navigation" className="icon-button lg:hidden"><X size={19} /></button>
        </div>
        <nav className="flex-1 px-3 py-6">
          <p className="nav-section-label">WORKSPACE</p>
          <div className="mt-2 space-y-1">
            {primaryLinks.map(({ to, label, icon: Icon, taskKey }) => (
              <Link key={to} href={to} onClick={onClose} className={linkClass(to)}>
                <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
                {taskKey && <span className="ml-auto rounded-md bg-slate-100 px-1.5 py-0.5 text-[9px] tabular-nums text-slate-400 dark:bg-slate-800 dark:text-slate-500">{algorithmsByTask[taskKey].length}</span>}
              </Link>
            ))}
          </div>
        </nav>
      </aside>
    </>
  )
}
