'use client'

import { useState } from 'react'
import { ArrowLeft, Check, ChevronDown, ChevronUp, Code2, Copy, Lightbulb, Minus, Tags } from 'lucide-react'
import Link from 'next/link'

function DetailList({ title, items, icon: Icon, tone, bulletTone }) {
  return <section className="surface-card p-5 sm:p-6">
    <div className="mb-4 flex items-center gap-2.5">
      <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${tone}`}><Icon size={16} /></span>
      <h2 className="text-sm font-semibold text-slate-900 dark:text-white">{title}</h2>
    </div>
    {items ? <ul className="space-y-2.5">{items.map((item) => <li key={item} className="flex gap-2.5 text-xs leading-5 text-slate-600 dark:text-slate-300"><Icon size={14} className={`mt-0.5 shrink-0 ${bulletTone}`} />{item}</li>)}</ul> : <p className="text-xs leading-5 text-slate-400">Detail {title.toLowerCase()} belum tersedia pada sumber data.</p>}
  </section>
}

export default function AlgorithmDetail({ algorithm, detail }) {
  const [copyStatus, setCopyStatus] = useState('')
  const [codeOpen, setCodeOpen] = useState(true)
  const pythonCode = detail?.python?.replaceAll('\\n', '\n')

  async function copyPythonCode() {
    if (!pythonCode) return

    try {
      await navigator.clipboard.writeText(pythonCode)
      setCopyStatus('Code copied to clipboard.')
    } catch {
      setCopyStatus('Copy unavailable. Select the code and copy it manually.')
    }
  }

  return (
    <div className="mx-auto max-w-5xl">
      <Link href={`/${algorithm.task === 'Association Rule Learning' ? 'association-rule' : algorithm.task.toLowerCase()}`} className="mb-5 inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition hover:text-blue-600 dark:hover:text-blue-400"><ArrowLeft size={15} /> Back to {algorithm.task}</Link>
      <div className="surface-card animate-enter overflow-hidden">
        <div className="border-b border-slate-100 bg-gradient-to-r from-blue-50/80 to-white px-5 py-7 dark:border-slate-800 dark:from-blue-950/30 dark:to-slate-900 sm:px-8 sm:py-9">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400"><Tags size={14} /> {algorithm.task}</div>
          <h1 className="mt-3 font-display text-2xl tracking-tight text-slate-900 dark:text-white sm:text-3xl">{algorithm.name}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">{detail?.description ?? 'Deskripsi singkat belum tersedia pada sumber data untuk algoritma ini.'}</p>
          <div className="mt-5 flex flex-wrap gap-2">{algorithm.categories.map((category) => <span key={category} className="badge">{category}</span>)}{algorithm.inputs.map((input) => <span key={input} className="input-badge">{input}</span>)}</div>
        </div>
        <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-8">
          <section className="surface-muted p-5 sm:col-span-2">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white"><Lightbulb size={16} className="text-amber-500" /> How it works</h2>
            <p className="mt-3 text-xs leading-6 text-slate-600 dark:text-slate-300">{detail?.howItWorks ?? 'Informasi cara kerja belum tersedia pada sumber data.'}</p>
          </section>
          <DetailList title="Advantages" items={detail?.advantages} icon={Check} bulletTone="text-emerald-500" tone="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300" />
          <DetailList title="Disadvantages" items={detail?.disadvantages} icon={Minus} bulletTone="text-amber-500" tone="bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300" />
          <section className="surface-card p-5 sm:col-span-2 sm:p-6">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Common use cases</h2>
            {detail?.useCases ? <div className="mt-4 flex flex-wrap gap-2">{detail.useCases.map((item) => <span key={item} className="rounded-lg bg-slate-100 px-3 py-2 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">{item}</span>)}</div> : <p className="mt-3 text-xs leading-5 text-slate-400">Use case belum tersedia pada sumber data.</p>}
          </section>
          <section className="surface-card overflow-hidden sm:col-span-2">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
              <div className="flex items-center gap-2"><Code2 size={16} className="text-blue-600 dark:text-blue-400" /><h2 className="text-sm font-semibold text-slate-900 dark:text-white">Python implementation</h2></div>
              <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => setCodeOpen((value) => !value)} disabled={!pythonCode} className="icon-button h-8 w-8 disabled:cursor-not-allowed disabled:opacity-40" aria-label={codeOpen ? 'Collapse Python example' : 'Expand Python example'}>
                  {codeOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                <button type="button" onClick={copyPythonCode} disabled={!pythonCode} className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 text-[10px] font-medium text-slate-600 transition hover:border-blue-200 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:text-blue-400">
                  {copyStatus === 'Code copied to clipboard.' ? <Check size={13} /> : <Copy size={13} />}
                  {copyStatus === 'Code copied to clipboard.' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
            {pythonCode ? <>
              <p className="border-b border-slate-800 bg-slate-950 px-5 py-2 text-[10px] leading-5 text-slate-400">
                Library: {detail.pythonLibrary}. {algorithm.id === 'eclat'
                  ? 'The standalone example uses transaction sets and an absolute minimum support count.'
                  : detail.pythonLibrary === 'mlxtend'
                    ? 'transactions should be a one-hot encoded pandas DataFrame.'
                    : algorithm.id === 'fuzzy-c-means'
                      ? 'X is samples by features; c-means expects features by samples.'
                      : 'X values should be numeric features; encode text or image data before fitting.'}
              </p>
              {codeOpen && <pre className="overflow-x-auto bg-slate-950 p-5 text-xs leading-6 text-slate-200"><code>{pythonCode}</code></pre>}
              <p role="status" aria-live="polite" className={`px-5 pb-4 pt-2 text-[10px] ${copyStatus.includes('unavailable') ? 'text-amber-400' : 'text-emerald-400'}`}>{copyStatus}</p>
            </> : <p className="p-5 text-xs leading-5 text-slate-400">Contoh implementasi Python belum tersedia untuk algoritma ini.</p>}
          </section>
        </div>
      </div>
    </div>
  )
}
