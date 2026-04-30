import { Zap } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center gap-6">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 transition-all group-hover:bg-teal-700">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              <span className="text-slate-900">Signal</span>
              <span className="text-teal-600">Ahead</span>
            </span>
          </Link>
          
          <p className="text-sm text-slate-500 text-center max-w-md">
            AI-powered customer review intelligence platform. Predict sentiment spikes, explain root causes, and outmaneuver competitors.
          </p>

          {/* Navigation Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6">
            <Link href="/dashboard" className="text-sm text-slate-600 hover:text-teal-600 transition-colors">
              Dashboard
            </Link>
            <Link href="/velocity" className="text-sm text-slate-600 hover:text-teal-600 transition-colors">
              Velocity
            </Link>
            <Link href="/autopsy" className="text-sm text-slate-600 hover:text-teal-600 transition-colors">
              Autopsy
            </Link>
            <Link href="/radar" className="text-sm text-slate-600 hover:text-teal-600 transition-colors">
              Radar
            </Link>
            <Link href="/review-queue" className="text-sm text-slate-600 hover:text-teal-600 transition-colors">
              AI Engine
            </Link>
          </nav>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-slate-200 text-center">
          <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} SignalAhead. Customer Review Intelligence Platform.
          </p>
        </div>
      </div>
    </footer>
  )
}
