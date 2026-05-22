type FilterPillsProps = {
  label: string
  options: readonly string[]
  value: string
  onChange: (value: string) => void
}

export default function FilterPills({ label, options, value, onChange }: FilterPillsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs font-semibold text-ink-muted">{label}</span>
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
            value === opt
              ? 'border-primary bg-primary text-ink-inverse'
              : 'border-secondary-200 bg-surface text-ink hover:border-primary-200'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}
