import { BarChart3, Bus, Percent, Search, Star, Users } from 'lucide-react'
import type { SeatSellerFeatureIcon } from '../../data/seatsellerMock.ts'

export default function FeatureIllustration({ type }: { type: SeatSellerFeatureIcon }) {
  const boxClass =
    'flex h-20 w-24 shrink-0 items-center justify-center rounded-lg border border-primary-100 bg-surface shadow-soft'

  switch (type) {
    case 'super':
      return (
        <div className={boxClass}>
          <div className="text-center">
            <Star className="mx-auto h-5 w-5 fill-warning text-warning" />
            <p className="mt-1 text-[9px] font-bold leading-tight text-primary">Super</p>
            <p className="text-[9px] font-bold leading-tight text-primary">Agents</p>
          </div>
        </div>
      )
    case 'commission':
      return (
        <div className={boxClass}>
          <div className="relative flex items-center gap-0.5">
            <Users className="h-5 w-5 text-primary-300" />
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100">
              <Percent className="h-4 w-4 text-primary" strokeWidth={2.5} />
            </div>
            <Users className="h-5 w-5 text-primary-300" />
          </div>
        </div>
      )
    case 'visibility':
      return (
        <div className={boxClass}>
          <div className="space-y-1">
            <Search className="mx-auto h-4 w-4 text-primary" />
            <div className="space-y-0.5">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-1">
                  <Bus className="h-2.5 w-2.5 text-ink-muted" />
                  <div className="h-1 w-10 rounded bg-secondary-200" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    case 'analytics':
      return (
        <div className={boxClass}>
          <div className="flex items-end gap-0.5">
            <BarChart3 className="h-8 w-8 text-primary" strokeWidth={1.5} />
            <span className="mb-1 text-sm font-bold text-success">₹</span>
          </div>
        </div>
      )
    default:
      return null
  }
}
