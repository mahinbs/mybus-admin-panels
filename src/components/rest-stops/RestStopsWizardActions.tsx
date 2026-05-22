type RestStopsWizardActionsProps = {
  onBack: () => void
  primaryLabel: string
  onPrimary: () => void
  primaryDisabled?: boolean
}

/** Shared Back + primary action row for wizard steps */
export default function RestStopsWizardActions({
  onBack,
  primaryLabel,
  onPrimary,
  primaryDisabled = false,
}: RestStopsWizardActionsProps) {
  return (
    <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
      <button
        type="button"
        onClick={onBack}
        className="w-full py-2 text-center text-sm font-semibold text-primary hover:underline sm:w-auto sm:py-0 sm:text-left"
      >
        Back
      </button>
      <button
        type="button"
        disabled={primaryDisabled}
        onClick={onPrimary}
        className="h-11 w-full rounded-md bg-primary px-6 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-secondary-200 disabled:text-ink-muted sm:h-auto sm:w-auto sm:py-2.5"
      >
        {primaryLabel}
      </button>
    </div>
  )
}
