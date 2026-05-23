import { CheckCircle2, ChevronDown, ChevronUp, FileText, Star, X } from 'lucide-react'
import { useEffect, useState } from 'react'

type WhySponsoredAdsModalProps = {
  open: boolean
  onClose: () => void
}

const INFO_CARDS = [
  {
    title: 'What is Sponsored Listing?',
    description:
      'Sponsored Listing is an advertising tool that boosts the visibility of your services on the MY BUS search page for selected routes and dates.',
    icon: FileText,
    iconClass: 'text-primary',
    iconBg: 'bg-primary-50',
  },
  {
    title: 'How does it benefit you?',
    description:
      'It helps you appear higher in search results, increase clicks on your services, and improve bookings and conversions.',
    icon: Star,
    iconClass: 'text-warning',
    iconBg: 'bg-warning-light',
  },
  {
    title: 'How do I enroll?',
    description:
      'Click the Create campaign button on this page, choose your route and budget, and launch your sponsored listing in a few steps.',
    icon: CheckCircle2,
    iconClass: 'text-success',
    iconBg: 'bg-success-light',
  },
] as const

const FAQS = [
  {
    id: 'placement',
    question: 'Where will sponsored ad listings appear?',
    answer:
      'Sponsored listings appear on the MY BUS search results page for the routes and travel dates you select. Your services are highlighted above organic results within the sponsored placement slots.',
  },
  {
    id: 'billing',
    question: 'How am I charged for sponsored listings?',
    answer:
      'You are charged based on the cost per click and total budget you set while creating the campaign. Billing applies only when users click on your sponsored service listing.',
  },
  {
    id: 'duration',
    question: 'Can I pause or stop a campaign?',
    answer:
      'Yes. You can pause or stop an active campaign anytime from the Live campaigns tab. Unused budget for paused campaigns remains available based on your campaign settings.',
  },
] as const

export default function WhySponsoredAdsModal({ open, onClose }: WhySponsoredAdsModalProps) {
  const [expandedFaq, setExpandedFaq] = useState<string | null>(FAQS[0].id)

  useEffect(() => {
    if (!open) return
    setExpandedFaq(FAQS[0].id)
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
      aria-labelledby="why-sponsored-ads-title"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close dialog"
        onClick={onClose}
      />

      <div className="relative flex max-h-[100dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl bg-[#eef0f3] shadow-[0_8px_40px_rgba(0,0,0,0.2)] sm:max-h-[90vh] sm:rounded-lg">
        <div className="flex shrink-0 items-center justify-between bg-secondary-800 px-4 py-3 text-ink-inverse">
          <h2 id="why-sponsored-ads-title" className="text-base font-bold sm:text-lg">
            Why Sponsored Ads?
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-0.5 transition hover:bg-white/15"
            aria-label="Close"
          >
            <X className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-6 sm:px-8 sm:py-8">
          <h3 className="text-center text-lg font-bold text-ink sm:text-xl">
            Know more about Sponsored Listing
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {INFO_CARDS.map((card) => {
              const Icon = card.icon
              return (
                <article
                  key={card.title}
                  className="rounded-xl border border-secondary-200 bg-surface p-5 shadow-soft"
                >
                  <div
                    className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${card.iconBg}`}
                  >
                    <Icon className={`h-6 w-6 ${card.iconClass}`} strokeWidth={1.75} />
                  </div>
                  <h4 className="text-sm font-bold text-ink sm:text-base">{card.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{card.description}</p>
                </article>
              )
            })}
          </div>

          <div className="mt-8">
            <h3 className="text-center text-lg font-bold text-ink">FAQs</h3>
            <div className="mx-auto mt-4 max-w-3xl space-y-2">
              {FAQS.map((faq) => {
                const expanded = expandedFaq === faq.id
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-lg border border-secondary-200 bg-surface"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedFaq(expanded ? null : faq.id)}
                      className="flex min-h-12 w-full items-center justify-between gap-3 px-4 py-3 text-left"
                    >
                      <span className="text-sm font-semibold text-ink sm:text-base">
                        {faq.question}
                      </span>
                      {expanded ? (
                        <ChevronUp className="h-5 w-5 shrink-0 text-ink-muted" />
                      ) : (
                        <ChevronDown className="h-5 w-5 shrink-0 text-ink-muted" />
                      )}
                    </button>
                    {expanded && (
                      <div className="border-t border-secondary-100 px-4 py-3">
                        <p className="text-sm leading-relaxed text-ink-muted">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
