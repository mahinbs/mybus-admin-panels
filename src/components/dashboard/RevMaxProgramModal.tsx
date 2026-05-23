import type { LucideIcon } from 'lucide-react'
import { Gem, Maximize2, Radio, Trophy, X } from 'lucide-react'
import { useEffect } from 'react'

type RevMaxProgramModalProps = {
  open: boolean
  onClose: () => void
}

type FeatureCard = {
  title: string
  description: string
  icon: LucideIcon
  bgClass: string
  iconClass: string
}

const FEATURES: FeatureCard[] = [
  {
    title: 'Scientific algorithm to increase revenue',
    description: 'Smart AI based pricing engine that learns on the fly and sets price',
    icon: Gem,
    bgClass: 'bg-[#FFF0E6]',
    iconClass: 'text-[#E07A3A]',
  },
  {
    title: 'Powerful signals as input to the system',
    description: 'Customer searches seat availability and realtime sales data',
    icon: Radio,
    bgClass: 'bg-[#FFF9E6]',
    iconClass: 'text-[#C9A227]',
  },
  {
    title: 'Flexible to your needs',
    description: 'Set custom rules and strategies/ change strategy based on changing demand',
    icon: Maximize2,
    bgClass: 'bg-success-light',
    iconClass: 'text-success',
  },
  {
    title: 'Competition monitoring module',
    description: 'System monitors competition to ensure your prices are not way off',
    icon: Trophy,
    bgClass: 'bg-primary-50',
    iconClass: 'text-primary',
  },
]

export default function RevMaxProgramModal({ open, onClose }: RevMaxProgramModalProps) {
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
      aria-labelledby="revmax-program-title"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close dialog"
        onClick={onClose}
      />

      <div className="relative flex max-h-[95vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-surface shadow-[0_8px_40px_rgba(0,0,0,0.2)] sm:max-h-[90vh] sm:rounded-2xl">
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
            <h2 id="revmax-program-title" className="text-xl font-bold sm:text-2xl">
              <span className="text-primary">revMax</span>{' '}
              <span className="text-ink">Program</span>
            </h2>
            <p className="mt-2 text-sm font-medium text-warning sm:text-base">
              AI based pricing algorithm to maximize revenue
            </p>
          </header>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4">
            {FEATURES.map((feature) => {
              const Icon = feature.icon
              return (
                <article
                  key={feature.title}
                  className={`rounded-xl p-4 sm:p-5 ${feature.bgClass}`}
                >
                  <Icon
                    className={`mb-3 h-8 w-8 sm:h-9 sm:w-9 ${feature.iconClass}`}
                    strokeWidth={1.5}
                  />
                  <h3 className="text-sm font-bold leading-snug text-ink sm:text-base">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {feature.description}
                  </p>
                </article>
              )
            })}
          </div>

          <div className="mt-6 flex justify-center sm:mt-8">
            <button
              type="button"
              onClick={onClose}
              className="w-full max-w-xs rounded-md bg-primary px-6 py-2.5 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark sm:w-auto sm:min-w-[200px]"
            >
              Enrol in revMax
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
