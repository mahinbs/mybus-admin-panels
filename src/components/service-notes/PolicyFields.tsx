import { Plus } from 'lucide-react'
import AppliedGloballyBadge from './AppliedGloballyBadge.tsx'
import PolicyRowBox from './PolicyRowBox.tsx'
import PolicySection from './PolicySection.tsx'
import {
  CHILD_AGE_OPTIONS,
  LUGGAGE_PIECES_OPTIONS,
  LUGGAGE_WEIGHT_OPTIONS,
  type GlobalPolicyState,
} from '../../data/serviceNotesMock.ts'

type PolicyFieldsProps = {
  policy: GlobalPolicyState
  onChange: (policy: GlobalPolicyState) => void
  showGlobalBadge?: boolean
}

function InlineSelect({
  value,
  options,
  onChange,
  ariaLabel,
}: {
  value: string
  options: readonly string[]
  onChange: (v: string) => void
  ariaLabel: string
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={ariaLabel}
      className="mx-1 inline-block h-8 min-w-[3.5rem] rounded border border-secondary-200 bg-surface px-2 text-sm font-medium text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary"
    >
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  )
}

function AddableInputs({
  values,
  onChange,
  placeholder,
}: {
  values: string[]
  onChange: (values: string[]) => void
  placeholder: string
}) {
  const updateAt = (index: number, value: string) => {
    const next = [...values]
    next[index] = value
    onChange(next)
  }

  const addRow = () => onChange([...values, ''])

  const rows = values.length === 0 ? [''] : values

  return (
    <span className="mt-2 flex flex-col gap-2 sm:mt-0 sm:inline-flex sm:flex-row sm:flex-wrap sm:items-center">
      {rows.map((val, index) => (
        <span key={index} className="flex w-full items-center gap-2 sm:w-auto">
          <input
            type="text"
            value={val}
            onChange={(e) => updateAt(index, e.target.value)}
            placeholder={placeholder}
            className="h-8 min-w-0 flex-1 rounded border border-secondary-200 px-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary sm:min-w-[140px] sm:flex-none"
          />
          {index === rows.length - 1 && (
            <button
              type="button"
              onClick={addRow}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-ink-inverse transition hover:bg-primary-dark"
              aria-label="Add field"
            >
              <Plus className="h-4 w-4" strokeWidth={2.5} />
            </button>
          )}
        </span>
      ))}
    </span>
  )
}

export default function PolicyFields({
  policy,
  onChange,
  showGlobalBadge = true,
}: PolicyFieldsProps) {
  const badge = showGlobalBadge ? <AppliedGloballyBadge /> : null

  const patch = (partial: Partial<GlobalPolicyState>) => onChange({ ...policy, ...partial })

  return (
    <div className="space-y-1">
      <PolicySection number={1} title="Luggage policy">
        <PolicyRowBox badge={badge}>
          <span className="block sm:inline">
            Excess baggage over
            <InlineSelect
              value={policy.excessBaggageKg}
              options={LUGGAGE_WEIGHT_OPTIONS}
              onChange={(v) => patch({ excessBaggageKg: v })}
              ariaLabel="Excess baggage weight in kg"
            />
            kgs per passenger will be chargeable.
          </span>
        </PolicyRowBox>
        <PolicyRowBox badge={badge}>
          <span className="block sm:inline">
            <InlineSelect
              value={policy.freeLuggagePieces}
              options={LUGGAGE_PIECES_OPTIONS}
              onChange={(v) => patch({ freeLuggagePieces: v })}
              ariaLabel="Free luggage pieces"
            />
            pieces of luggage will be accepted free of charge per passenger. Excess items will be
            chargeable.
          </span>
        </PolicyRowBox>
        <PolicyRowBox>
          <span>Carrying fish is not allowed.</span>
        </PolicyRowBox>
      </PolicySection>

      <PolicySection number={2} title="Child passenger policy">
        <PolicyRowBox badge={badge}>
          <span className="block sm:inline">
            Children above the age of
            <InlineSelect
              value={policy.childTicketAge}
              options={CHILD_AGE_OPTIONS}
              onChange={(v) => patch({ childTicketAge: v })}
              ariaLabel="Child ticket age"
            />
            will need a ticket.
          </span>
        </PolicyRowBox>
      </PolicySection>

      <PolicySection number={3} title="Pets Policy">
        <PolicyRowBox badge={badge}>
          <span>Pets are not allowed</span>
        </PolicyRowBox>
      </PolicySection>

      <PolicySection number={4} title="Toilet Policy">
        <PolicyRowBox>
          <span>In Bus Toilet Facility for Women Passengers Only.</span>
        </PolicyRowBox>
        <PolicyRowBox>
          <span>In Bus Toilet with Only Urinal Facility.</span>
        </PolicyRowBox>
      </PolicySection>

      <PolicySection number={5} title="Route Policy">
        <PolicyRowBox>
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <span className="shrink-0">Bus will pass through</span>
            <AddableInputs
              values={policy.routePassThrough}
              onChange={(v) => patch({ routePassThrough: v })}
              placeholder="Enter location"
            />
          </div>
        </PolicyRowBox>
        <PolicyRowBox>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <span className="shrink-0">This bus starts from</span>
            <input
              type="text"
              value={policy.routeStartsFrom}
              onChange={(e) => patch({ routeStartsFrom: e.target.value })}
              placeholder="Enter city"
              className="h-8 w-full rounded border border-secondary-200 px-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary sm:max-w-xs"
            />
          </div>
        </PolicyRowBox>
      </PolicySection>

      <PolicySection number={6} title="Change of Bus Policy">
        <PolicyRowBox>
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <span className="shrink-0">Passengers may have to change the bus at</span>
            <AddableInputs
              values={policy.changeBusAt}
              onChange={(v) => patch({ changeBusAt: v })}
              placeholder="Enter location"
            />
          </div>
        </PolicyRowBox>
      </PolicySection>
    </div>
  )
}
