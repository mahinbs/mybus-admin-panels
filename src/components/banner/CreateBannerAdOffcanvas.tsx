import {
  Calendar,
  Check,
  MousePointerClick,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { BANNER_PACKAGES } from '../../data/bannerAdsMock.ts'

type CreateBannerAdOffcanvasProps = {
  open: boolean
  onClose: () => void
}

const ANIMATION_MS = 320

export default function CreateBannerAdOffcanvas({
  open,
  onClose,
}: CreateBannerAdOffcanvasProps) {
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null)
  const [source, setSource] = useState('')
  const [destination, setDestination] = useState('')

  const canContinue =
    selectedPackage !== null && source.trim() !== '' && destination.trim() !== ''

  useEffect(() => {
    if (open) {
      setMounted(true)
      setVisible(false)
      const openTimer = window.setTimeout(() => setVisible(true), 30)
      return () => window.clearTimeout(openTimer)
    }

    setVisible(false)
    const closeTimer = window.setTimeout(() => setMounted(false), ANIMATION_MS)
    return () => window.clearTimeout(closeTimer)
  }, [open])

  useEffect(() => {
    if (!mounted) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [mounted, onClose])

  if (!open && !mounted) return null

  const isClosing = mounted && !open
  const panelAnim = visible
    ? 'offcanvas-panel-enter'
    : isClosing
      ? 'offcanvas-panel-exit'
      : 'translate-x-full'
  const backdropAnim = visible
    ? 'offcanvas-backdrop-enter'
    : isClosing
      ? 'offcanvas-backdrop-exit'
      : 'opacity-0'

  return (
    <div
      className={`fixed inset-0 z-50 flex ${
        visible ? '' : 'pointer-events-none'
      }`}
      aria-hidden={!visible}
    >
      {/* Backdrop */}
      <button
        type="button"
        className={`absolute inset-0 bg-ink/40 ${backdropAnim}`}
        aria-label="Close create banner ad"
        onClick={onClose}
      />

      {/* Panel — slide in from right */}
      <div
        className={`relative ml-auto flex h-full w-full max-w-[calc(100vw-56px)] bg-[#eef0f3] shadow-2xl will-change-transform ${panelAnim}`}
      >
        {/* Left quick nav strip */}
        <aside className="relative z-10 flex w-14 shrink-0 flex-col items-center gap-2 border-r border-secondary-200/80 bg-surface/95 py-4 backdrop-blur-sm">
          <button
            type="button"
            onClick={onClose}
            className="mb-2 flex h-9 w-9 items-center justify-center rounded-full border border-secondary-200 bg-surface shadow-soft hover:bg-surface-muted"
            aria-label="Close"
          >
            <X className="h-5 w-5 text-ink" />
          </button>        
        </aside>

        {/* Main form */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="bg-secondary-800 px-6 py-4">
            <h2 className="text-lg font-bold text-ink-inverse">Create banner AD</h2>
          </header>

          <div className="flex flex-1 flex-col overflow-hidden lg:flex-row">
            <div className="flex-1 overflow-y-auto p-6">
              {/* Package cards */}
              <div className="grid gap-4 md:grid-cols-2">
                {BANNER_PACKAGES.map((pkg) => {
                  const isShared = pkg.id === 'shared'
                  const selected = selectedPackage === pkg.id
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPackage(pkg.id)}
                      className={`rounded-xl border-2 bg-surface p-5 text-left shadow-soft transition ${
                        isShared
                          ? selected
                            ? 'border-warning ring-2 ring-warning/30'
                            : 'border-warning/40 hover:border-warning'
                          : selected
                            ? 'border-primary ring-2 ring-primary/30'
                            : 'border-primary/40 hover:border-primary'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3
                          className={`text-base font-bold ${
                            isShared ? 'text-warning' : 'text-primary'
                          }`}
                        >
                          {pkg.title}
                        </h3>
                        <span className="text-xs font-semibold text-primary hover:underline">
                          Preview
                        </span>
                      </div>
                      <ul className="mt-4 space-y-2.5">
                        {pkg.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-sm text-ink"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </button>
                  )
                })}
              </div>

              {/* Route & dates */}
              <div className="mt-8 max-w-2xl">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="banner-source"
                      className="mb-1 block text-sm font-medium text-ink"
                    >
                      Source
                    </label>
                    <input
                      id="banner-source"
                      type="text"
                      value={source}
                      onChange={(e) => setSource(e.target.value)}
                      placeholder="Enter source city"
                      className="w-full rounded-md border border-secondary-200 bg-surface px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="banner-destination"
                      className="mb-1 block text-sm font-medium text-ink"
                    >
                      Destination
                    </label>
                    <input
                      id="banner-destination"
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="Enter destination city"
                      className="w-full rounded-md border border-secondary-200 bg-surface px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  className="mt-4 flex items-center gap-2 rounded-md border border-secondary-200 bg-surface px-4 py-2.5 text-sm font-medium text-ink hover:border-primary"
                >
                  <Calendar className="h-4 w-4 text-primary" />
                  Select dates
                </button>
                <button
                  type="button"
                  disabled={!canContinue}
                  className="mt-4 rounded-md bg-secondary-300 px-6 py-2.5 text-sm font-bold text-ink-inverse disabled:cursor-not-allowed enabled:bg-primary enabled:hover:bg-primary-dark"
                >
                  Continue
                </button>
              </div>
            </div>

            {/* Summary sidebar */}
            <aside className="flex w-full shrink-0 flex-col border-t border-secondary-200 bg-surface lg:w-80 lg:border-l lg:border-t-0">
              <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-50">
                  <MousePointerClick className="h-8 w-8 text-primary" />
                </div>
                <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink-muted">
                  Once you select source-destination &amp; campaign dates your summary
                  will appear here.
                </p>
              </div>
            </aside>
          </div>

          {/* Footer */}
          <footer className="flex items-center justify-end gap-4 border-t border-secondary-200 bg-surface px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="text-sm font-semibold text-primary hover:underline"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!canContinue}
              className="rounded-md bg-secondary-300 px-6 py-2.5 text-sm font-bold text-ink-inverse disabled:cursor-not-allowed enabled:bg-primary enabled:hover:bg-primary-dark"
            >
              Proceed
            </button>
          </footer>
        </div>
      </div>
    </div>
  )
}
