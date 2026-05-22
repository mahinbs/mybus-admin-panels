import { Bus, Check, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import BusImageUploadModal from '../components/bus-images/BusImageUploadModal.tsx'
import {
  BUS_IMAGE_FILTER_CHIPS,
  BUS_IMAGE_ROWS,
  BUS_IMAGE_UPLOAD_TABS,
  type BusImageFilterChipId,
  type BusImageRow,
  type BusImageUploadTab,
} from '../data/busImagesMock.ts'

const DEFAULT_ACTIVE_FILTERS = new Set<BusImageFilterChipId>(['assigned-services'])

export default function BusImagesPage() {
  const [uploadTab, setUploadTab] = useState<BusImageUploadTab>('All')
  const [activeFilters, setActiveFilters] = useState<Set<BusImageFilterChipId>>(
    () => new Set(DEFAULT_ACTIVE_FILTERS),
  )
  const [searchQuery, setSearchQuery] = useState('')
  const [uploadBusType, setUploadBusType] = useState<string | null>(null)

  const toggleFilter = (id: BusImageFilterChipId) => {
    setActiveFilters((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const filtered = useMemo(() => {
    let list = [...BUS_IMAGE_ROWS]
    const q = searchQuery.trim().toLowerCase()

    if (uploadTab === 'Uploaded') {
      list = list.filter((r) => r.uploadState === 'uploaded' || r.uploadState === 'partial')
    } else if (uploadTab === 'Not Uploaded') {
      list = list.filter((r) => r.uploadState === 'not-uploaded')
    }

    if (activeFilters.has('assigned-services')) {
      list = list.filter((r) => r.hasAssignedServices)
    }
    if (activeFilters.has('old-images')) {
      list = list.filter((r) => r.hasOldImages)
    }
    if (activeFilters.has('category-missing')) {
      list = list.filter((r) => r.hasCategoryMissing)
    }
    if (activeFilters.has('low-quality')) {
      list = list.filter((r) => r.hasLowQuality)
    }

    if (q) {
      list = list.filter((r) => r.busType.toLowerCase().includes(q))
    }

    return list
  }, [uploadTab, activeFilters, searchQuery])

  const openUpload = (row: BusImageRow) => {
    setUploadBusType(row.busType)
  }

  return (
    <div className="-m-4 bg-[#eef0f3] lg:-m-6">
      <BusImageUploadModal busType={uploadBusType} onClose={() => setUploadBusType(null)} />

      <div className="border-b border-secondary-200 bg-surface-muted px-4 py-2.5 text-sm text-ink lg:px-6">
        Please check, <strong>1 agreement(s)</strong> available for your action!{' '}
        <button
          type="button"
          className="font-semibold text-primary underline-offset-2 hover:underline"
        >
          Click here
        </button>
      </div>

      <div className="space-y-4 px-4 py-4 lg:px-6 lg:py-5">
        <div className="flex items-center gap-2">
          <Bus className="h-5 w-5 text-primary" strokeWidth={2} />
          <h1 className="text-xl font-bold text-ink">Bus Images</h1>
        </div>

        <section className="overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
          <div className="flex flex-wrap items-center gap-2 border-b border-secondary-200 px-4 py-3">
            <div className="flex rounded-md border border-secondary-200 p-0.5">
              {BUS_IMAGE_UPLOAD_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setUploadTab(tab)}
                  className={`rounded px-4 py-1.5 text-sm font-semibold transition ${
                    uploadTab === tab
                      ? 'bg-primary text-ink-inverse'
                      : 'text-ink-muted hover:bg-surface-muted hover:text-ink'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {BUS_IMAGE_FILTER_CHIPS.map((chip) => {
                const active = activeFilters.has(chip.id)
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => toggleFilter(chip.id)}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'border-primary bg-primary-50 text-primary'
                        : 'border-secondary-200 bg-surface text-ink hover:border-primary/40'
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                    {chip.label}
                  </button>
                )
              })}
            </div>

            <div className="relative ml-auto min-w-[200px] flex-1 sm:max-w-[240px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Bus Type"
                className="h-9 w-full rounded border border-secondary-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-secondary-200 bg-secondary-50 text-xs font-semibold text-ink-muted">
                  <th className="px-4 py-3">Bus Type</th>
                  <th className="px-4 py-3">Assigned services</th>
                  <th className="px-4 py-3">Image upload status</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-10 text-center text-ink-muted">
                      No bus types match your filters.
                    </td>
                  </tr>
                ) : (
                  filtered.map((row) => (
                    <tr
                      key={row.id}
                      className="border-b border-secondary-100 last:border-0 hover:bg-surface-muted/40"
                    >
                      <td className="px-4 py-3.5 font-medium text-ink">{row.busType}</td>
                      <td className="px-4 py-3.5 text-ink">{row.assignedServices}</td>
                      <td className="px-4 py-3.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-ink">{row.imageCount}</span>
                          <span className="rounded border border-danger/30 bg-danger-light px-2 py-0.5 text-xs font-semibold text-danger">
                            {row.statusLabel}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => openUpload(row)}
                          className="rounded-md border border-primary px-4 py-1.5 text-sm font-semibold text-primary transition hover:bg-primary-50"
                        >
                          {row.action === 'upload' ? 'Upload' : 'View/Add'}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}
