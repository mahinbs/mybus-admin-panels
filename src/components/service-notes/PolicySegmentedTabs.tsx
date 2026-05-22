import { SERVICE_NOTES_TABS, type ServiceNotesTabId } from '../../data/serviceNotesMock.ts'

type PolicySegmentedTabsProps = {
  activeTab: ServiceNotesTabId
  onChange: (tab: ServiceNotesTabId) => void
}

export default function PolicySegmentedTabs({ activeTab, onChange }: PolicySegmentedTabsProps) {
  return (
    <div className="flex w-full flex-col sm:inline-flex sm:w-auto sm:flex-row sm:border sm:border-secondary-200">
      {SERVICE_NOTES_TABS.map((tab, index) => {
        const active = activeTab === tab.id
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`w-full px-4 py-2.5 text-left text-sm font-semibold transition sm:w-auto sm:text-center ${
              index > 0 ? 'sm:border-l sm:border-secondary-200' : 'border-b border-secondary-200 sm:border-b-0'
            } ${
              active
                ? 'bg-secondary-700 text-ink-inverse'
                : 'bg-surface text-ink hover:bg-surface-muted'
            }`}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
