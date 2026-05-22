import { useState } from 'react'
import { DEFAULT_GLOBAL_POLICY, type GlobalPolicyState } from '../../data/serviceNotesMock.ts'
import PolicyFields from './PolicyFields.tsx'

export default function GlobalLevelTab() {
  const [policy, setPolicy] = useState<GlobalPolicyState>(DEFAULT_GLOBAL_POLICY)
  const [saved, setSaved] = useState(false)

  return (
    <div className="px-4 py-6 lg:px-6">
      <PolicyFields
        policy={policy}
        onChange={(p) => {
          setPolicy(p)
          setSaved(false)
        }}
      />
      <button
        type="button"
        onClick={() => setSaved(true)}
        className="mt-4 w-full rounded-md bg-primary px-8 py-2.5 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark sm:w-auto"
      >
        Save policies
      </button>
      {saved && (
        <p className="mt-2 text-sm font-medium text-success">Global policies saved</p>
      )}
    </div>
  )
}
