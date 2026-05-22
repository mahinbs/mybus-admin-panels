import type { ReactNode } from 'react'

type SuperAdminPageShellProps = {
  title: string
  subtitle?: string
  action?: ReactNode
  children: ReactNode
  fullBleed?: boolean
}

export default function SuperAdminPageShell({
  title,
  subtitle,
  action,
  children,
  fullBleed = false,
}: SuperAdminPageShellProps) {
  return (
    <div className="-m-4 min-w-0 bg-[#eef0f3] lg:-m-6">
      <div className="border-b border-secondary-200 bg-secondary-900 px-3 py-2 text-xs font-medium text-ink-inverse sm:px-4 lg:px-6">
        Platform administration — changes affect all bus operators
      </div>

      <div className="space-y-4 px-3 py-4 sm:px-4 lg:px-6 lg:py-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-lg font-bold text-ink sm:text-xl">{title}</h1>
            {subtitle && <p className="mt-0.5 text-sm text-ink-muted">{subtitle}</p>}
          </div>
          {action}
        </div>

        {fullBleed ? children : <div className="min-w-0 space-y-4">{children}</div>}
      </div>
    </div>
  )
}
