import { FiCpu, FiUsers, FiMessageCircle, FiSmile } from 'react-icons/fi'
import HeroSection from '../components/HeroSection.jsx'
import FeatureCard from '../components/FeatureCard.jsx'
import TestimonialSection from '../components/TestimonialSection.jsx'
import CTABanner from '../components/CTABanner.jsx'

const features = [
  {
    title: 'AI-Powered Learning Guidance',
    description: 'Get smart suggestions for learning paths and stay focused on what matters most.',
    icon: FiCpu,
  },
  {
    title: 'Personalized Skill Learning',
    description: 'Follow a learning journey tailored to your interests and current skill level.',
    icon: FiUsers,
  },
  {
    title: 'Interactive AI Chat Support',
    description: 'Ask questions and get quick insights as you explore new topics and tools.',
    icon: FiMessageCircle,
  },
  {
    title: 'Beginner-Friendly Experience',
    description: 'Enjoy a welcoming interface built to reduce pressure and encourage progress.',
    icon: FiSmile,
  },
]

export default function LandingPage() {
  return (
    <main className="bg-slate-950 text-slate-100">
      <HeroSection />
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Core features</p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Everything you need to start a strong learning path.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-400">
            SkillPath gives learners a clear route, useful insights, and helpful support while staying easy to use.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map(feature => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>
      <TestimonialSection />
      <CTABanner />
    </main>
  )
}
