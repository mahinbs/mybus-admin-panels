type AgreementBannerProps = {
  count?: number
  variant?: 'strip' | 'card'
  className?: string
}

function AgreementBannerContent({ count }: { count: number }) {
  return (
    <>
      Please check, <strong>{count} agreement(s)</strong> available for your action!{' '}
      <button
        type="button"
        className="font-semibold text-primary underline-offset-2 hover:underline"
      >
        Click here
      </button>
    </>
  )
}

export default function AgreementBanner({
  count = 1,
  variant = 'strip',
  className = '',
}: AgreementBannerProps) {
  if (variant === 'card') {
    return (
      <div
        className={`rounded-lg border border-primary-200 bg-primary-50 px-4 py-2.5 text-sm text-ink ${className}`}
      >
        <AgreementBannerContent count={count} />
      </div>
    )
  }

  return (
    <div
      className={`border-b border-secondary-200 bg-surface-muted px-3 py-2.5 text-sm text-ink sm:px-4 lg:px-6 ${className}`}
    >
      <p className="leading-relaxed">
        <AgreementBannerContent count={count} />
      </p>
    </div>
  )
}
