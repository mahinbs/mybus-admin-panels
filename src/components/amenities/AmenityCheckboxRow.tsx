type AmenityCheckboxRowProps = {
  label: string
  checked: boolean
  disabled?: boolean
  onChange?: (checked: boolean) => void
  zebra?: boolean
}

export default function AmenityCheckboxRow({
  label,
  checked,
  disabled = false,
  onChange,
  zebra = false,
}: AmenityCheckboxRowProps) {
  return (
    <label
      className={`flex min-h-[44px] cursor-pointer items-center gap-3 px-3 py-3 sm:min-h-0 sm:px-4 sm:py-2.5 ${
        zebra ? 'bg-primary-50/40' : 'bg-surface'
      } ${disabled ? 'cursor-default opacity-60' : ''}`}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="h-5 w-5 shrink-0 rounded border-secondary-300 text-primary focus:ring-primary disabled:cursor-default sm:h-4 sm:w-4"
      />
      <span
        className={`min-w-0 flex-1 text-sm leading-snug ${disabled ? 'text-ink-muted' : 'text-ink'}`}
      >
        {label}
      </span>
    </label>
  )
}
