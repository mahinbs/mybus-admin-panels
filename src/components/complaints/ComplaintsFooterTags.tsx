import type { ComplaintsFooterGroup, ComplaintsTag } from '../../data/complaintsMock.ts'

function TagPill({ tag }: { tag: ComplaintsTag }) {
  const isPrimary = tag.variant === 'primary'

  return (
    <span
      className={`inline-flex max-w-full items-center gap-1 rounded border px-2.5 py-1 text-xs font-medium ${
        isPrimary
          ? 'border-primary-200 bg-primary-50 text-primary'
          : 'border-danger/20 bg-surface text-ink'
      }`}
    >
      <span className="truncate">{tag.label}</span>
      {tag.percent != null && (
        <span className="shrink-0 font-bold text-danger">{tag.percent}%</span>
      )}
    </span>
  )
}

export default function ComplaintsFooterTags({
  groups,
}: {
  groups: ComplaintsFooterGroup[]
}) {
  return (
    <div className="flex flex-col gap-3 border-t border-secondary-100 px-4 py-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
      {groups.map((group) => (
        <div key={group.title} className="min-w-0 flex-1">
          <p className="mb-1.5 text-xs font-semibold text-ink-muted">{group.title}</p>
          <div className="flex flex-wrap gap-1.5">
            {group.tags.map((tag) => (
              <TagPill key={tag.label} tag={tag} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
