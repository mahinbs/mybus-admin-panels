import { Shield } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

export default function SuperAdminLoginPage() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen flex-col lg:grid lg:grid-cols-2">
      <section className="flex flex-1 flex-col items-center justify-center bg-secondary-900 px-6 py-10 text-ink-inverse sm:px-10">
        <Shield className="h-16 w-16 text-ink-inverse/90" strokeWidth={1.25} />
        <h2 className="mt-6 text-center text-xl font-bold sm:text-2xl">Platform control centre</h2>
        <p className="mt-3 max-w-md text-center text-sm text-ink-inverse/80">
          Manage bus operators, agreements, platform users, complaints, revenue reports, and
          system-wide settings from one place.
        </p>
        <ul className="mt-8 grid max-w-sm gap-3 text-sm text-ink-inverse/90">
          <li className="rounded-md border border-ink-inverse/20 px-4 py-2">
            Operator onboarding &amp; approval
          </li>
          <li className="rounded-md border border-ink-inverse/20 px-4 py-2">
            Cross-operator complaints &amp; audit trail
          </li>
          <li className="rounded-md border border-ink-inverse/20 px-4 py-2">
            Revenue &amp; booking analytics
          </li>
        </ul>
        <Link
          to="/login"
          className="mt-10 text-sm font-medium text-ink-inverse underline-offset-2 hover:underline"
        >
          Go to operator login
        </Link>
      </section>

      <section className="flex flex-1 items-center justify-center bg-surface px-4 py-10 sm:px-8">
        <div className="w-full max-w-md rounded-sm border border-secondary-200 bg-surface px-8 py-8 shadow-soft sm:px-10 sm:py-10">
          <div className="mb-6 flex items-center justify-center gap-2">
            <Shield className="h-8 w-8 text-secondary-900" />
            <span className="text-lg font-bold text-secondary-900">Super Admin</span>
          </div>

          <div className="text-center">
            <h1 className="text-2xl font-bold text-ink">Sign in</h1>
            <p className="mt-2 text-sm text-ink-muted">Platform administration access only</p>
          </div>

          <form
            className="mt-8 space-y-4"
            onSubmit={(e) => {
              e.preventDefault()
              navigate('/super-admin/dashboard')
            }}
          >
            <input
              type="email"
              autoComplete="username"
              placeholder="Platform email"
              className="w-full rounded border border-secondary-200 px-3 py-2.5 text-sm outline-none focus:border-secondary-900 focus:ring-1 focus:ring-secondary-900"
            />
            <input
              type="password"
              autoComplete="current-password"
              placeholder="Password"
              className="w-full rounded border border-secondary-200 px-3 py-2.5 text-sm outline-none focus:border-secondary-900 focus:ring-1 focus:ring-secondary-900"
            />
            <button
              type="submit"
              className="w-full rounded-md bg-secondary-900 py-3 text-sm font-bold text-ink-inverse transition hover:bg-secondary-800"
            >
              LOGIN
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-ink-muted">
            Restricted access. Contact{' '}
            <a href="mailto:admin@mybus.in" className="font-medium text-secondary-900">
              admin@mybus.in
            </a>
          </p>
        </div>
      </section>
    </div>
  )
}
