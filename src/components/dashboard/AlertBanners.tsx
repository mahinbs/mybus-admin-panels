import AgreementBanner from '../shared/AgreementBanner.tsx'

export default function AlertBanners() {
  return (
    <div className="space-y-2">
      <AgreementBanner variant="card" />
      <div className="rounded-lg border border-accent-muted bg-accent-muted/60 px-4 py-2.5 text-sm text-ink">
        Congratulations! You&apos;re eligible for a loan through{' '}
        <strong>Quick Funds</strong> to level up your business!{' '}
        <button type="button" className="font-semibold text-primary hover:underline">
          Know your eligibility
        </button>
      </div>
    </div>
  )
}
