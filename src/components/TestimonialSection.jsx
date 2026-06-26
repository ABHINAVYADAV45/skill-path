const reviews = [
  {
    name: 'Mia Chen',
    role: 'UX designer',
    quote: 'SkillPath helped me explore a learning path that matched my pace. The AI guidance felt like a friendly mentor.',
  },
  {
    name: 'Noah Patel',
    role: 'Student',
    quote: 'I loved how the platform keeps things simple while showing me the next best step. The journey feels more organized now.',
  },
  {
    name: 'Avery Kim',
    role: 'Junior developer',
    quote: 'The learning paths are clear and motivating. I appreciated the supportive design and thoughtful feature cards.',
  },
]

export default function TestimonialSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">What learners say</p>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Real stories from early SkillPath learners</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-400">
          Trusted by learners who want a guided path to skill growth with a modern, helpful experience.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {reviews.map((review) => (
          <article key={review.name} className="rounded-3xl bg-slate-900/90 p-6 text-slate-300 shadow-xl shadow-slate-950/20">
            <p className="text-base leading-7">“{review.quote}”</p>
            <div className="mt-6 border-t border-slate-800 pt-4">
              <p className="font-semibold text-white">{review.name}</p>
              <p className="text-sm text-slate-500">{review.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
