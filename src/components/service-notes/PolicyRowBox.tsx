import type { ReactNode } from 'react'

type PolicyRowBoxProps = {
  children: ReactNode
  badge?: ReactNode
}

export default function PolicyRowBox({ children, badge }: PolicyRowBoxProps) {
  return (
    <div className="rounded-md border border-secondary-200 bg-surface px-3 py-3 sm:px-4 sm:py-3.5">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2 sm:gap-y-2">
        <div className="min-w-0 flex-1 text-sm text-ink">{children}</div>
        {badge && <div className="shrink-0 sm:ml-auto">{badge}</div>}
      </div>
    </div>
  )
}
