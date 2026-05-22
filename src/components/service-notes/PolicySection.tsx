import type { ReactNode } from 'react'

type PolicySectionProps = {
  number: number
  title: string
  children: ReactNode
}

export default function PolicySection({ number, title, children }: PolicySectionProps) {
  return (
    <section className="mb-6">
      <h3 className="mb-3 text-sm font-bold text-ink">
        {number}. {title}
      </h3>
      <div className="space-y-2">{children}</div>
    </section>
  )
}
