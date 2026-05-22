import { REST_STOPS_STEPS } from '../../data/restStopsMock.ts'

type RestStopsStepperProps = {
  currentStep: number
}

export default function RestStopsStepper({ currentStep }: RestStopsStepperProps) {
  return (
    <div className="border-b border-secondary-200 px-3 py-4 sm:px-4 sm:py-5 lg:px-8">
      {/* Mobile: vertical step list */}
      <ol className="flex flex-col gap-3 md:hidden">
        {REST_STOPS_STEPS.map((step) => {
          const isActive = step.id === currentStep
          const isComplete = step.id < currentStep

          return (
            <li key={step.id} className="flex items-start gap-3">
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  isActive
                    ? 'bg-primary text-ink-inverse'
                    : isComplete
                      ? 'bg-primary-100 text-primary'
                      : 'bg-secondary-200 text-ink-muted'
                }`}
              >
                {step.id}
              </span>
              <p
                className={`min-w-0 flex-1 pt-1 text-sm leading-snug ${
                  isActive ? 'font-semibold text-primary' : 'text-ink-muted'
                }`}
              >
                {step.title}
              </p>
            </li>
          )
        })}
      </ol>

      {/* Tablet+: horizontal stepper with scroll on narrow widths */}
      <ol className="hidden gap-2 md:flex md:flex-wrap md:items-start lg:flex-nowrap">
        {REST_STOPS_STEPS.map((step, index) => {
          const isActive = step.id === currentStep
          const isComplete = step.id < currentStep
          const isLast = index === REST_STOPS_STEPS.length - 1

          return (
            <li
              key={step.id}
              className={`flex min-w-0 items-start ${isLast ? 'lg:flex-1' : 'lg:flex-1 lg:pr-2'}`}
            >
              <div className="flex min-w-0 flex-1 items-start gap-2">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    isActive
                      ? 'bg-primary text-ink-inverse'
                      : isComplete
                        ? 'bg-primary-100 text-primary'
                        : 'bg-secondary-200 text-ink-muted'
                  }`}
                >
                  {step.id}
                </span>
                <p
                  className={`min-w-0 pt-1 text-xs leading-snug lg:text-sm ${
                    isActive ? 'font-semibold text-primary' : 'text-ink-muted'
                  }`}
                >
                  {step.title}
                </p>
              </div>
              {!isLast && (
                <div
                  className="mx-2 mt-4 hidden h-px min-w-[16px] flex-1 bg-secondary-200 lg:block"
                  aria-hidden
                />
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
