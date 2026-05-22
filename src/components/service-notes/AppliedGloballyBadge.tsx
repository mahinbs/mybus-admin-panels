import { Check } from 'lucide-react'

export default function AppliedGloballyBadge() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded border border-secondary-200 bg-secondary-100 px-2.5 py-1 text-xs font-semibold text-ink-muted">
      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
      Applied Globally
    </span>
  )
}
