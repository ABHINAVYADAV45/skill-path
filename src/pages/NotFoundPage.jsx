import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-950 px-4 text-slate-100">
      <div className="max-w-2xl rounded-3xl border border-slate-800 bg-slate-900/90 p-10 text-center shadow-2xl shadow-slate-950/40">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Page not found</p>
        <h1 className="mt-6 text-4xl font-semibold text-white">404 — We couldn’t find that page.</h1>
        <p className="mt-4 text-slate-400">The link may be broken or the page may have moved. Let’s bring you back home.</p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Back to Home
        </Link>
      </div>
    </main>
  )
}
