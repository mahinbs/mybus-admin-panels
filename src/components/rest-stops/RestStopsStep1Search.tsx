type RestStopsStep1SearchProps = {
  source: string
  destination: string
  onSourceChange: (value: string) => void
  onDestinationChange: (value: string) => void
  onSearch: () => void
}

export default function RestStopsStep1Search({
  source,
  destination,
  onSourceChange,
  onDestinationChange,
  onSearch,
}: RestStopsStep1SearchProps) {
  const canSearch = source.trim().length > 0 && destination.trim().length > 0

  return (
    <div className="px-3 py-6 sm:px-4 sm:py-8 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end">
        <div className="w-full min-w-0 sm:max-w-none sm:flex-1 md:max-w-[240px]">
          <label htmlFor="rest-stop-source" className="mb-1.5 block text-sm font-semibold text-ink">
            Source
          </label>
          <input
            id="rest-stop-source"
            type="text"
            value={source}
            onChange={(e) => onSourceChange(e.target.value)}
            placeholder="Enter Source City"
            className="h-11 w-full rounded-md border border-secondary-200 px-3 text-base text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary sm:h-10 sm:text-sm"
          />
        </div>
        <div className="w-full min-w-0 sm:max-w-none sm:flex-1 md:max-w-[240px]">
          <label
            htmlFor="rest-stop-destination"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Destination
          </label>
          <input
            id="rest-stop-destination"
            type="text"
            value={destination}
            onChange={(e) => onDestinationChange(e.target.value)}
            placeholder="Enter Destination City"
            className="h-11 w-full rounded-md border border-secondary-200 px-3 text-base text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary sm:h-10 sm:text-sm"
          />
        </div>
        <button
          type="button"
          disabled={!canSearch}
          onClick={onSearch}
          className="h-11 w-full rounded-md px-8 text-sm font-bold transition disabled:cursor-not-allowed disabled:bg-secondary-200 disabled:text-ink-muted enabled:bg-primary enabled:text-ink-inverse enabled:hover:bg-primary-dark sm:h-10 sm:w-auto"
        >
          Search
        </button>
      </div>
    </div>
  )
}
