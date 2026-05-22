import type { LucideIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import {
  BarChart3,
  Bus,
  MapPin,
  MessageCircle,
  Monitor,
  RefreshCw,
  Search,
  Sparkles,
  UserRound,
} from 'lucide-react'

type Feature = {
  icon: LucideIcon
  label: string
  secondaryIcon?: LucideIcon
}

const FEATURES: Feature[] = [
  { icon: Monitor, label: 'Monitor Business' },
  { icon: MessageCircle, label: 'Connect with Customers' },
  { icon: MapPin, label: 'Track your Bus', secondaryIcon: Bus },
  { icon: Sparkles, label: 'Highlight Service quality', secondaryIcon: Bus },
  { icon: RefreshCw, label: 'Acquire & retain customers', secondaryIcon: UserRound },
  { icon: Search, label: 'Get Market Insights', secondaryIcon: BarChart3 },
]

export default function LoginPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen lg:grid flex flex-col-reverse grid-cols-2 items-center">
      {/* Left — hero + features */}
      <section className="flex flex-1 flex-col bg-surface justify-center items-center">
        <div className="flex flex-1 flex-col px-6 py-8 sm:px-10 lg:px-12 lg:py-10">
          <h2 className="text-center text-lg font-bold text-ink sm:text-xl">
            With <span className="text-primary">MY BUS</span> you can easily
          </h2>

          <ul className="mx-auto mt-8 grid max-w-xl grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 sm:gap-x-8">
            {FEATURES.map(({ icon: Icon, label, secondaryIcon: Secondary }) => (
              <li key={label} className="flex flex-col items-center text-center">
                <div className="relative mb-3 flex h-12 w-12 items-center justify-center text-primary">
                  <Icon className="h-10 w-10 stroke-[1.25]" aria-hidden />
                  {Secondary && (
                    <Secondary
                      className="absolute -bottom-0.5 -right-0.5 h-5 w-5 stroke-[1.5]"
                      aria-hidden
                    />
                  )}
                </div>
                <span className="text-sm font-medium leading-snug text-ink sm:text-sm">
                  {label}
                </span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="mx-auto mt-10 w-full max-w-md rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-ink-inverse shadow-soft transition hover:bg-primary-dark"
          >
            New Bus operator registration
          </button>

          <footer className="mt-auto flex items-center justify-center gap-2 pt-10 text-sm text-ink-muted">
            <span>Powered by</span>
            <img src="/logo.png" alt="MY BUS" className="h-5 w-auto object-contain" />
          </footer>
        </div>
      </section>

      {/* Right — login */}
      <section className="flex flex-1 items-center justify-center bg-primary px-4 py-10 sm:px-8 lg:py-12 mx-auto h-full w-full">
        <div className="w-full max-w-[80%] rounded-sm bg-surface px-8 py-8 shadow-[0_8px_32px_rgba(0,0,0,0.15)] sm:px-10 sm:py-10">
          <div className="mb-8 flex items-start justify-center gap-4">
            <img src="/logo.png" alt="MY BUS" className="h-9 w-auto object-contain" />            
          </div>

          <div className="text-center">
            <h1 className="text-2xl font-bold text-ink">Sign in</h1>
            <p className="mt-2 text-sm text-ink-muted">
              to access bookings, fleet management &amp; more
            </p>
          </div>

          <form
            className="mt-8 space-y-4"
            onSubmit={(e) => {
              e.preventDefault()
              navigate('/dashboard')
            }}
          >
            <div>
              <label htmlFor="username" className="sr-only">
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                placeholder="Username"
                className="w-full rounded border border-secondary-200 px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Password"
                className="w-full rounded border border-secondary-200 px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="text-left">
              <a
                href="#forgot-password"
                className="text-sm font-medium text-primary hover:text-primary-dark"
              >
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-primary py-3 text-sm font-bold tracking-wide text-ink-inverse transition hover:bg-primary-dark"
            >
              LOGIN
            </button>
          </form>

          <p className="my-5 text-center text-sm text-ink-muted">Or</p>

          <button
            type="button"
            className="w-full rounded-md border-2 border-primary bg-transparent py-3 text-sm font-bold tracking-wide text-primary transition hover:bg-primary-50"
          >
            LOGIN WITH OTP
          </button>

          <p className="mt-6 text-center text-sm text-ink-muted">
            Platform team?{' '}
            <a
              href="/super-admin/login"
              className="font-medium text-primary hover:text-primary-dark"
            >
              Super Admin login
            </a>
          </p>

          <p className="mt-4 text-center text-sm leading-relaxed text-ink-muted">
            Having difficulty in logging in? Contact{' '}
            <a
              href="mailto:support@mybus.in"
              className="font-medium text-primary hover:text-primary-dark"
            >
              support@mybus.in
            </a>
          </p>
        </div>
      </section>
    </div>
  )
}
