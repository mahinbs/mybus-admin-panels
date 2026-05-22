import { Coffee } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import RestStopsStep1Search from '../components/rest-stops/RestStopsStep1Search.tsx'
import RestStopsStep2Services from '../components/rest-stops/RestStopsStep2Services.tsx'
import RestStopsStep3Map from '../components/rest-stops/RestStopsStep3Map.tsx'
import RestStopsStep4Config from '../components/rest-stops/RestStopsStep4Config.tsx'
import RestStopsStepper from '../components/rest-stops/RestStopsStepper.tsx'
import {
  REST_STOP_MAP_POINTS,
  findServicesForRoute,
  type RestStopTimeConfig,
} from '../data/restStopsMock.ts'

export default function RestStopsPage() {
  const [step, setStep] = useState(1)
  const [source, setSource] = useState('')
  const [destination, setDestination] = useState('')
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null)
  const [assignedIds, setAssignedIds] = useState<Set<string>>(new Set())
  const [timeConfigs, setTimeConfigs] = useState<RestStopTimeConfig[]>([])
  const [saved, setSaved] = useState(false)

  const matchedServices = useMemo(
    () => findServicesForRoute(source, destination),
    [source, destination],
  )

  const buildTimeConfigs = useCallback((ids: Set<string>): RestStopTimeConfig[] => {
    return REST_STOP_MAP_POINTS.filter((p) => ids.has(p.id)).map((p, i) => ({
      restStopId: p.id,
      name: p.name,
      arrivalTime: `${String(20 + i).padStart(2, '0')}:30`,
      durationMinutes: '30',
    }))
  }, [])

  const handleSearch = () => {
    setSelectedServiceId(null)
    setAssignedIds(new Set())
    setTimeConfigs([])
    setSaved(false)
    setStep(2)
  }

  const handleStep3Next = () => {
    setTimeConfigs(buildTimeConfigs(assignedIds))
    setSaved(false)
    setStep(4)
  }

  const handleSave = () => {
    setSaved(true)
  }

  const handleResetWizard = () => {
    setStep(1)
    setSource('')
    setDestination('')
    setSelectedServiceId(null)
    setAssignedIds(new Set())
    setTimeConfigs([])
    setSaved(false)
  }

  return (
    <div className="-m-4 min-w-0 bg-[#eef0f3] lg:-m-6">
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

      <div className="space-y-4 px-3 py-4 sm:px-4 lg:px-6 lg:py-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-2">
            <Coffee className="h-5 w-5 shrink-0 text-primary" strokeWidth={2} />
            <h1 className="text-lg font-bold text-ink sm:text-xl">Reststops</h1>
          </div>
          {saved && (
            <button
              type="button"
              onClick={handleResetWizard}
              className="w-full rounded-md border border-primary bg-primary-50 py-2.5 text-center text-sm font-semibold text-primary transition hover:bg-primary-100 sm:w-auto sm:border-0 sm:bg-transparent sm:py-0 sm:hover:underline"
            >
              Configure another route
            </button>
          )}
        </div>

        <section className="min-w-0 overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
          <RestStopsStepper currentStep={step} />

          {step === 1 && (
            <RestStopsStep1Search
              source={source}
              destination={destination}
              onSourceChange={setSource}
              onDestinationChange={setDestination}
              onSearch={handleSearch}
            />
          )}

          {step === 2 && (
            <RestStopsStep2Services
              services={matchedServices}
              selectedId={selectedServiceId}
              onSelect={setSelectedServiceId}
              onBack={() => setStep(1)}
              onContinue={() => setStep(3)}
            />
          )}

          {step === 3 && (
            <RestStopsStep3Map
              source={source}
              destination={destination}
              assignedIds={assignedIds}
              onAssignedChange={setAssignedIds}
              onBack={() => setStep(2)}
              onNext={handleStep3Next}
            />
          )}

          {step === 4 && (
            <RestStopsStep4Config
              configs={timeConfigs}
              onChange={setTimeConfigs}
              onBack={() => {
                setSaved(false)
                setStep(3)
              }}
              onSave={handleSave}
              saved={saved}
            />
          )}
        </section>
      </div>
    </div>
  )
}
