import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl text-center lg:text-left">
          <span className="inline-flex rounded-full bg-cyan-500/10 px-4 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
            AI-powered learning paths
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Discover skills, build confidence, and grow faster with AI-guided learning.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300 sm:text-xl">
            SkillPath helps learners find the right learning path for every skill with friendly guidance and a simple, modern experience.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Start learning
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
            >
              Learn more
            </Link>
          </div>
        </div>

        <div className="relative mx-auto max-w-xl rounded-3xl border border-slate-800 bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/40 lg:mx-0 lg:w-[520px]">
          <div className="space-y-4">
            <div className="rounded-3xl bg-slate-950/90 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Featured path</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Web design for beginners</h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Find the best tools, practice exercises, and step-by-step guidance to start your first project with confidence.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <p className="text-sm font-semibold text-white">Path length</p>
                <p className="mt-2 text-3xl font-bold text-cyan-400">6 weeks</p>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <p className="text-sm font-semibold text-white">Support</p>
                <p className="mt-2 text-3xl font-bold text-cyan-400">AI chat</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
