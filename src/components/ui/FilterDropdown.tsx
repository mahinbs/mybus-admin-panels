import { Check, ChevronDown, Search } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'

type FilterDropdownProps = {
  prefixLabel: string
  value: string
  options: string[]
  onChange: (value: string) => void
  searchable?: boolean
  /** "sort" → "Sort by: Low occupancy" | "filter" → "Source : All" (value bold) */
  variant?: 'sort' | 'filter'
  /** Show only the selected value in the trigger (e.g. "All source") */
  valueOnly?: boolean
  className?: string
}

export default function FilterDropdown({
  prefixLabel,
  value,
  options,
  onChange,
  searchable = false,
  variant = 'filter',
  valueOnly = false,
  className = '',
}: FilterDropdownProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const rootRef = useRef<HTMLDivElement>(null)
  const searchId = useId()

  const filtered = searchable
    ? options.filter((opt) => opt.toLowerCase().includes(query.trim().toLowerCase()))
    : options

  useEffect(() => {
    if (!open) {
      setQuery('')
      return
    }
    const handleClickOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  const triggerText = valueOnly ? (
    <span className="font-semibold text-ink">{value}</span>
  ) : variant === 'sort' ? (
    <span className="text-ink">
      {prefixLabel}: {value}
    </span>
  ) : (
    <span className="text-ink">
      {prefixLabel} : <span className="font-semibold">{value}</span>
    </span>
  )

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={`flex items-center justify-between gap-6 rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm whitespace-nowrap transition hover:border-secondary-300 ${
          searchable ? 'min-w-[180px]' : 'min-w-[160px]'
        } ${open ? 'border-primary ring-1 ring-primary/20' : ''}`}
      >
        {triggerText}
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-ink transition ${open ? 'rotate-180' : ''}`}
          strokeWidth={2}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 top-[calc(100%+4px)] z-50 min-w-[220px] overflow-hidden rounded-md border border-secondary-200 bg-surface shadow-[0_4px_20px_rgba(0,0,0,0.12)] sm:min-w-full"
        >
          {searchable && (
            <div className="border-b border-secondary-200 px-3 py-2.5">
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4 shrink-0 text-ink-muted" strokeWidth={2} />
                <input
                  id={searchId}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="search"
                  className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted/80 outline-none"
                  autoFocus
                />
              </div>
            </div>
          )}

          <ul className="max-h-56 overflow-y-auto py-1">
            {filtered.length === 0 ? (
              <li className="px-4 py-2.5 text-sm text-ink-muted">No results</li>
            ) : (
              filtered.map((option) => {
                const selected = option === value
                return (
                  <li key={option} role="option" aria-selected={selected}>
                    <button
                      type="button"
                      onClick={() => {
                        onChange(option)
                        setOpen(false)
                      }}
                      className={`flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm text-ink transition hover:bg-primary-50 ${
                        selected ? 'bg-primary-50' : ''
                      }`}
                    >
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center">
                        {selected && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                      </span>
                      <span className={selected ? 'font-medium' : ''}>{option}</span>
                    </button>
                  </li>
                )
              })
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
