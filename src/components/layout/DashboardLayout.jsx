'use client'

import { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'

export default function DashboardLayout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    setDark(localStorage.getItem('ml-explorer-theme') === 'dark')
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('ml-explorer-theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <div className="min-h-screen bg-slate-50/90 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="flex min-h-screen flex-col lg:pl-[260px]">
        <Header dark={dark} onToggleTheme={() => setDark((value) => !value)} onOpenMenu={() => setMenuOpen(true)} />
        <main className="mx-auto w-full max-w-[1500px] flex-1 px-4 py-6 sm:px-7 sm:py-8 lg:px-9">
          {children}
        </main>
        <footer className="mx-auto mt-auto max-w-[1500px] border-t border-slate-200/80 px-4 py-5 text-center text-[11px] text-slate-400 dark:border-slate-800 dark:text-slate-500 sm:px-7 lg:px-9">
          © Bagaskara. All rights reserved.
        </footer>
      </div>
    </div>
  )
}
