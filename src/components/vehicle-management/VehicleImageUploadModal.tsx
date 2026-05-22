import { Plus, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import {
  BUS_IMAGE_SUBCATEGORIES,
  IMAGE_CATEGORY_TABS,
  type VehicleMgmtRow,
} from '../../data/vehicleManagementMock.ts'

type VehicleImageUploadModalProps = {
  vehicle: VehicleMgmtRow | null
  onClose: () => void
}

export default function VehicleImageUploadModal({
  vehicle,
  onClose,
}: VehicleImageUploadModalProps) {
  const [categoryTab, setCategoryTab] = useState<(typeof IMAGE_CATEGORY_TABS)[number]>(
    IMAGE_CATEGORY_TABS[0],
  )
  const [subCategory, setSubCategory] = useState<(typeof BUS_IMAGE_SUBCATEGORIES)[number]>(
    BUS_IMAGE_SUBCATEGORIES[0],
  )

  useEffect(() => {
    if (!vehicle) return
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [vehicle, onClose])

  useEffect(() => {
    if (vehicle) {
      setCategoryTab(IMAGE_CATEGORY_TABS[0])
      setSubCategory(BUS_IMAGE_SUBCATEGORIES[0])
    }
  }, [vehicle])

  if (!vehicle) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-image-upload-title"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close dialog"
        onClick={onClose}
      />

      <div className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg bg-surface shadow-[0_8px_40px_rgba(0,0,0,0.2)]">
        <div className="flex items-center justify-between bg-primary-800 px-4 py-3 text-ink-inverse">
          <h2 id="vehicle-image-upload-title" className="text-sm font-bold">
            Image Upload: {vehicle.registrationNo}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-0.5 transition hover:bg-white/15"
            aria-label="Close"
          >
            <X className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-4">
          <p className="text-sm font-semibold text-ink">Image Category Selection</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {IMAGE_CATEGORY_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setCategoryTab(tab)}
                className={`rounded-md border-2 px-3 py-3 text-center text-sm font-semibold transition ${
                  categoryTab === tab
                    ? 'border-primary bg-primary-50 text-primary'
                    : 'border-secondary-200 bg-surface text-ink-muted hover:border-secondary-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {categoryTab === 'Bus Images' && (
            <>
              <div className="mt-5 flex flex-wrap gap-4 border-b border-secondary-200">
                {BUS_IMAGE_SUBCATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSubCategory(cat)}
                    className={`border-b-2 pb-2 text-sm font-medium transition ${
                      subCategory === cat
                        ? 'border-primary text-primary'
                        : 'border-transparent text-ink-muted hover:text-ink'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="mt-6 min-h-[200px]">
                <button
                  type="button"
                  className="flex h-28 w-28 flex-col items-center justify-center gap-1 rounded-md border-2 border-dashed border-primary/50 bg-primary-50/30 text-primary transition hover:border-primary hover:bg-primary-50"
                >
                  <Plus className="h-8 w-8" strokeWidth={1.5} />
                  <span className="text-xs font-semibold">Add Image</span>
                </button>
              </div>
            </>
          )}

          {categoryTab === 'Professional Images' && (
            <p className="mt-6 py-8 text-center text-sm text-ink-muted">
              No professional images uploaded yet.
            </p>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-secondary-200 px-5 py-3">
          <button
            type="button"
            className="text-sm font-semibold text-danger hover:underline"
          >
            Delete All
          </button>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-primary bg-surface px-5 py-2 text-sm font-bold text-primary transition hover:bg-primary-50"
            >
              Cancel
            </button>
            <button
              type="button"
              className="rounded-md bg-primary px-5 py-2 text-sm font-bold text-ink-inverse transition hover:bg-primary-dark"
            >
              Upload Images
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
