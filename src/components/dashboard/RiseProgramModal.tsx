import {
  BarChart3,
  ClipboardList,
  Monitor,
  Settings2,
  Smartphone,
  Star,
  TrendingUp,
  Users,
  X,
} from 'lucide-react'
import { useEffect } from 'react'

type RiseProgramModalProps = {
  open: boolean
  onClose: () => void
}

const BENEFITS = [
  {
    title: 'Increase Rating Penetration',
    description: 'Increase the volume and consistency of passenger feedback.',
    illustrationBg: 'bg-[#FFF0E6]',
    illustration: (
      <div className="flex items-end justify-center gap-3 px-2">
        <div className="rounded-lg border border-secondary-200 bg-surface p-2 shadow-soft">
          <Smartphone className="h-8 w-8 text-primary" strokeWidth={1.5} />
          <p className="mt-1 text-[10px] font-semibold text-ink-muted">Rating</p>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="flex gap-0.5">
            {Array.from({ length: 3 }).map((_, index) => (
              <Star
                key={index}
                className="h-3 w-3 fill-warning text-warning"
                strokeWidth={0}
              />
            ))}
          </div>
          <BarChart3 className="h-10 w-10 text-[#E07A3A]" strokeWidth={1.5} />
        </div>
      </div>
    ),
  },
  {
    title: 'Optimise Processes',
    description: 'Streamline operations for efficiency and reliability.',
    illustrationBg: 'bg-[#FFF9E6]',
    illustration: (
      <div className="flex items-center justify-center gap-3 px-2">
        <ClipboardList className="h-12 w-12 text-[#C9A227]" strokeWidth={1.5} />
        <div className="space-y-1">
          <Users className="h-6 w-6 text-primary" strokeWidth={1.5} />
          <Settings2 className="h-6 w-6 text-ink-muted" strokeWidth={1.5} />
        </div>
      </div>
    ),
  },
  {
    title: 'Maximise Yield',
    description: 'Drive revenue growth and long-term profitability.',
    illustrationBg: 'bg-success-light',
    illustration: (
      <div className="flex items-center justify-center gap-3 px-2">
        <Monitor className="h-10 w-10 text-primary" strokeWidth={1.5} />
        <div className="flex flex-col items-center">
          <TrendingUp className="h-8 w-8 text-success" strokeWidth={1.5} />
          <TrendingUp className="-mt-2 h-5 w-5 text-success/70" strokeWidth={1.5} />
        </div>
      </div>
    ),
  },
] as const

export default function RiseProgramModal({ open, onClose }: RiseProgramModalProps) {
  useEffect(() => {
    if (!open) return
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rise-program-title"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close dialog"
        onClick={onClose}
      />

      <div className="relative flex max-h-[95vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl bg-surface shadow-[0_8px_40px_rgba(0,0,0,0.2)] sm:max-h-[90vh] sm:rounded-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 rounded p-1 text-ink-muted transition hover:bg-surface-muted hover:text-ink sm:right-4 sm:top-4"
          aria-label="Close"
        >
          <X className="h-5 w-5" strokeWidth={2} />
        </button>

        <div className="overflow-y-auto px-4 pb-6 pt-8 sm:px-8 sm:pb-8 sm:pt-10">
          <header className="pr-8 text-center">
            <h2 id="rise-program-title" className="text-xl font-bold text-primary sm:text-2xl">
              RISE Program
            </h2>
            <p className="mx-auto mt-4 max-w-2xl rounded-lg bg-primary-50 px-4 py-3 text-sm leading-relaxed text-primary-800 sm:text-base">
              Rise is an account management program, dedicated to driving holistic growth, service
              excellence, and higher revenue for our bus operator partners.
            </p>
          </header>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 md:grid-cols-3">
            {BENEFITS.map((benefit) => (
              <article
                key={benefit.title}
                className="flex flex-col overflow-hidden rounded-xl border border-secondary-200 bg-surface"
              >
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h3 className="text-sm font-bold leading-snug text-ink sm:text-base">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {benefit.description}
                  </p>
                </div>
                <div
                  className={`flex min-h-[120px] items-center justify-center rounded-b-xl p-4 sm:min-h-[140px] ${benefit.illustrationBg}`}
                >
                  {benefit.illustration}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex justify-center sm:mt-8">
            <button
              type="button"
              onClick={onClose}
              className="w-full max-w-xs rounded-md bg-primary px-6 py-2.5 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark sm:w-auto sm:min-w-[220px]"
            >
              Enrol in RISE now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
