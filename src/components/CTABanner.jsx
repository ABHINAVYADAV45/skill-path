import { Link } from 'react-router-dom'

export default function CTABanner() {
  return (
    <section className="bg-gradient-to-r from-slate-900 to-slate-950 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/30 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Ready to explore</p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Begin your next learning chapter with SkillPath.
          </h2>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Contact our team
        </Link>
      </div>
    </section>
  )
}
