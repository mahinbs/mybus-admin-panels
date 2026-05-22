import TrackingCardFooter from './TrackingCardFooter.tsx'

export default function GpsDevicesCard() {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-secondary-200 bg-surface shadow-soft">
      <div className="border-b border-secondary-100 px-4 py-3">
        <h2 className="text-sm font-bold text-ink">GPS Devices</h2>
      </div>

      <div className="flex flex-1 items-center justify-center px-6 py-12">
        <p className="text-center text-lg font-bold leading-snug text-success lg:text-xl">
          All GPS Devices are working as expected.
        </p>
      </div>

      <TrackingCardFooter
        message="0 pax affected"
        actionLabel="View not working devices"
      />
    </article>
  )
}
