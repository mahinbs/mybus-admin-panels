export default function AgentDealsEmptyIllustration() {
  return (
    <div className="relative mx-auto flex h-40 w-56 items-center justify-center">
      <div
        className="absolute inset-0 rounded-full border-2 border-dashed border-secondary-200"
        aria-hidden
      />
      <div className="relative h-24 w-32 rotate-[-6deg] rounded-lg border border-secondary-200 bg-surface shadow-soft" />
      <div className="relative -ml-8 h-24 w-32 rotate-[6deg] rounded-lg border border-secondary-200 bg-surface shadow-md" />
    </div>
  )
}
