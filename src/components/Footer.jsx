import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/95 px-4 py-10 text-slate-400 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-semibold text-white">SkillPath</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
            A learning platform concept designed to help learners discover skills with a clear AI-guided path.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <Link to="/" className="hover:text-white">
            Home
          </Link>
          <Link to="/about" className="hover:text-white">
            About
          </Link>
          <Link to="/contact" className="hover:text-white">
            Contact
          </Link>
        </div>
      </div>
      <div className="mt-8 border-t border-slate-800 pt-6 text-sm text-slate-500">
        <p>© 2026 SkillPath. Frontend concept only. No backend included.</p>
      </div>
    </footer>
  )
}
