export default function AgreementBanner() {
  return (
    <div className="border-b border-secondary-200 bg-surface-muted px-3 py-2.5 text-sm text-ink sm:px-4 lg:px-6">
      <p className="leading-relaxed">
        Please check, <strong>1 agreement(s)</strong> available for your action!{' '}
        <button
          type="button"
          className="font-semibold text-primary underline-offset-2 hover:underline"
        >
          Click here
        </button>
      </p>
    </div>
  )
}
