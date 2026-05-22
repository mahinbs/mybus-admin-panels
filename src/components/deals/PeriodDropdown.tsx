import { ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type PeriodDropdownProps = {
  value: string
  options: readonly string[]
  onChange: (value: string) => void
}

export default function PeriodDropdown({ value, options, onChange }: PeriodDropdownProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex min-w-[100px] items-center justify-between gap-4 rounded-md border border-secondary-200 bg-surface px-3 py-2 text-sm text-ink"
      >
        {value}
        <ChevronDown className={`h-4 w-4 text-ink-muted transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul className="absolute right-0 top-[calc(100%+4px)] z-50 min-w-full overflow-hidden rounded-md border border-secondary-200 bg-surface py-1 shadow-[0_4px_16px_rgba(0,0,0,0.1)]">
          {options.map((opt) => (
            <li key={opt}>
              <button
                type="button"
                onClick={() => {
                  onChange(opt)
                  setOpen(false)
                }}
                className={`w-full px-3 py-2 text-left text-sm hover:bg-primary-50 ${
                  opt === value ? 'bg-primary-50 font-medium text-primary' : 'text-ink'
                }`}
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
