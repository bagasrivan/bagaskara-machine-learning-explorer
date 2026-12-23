import Link from 'next/link'

export default function NotFound() {
  return <div className="flex min-h-[55vh] flex-col items-center justify-center text-center"><p className="text-xs font-semibold tracking-widest text-blue-600">404</p><h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">Page not found</h2><p className="mt-2 text-xs text-slate-500">The page you're looking for doesn't exist.</p><Link href="/" className="mt-5 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700">Back to overview</Link></div>
}
