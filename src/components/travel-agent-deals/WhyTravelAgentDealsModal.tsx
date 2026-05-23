import { Bus, Monitor, Smartphone, Users, X } from 'lucide-react'
import { useEffect } from 'react'

type WhyTravelAgentDealsModalProps = {
  open: boolean
  onClose: () => void
  onCreateDeals?: () => void
}

const INFO_CARDS = [
  {
    id: 'visibility',
    text: 'Your AD will be shown in Web & App on SeatSeller.',
    illustration: (
      <div className="flex items-end justify-center gap-2 px-2">
        <div className="rounded-lg border border-secondary-200 bg-surface p-2 shadow-soft">
          <Smartphone className="h-8 w-8 text-primary" strokeWidth={1.5} />
          <div className="mt-1 h-1.5 w-10 rounded bg-success" />
        </div>
        <div className="rounded-md border border-secondary-200 bg-surface p-2 shadow-soft">
          <Monitor className="h-10 w-10 text-primary" strokeWidth={1.5} />
          <div className="mt-1 h-2 w-14 rounded bg-success/80" />
        </div>
      </div>
    ),
  },
  {
    id: 'agents',
    text: 'Create deals for 40k+ travel agents in India and sell faster.',
    illustration: (
      <div className="flex items-center justify-center gap-2 px-2">
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className={`flex h-12 w-12 items-center justify-center rounded-full border-2 border-surface bg-primary-100 shadow-soft ${
              index === 1 ? 'z-10 -mt-2 scale-110' : ''
            }`}
          >
            <Users className="h-5 w-5 text-primary" strokeWidth={1.75} />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'seats',
    text: '2L+ seats sold on SeatSeller every month.',
    illustration: (
      <div className="relative flex items-center justify-center px-2">
        <div className="absolute h-16 w-16 rounded-full bg-primary-100/80" />
        <div className="relative rounded-lg border border-secondary-200 bg-surface p-3 shadow-soft">
          <Bus className="h-10 w-10 text-primary" strokeWidth={1.5} />
          <span className="absolute -right-2 -top-2 rounded bg-danger px-1.5 py-0.5 text-[9px] font-bold text-ink-inverse">
            2L+ SOLD
          </span>
        </div>
      </div>
    ),
  },
] as const

export default function WhyTravelAgentDealsModal({
  open,
  onClose,
  onCreateDeals,
}: WhyTravelAgentDealsModalProps) {
  useEffect(() => {
    if (!open) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  const handleCreateDeals = () => {
    onCreateDeals?.()
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="why-travel-agent-deals-title"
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

        <div className="overflow-y-auto px-4 pb-6 pt-10 sm:px-8 sm:pb-8 sm:pt-12">
          <header className="pr-8 text-center">
            <h2
              id="why-travel-agent-deals-title"
              className="text-lg font-bold leading-snug text-ink sm:text-xl"
            >
              Create deals for largest travel agent platform
            </h2>
          </header>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 md:grid-cols-3">
            {INFO_CARDS.map((card) => (
              <article
                key={card.id}
                className="flex flex-col overflow-hidden rounded-xl border border-secondary-200 bg-surface"
              >
                <div className="flex min-h-[140px] items-center justify-center bg-[#eef0f3] p-4 sm:min-h-[160px]">
                  {card.illustration}
                </div>
                <p className="px-4 py-4 text-center text-sm leading-relaxed text-ink sm:text-base">
                  {card.text}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-6 flex justify-center sm:mt-8">
            <button
              type="button"
              onClick={handleCreateDeals}
              className="w-full max-w-xs rounded-md bg-primary px-6 py-2.5 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark sm:w-auto sm:min-w-[220px]"
            >
              Create agent deals
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
