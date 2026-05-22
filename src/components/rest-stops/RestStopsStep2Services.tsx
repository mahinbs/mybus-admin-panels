import type { RestStopService } from '../../data/restStopsMock.ts'
import RestStopsWizardActions from './RestStopsWizardActions.tsx'

type RestStopsStep2ServicesProps = {
  services: RestStopService[]
  selectedId: string | null
  onSelect: (id: string) => void
  onBack: () => void
  onContinue: () => void
}

export default function RestStopsStep2Services({
  services,
  selectedId,
  onSelect,
  onBack,
  onContinue,
}: RestStopsStep2ServicesProps) {
  return (
    <div className="px-3 py-5 sm:px-4 sm:py-6 lg:px-8">
      <p className="mb-4 text-sm text-ink-muted">
        {services.length} service{services.length === 1 ? '' : 's'} found for your route
      </p>

      {services.length === 0 ? (
        <p className="rounded-md border border-secondary-200 bg-surface-muted px-4 py-8 text-center text-sm text-ink-muted">
          No services found. Go back and try different cities (e.g. Bangalore → Kanigiri).
        </p>
      ) : (
        <ul className="space-y-2">
          {services.map((service) => {
            const selected = selectedId === service.id
            return (
              <li key={service.id}>
                <button
                  type="button"
                  onClick={() => onSelect(service.id)}
                  className={`flex w-full items-start gap-3 rounded-lg border px-4 py-3.5 text-left transition ${
                    selected
                      ? 'border-primary bg-primary-50 ring-1 ring-primary/20'
                      : 'border-secondary-200 bg-surface hover:border-primary/40'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
                      selected ? 'border-primary bg-primary' : 'border-secondary-300'
                    }`}
                  >
                    {selected && (
                      <span className="h-1.5 w-1.5 rounded-full bg-ink-inverse" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block break-words font-semibold text-ink">
                      {service.time}, {service.route}
                    </span>
                    <span className="mt-0.5 block break-all text-xs text-ink-muted">
                      {service.serviceId}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}

      <RestStopsWizardActions
        onBack={onBack}
        primaryLabel="Continue"
        onPrimary={onContinue}
        primaryDisabled={!selectedId || services.length === 0}
      />
    </div>
  )
}
