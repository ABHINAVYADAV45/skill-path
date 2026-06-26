export default function AboutPage() {
  return (
    <main className="bg-slate-950 text-slate-100">
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/30">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">About SkillPath</p>
            <h1 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              A learner-first platform made to help people discover new skills with confidence.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              SkillPath is a frontend concept that puts clear learning journeys first. The site explains how AI guidance can help you identify goals, choose the right next step, and feel supported while learning.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="space-y-6 rounded-3xl bg-slate-950/80 p-6">
              <h2 className="text-2xl font-semibold text-white">Our purpose</h2>
              <p className="text-slate-400 leading-7">
                We want to create a friendly place where learners can explore skill paths without the noise of complex tools. Every section is designed for clarity, helpful guidance, and easy decision-making.
              </p>
            </div>
            <div className="space-y-6 rounded-3xl bg-slate-950/80 p-6">
              <h2 className="text-2xl font-semibold text-white">What we offer</h2>
              <ul className="space-y-4 text-slate-400">
                <li>• AI-informed learning routes that adapt to your goals.</li>
                <li>• Simple progress markers and supportive messaging.</li>
                <li>• A smooth interface for learners at every level.</li>
                <li>• Helpful sections that keep focus on core skill development.</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
              <h3 className="text-xl font-semibold text-white">Mission</h3>
              <p className="mt-3 text-slate-400 leading-7">
                SkillPath exists to make learning feel manageable and inspiring, supporting learners with thoughtful direction rather than overwhelming options.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
              <h3 className="text-xl font-semibold text-white">Key features</h3>
              <p className="mt-3 text-slate-400 leading-7">
                Friendly landing content, easy navigation, and sample learning guidance all designed for a polished frontend experience.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
