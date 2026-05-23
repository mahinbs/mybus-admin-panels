import { useState } from 'react'
import RevMaxProgramModal from './RevMaxProgramModal.tsx'
import RiseProgramModal from './RiseProgramModal.tsx'

export default function ProgramCards() {
  const [riseOpen, setRiseOpen] = useState(false)
  const [revMaxOpen, setRevMaxOpen] = useState(false)

  return (
    <>
      <RiseProgramModal open={riseOpen} onClose={() => setRiseOpen(false)} />
      <RevMaxProgramModal open={revMaxOpen} onClose={() => setRevMaxOpen(false)} />

      <div className="grid gap-3 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-xl border border-secondary-200 bg-surface p-4 shadow-soft sm:flex-row sm:items-center">
          <div>
            <h3 className="text-sm font-bold text-ink">
              Join <span className="text-primary">MY BUS Rise</span> program
            </h3>
            <p className="mt-1 text-sm text-ink-muted">
              Increase ratings and visibility across the platform.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setRiseOpen(true)}
            className="mt-3 shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-bold text-ink-inverse hover:bg-primary-dark sm:mt-0"
          >
            Enrol in Rise
          </button>
        </div>
        <div className="flex flex-col justify-between rounded-xl border border-secondary-200 bg-surface p-4 shadow-soft sm:flex-row sm:items-center">
          <div>
            <h3 className="text-sm font-bold text-ink">
              Join <span className="text-primary">revMax</span> program
            </h3>
            <p className="mt-1 text-sm text-ink-muted">
              Dynamic pricing to maximize revenue on every trip.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setRevMaxOpen(true)}
            className="mt-3 shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-bold text-ink-inverse hover:bg-primary-dark sm:mt-0"
          >
            Enrol in revMax
          </button>
        </div>
      </div>
    </>
  )
}
