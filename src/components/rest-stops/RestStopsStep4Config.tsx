import type { RestStopTimeConfig } from '../../data/restStopsMock.ts'
import RestStopsWizardActions from './RestStopsWizardActions.tsx'

type RestStopsStep4ConfigProps = {
  configs: RestStopTimeConfig[]
  onChange: (configs: RestStopTimeConfig[]) => void
  onBack: () => void
  onSave: () => void
  saved: boolean
}

export default function RestStopsStep4Config({
  configs,
  onChange,
  onBack,
  onSave,
  saved,
}: RestStopsStep4ConfigProps) {
  const updateRow = (restStopId: string, field: 'arrivalTime' | 'durationMinutes', value: string) => {
    onChange(
      configs.map((c) =>
        c.restStopId === restStopId ? { ...c, [field]: value } : c,
      ),
    )
  }

  const allFilled = configs.every(
    (c) => c.arrivalTime.trim() && c.durationMinutes.trim(),
  )

  if (saved) {
    return (
      <div className="px-3 py-10 text-center sm:px-4 sm:py-12 lg:px-8">
        <p className="text-base font-bold text-success sm:text-lg">Rest stops saved successfully</p>
        <p className="mt-2 text-sm text-ink-muted">
          {configs.length} rest stop configuration{configs.length === 1 ? '' : 's'} applied.
        </p>
      </div>
    )
  }

  return (
    <div className="px-3 py-5 sm:px-4 sm:py-6 lg:px-8">
      <p className="mb-4 text-sm text-ink-muted">
        Set arrival time and halt duration for each assigned rest stop.
      </p>

      {/* Mobile: card layout */}
      <ul className="space-y-3 md:hidden">
        {configs.map((row) => (
          <li
            key={row.restStopId}
            className="rounded-lg border border-secondary-200 bg-surface p-4 shadow-soft"
          >
            <p className="mb-3 break-words text-sm font-semibold text-ink">{row.name}</p>
            <div className="grid gap-3">
              <div>
                <label
                  htmlFor={`arrival-${row.restStopId}`}
                  className="mb-1.5 block text-xs font-semibold text-ink-muted"
                >
                  Arrival time
                </label>
                <input
                  id={`arrival-${row.restStopId}`}
                  type="time"
                  value={row.arrivalTime}
                  onChange={(e) => updateRow(row.restStopId, 'arrivalTime', e.target.value)}
                  className="h-11 w-full rounded-md border border-secondary-200 px-3 text-base outline-none focus:border-primary focus:ring-1 focus:ring-primary sm:h-9 sm:text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor={`duration-${row.restStopId}`}
                  className="mb-1.5 block text-xs font-semibold text-ink-muted"
                >
                  Duration (minutes)
                </label>
                <input
                  id={`duration-${row.restStopId}`}
                  type="number"
                  min={5}
                  max={120}
                  step={5}
                  value={row.durationMinutes}
                  onChange={(e) =>
                    updateRow(row.restStopId, 'durationMinutes', e.target.value)
                  }
                  placeholder="e.g. 30"
                  className="h-11 w-full rounded-md border border-secondary-200 px-3 text-base outline-none focus:border-primary focus:ring-1 focus:ring-primary sm:h-9 sm:text-sm"
                />
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Tablet+: table */}
      <div className="hidden overflow-x-auto rounded-lg border border-secondary-200 md:block">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-secondary-200 bg-secondary-50 text-xs font-semibold text-ink-muted">
              <th className="px-4 py-3">Rest stop</th>
              <th className="px-4 py-3">Arrival time</th>
              <th className="px-4 py-3">Duration (minutes)</th>
            </tr>
          </thead>
          <tbody>
            {configs.map((row) => (
              <tr key={row.restStopId} className="border-b border-secondary-100 last:border-0">
                <td className="max-w-[200px] px-4 py-3.5 font-medium text-ink">{row.name}</td>
                <td className="px-4 py-3.5">
                  <input
                    type="time"
                    value={row.arrivalTime}
                    onChange={(e) => updateRow(row.restStopId, 'arrivalTime', e.target.value)}
                    className="h-9 w-full max-w-[160px] rounded-md border border-secondary-200 px-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </td>
                <td className="px-4 py-3.5">
                  <input
                    type="number"
                    min={5}
                    max={120}
                    step={5}
                    value={row.durationMinutes}
                    onChange={(e) =>
                      updateRow(row.restStopId, 'durationMinutes', e.target.value)
                    }
                    placeholder="e.g. 30"
                    className="h-9 w-full max-w-[120px] rounded-md border border-secondary-200 px-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <RestStopsWizardActions
        onBack={onBack}
        primaryLabel="Save"
        onPrimary={onSave}
        primaryDisabled={!allFilled}
      />
    </div>
  )
}
