import { Coins, Megaphone } from 'lucide-react'
import { useState } from 'react'

const PROMOS = [
  {
    id: 'loan',
    title: 'Loan available for you',
    subtitle: 'Quick Funds for your business',
    cta: 'View details',
    className: 'bg-gradient-to-br from-primary-600 to-primary-800 text-ink-inverse',
    icon: Coins,
  },
  {
    id: 'deal',
    title: 'MY Deal 2.0',
    subtitle: 'Boost bookings with smart offers',
    cta: 'See benefits',
    className: 'bg-gradient-to-br from-primary-400 to-primary-600 text-ink-inverse',
    icon: Megaphone,
  },
  {
    id: 'bus',
    title: 'VOLVO 9600',
    subtitle: 'Premium fleet upgrade',
    cta: 'Know more',
    className: 'bg-secondary-900 text-ink-inverse',
    image: '/login-hero.jpg',
  },
  {
    id: 'training',
    title: 'Staff training',
    subtitle: 'Upskill your team today',
    cta: 'Start now',
    className: 'bg-gradient-to-br from-primary-300 to-primary-500 text-ink-inverse',
    icon: Megaphone,
  },
]

export default function PromoCarousel() {
  const [active, setActive] = useState(0)

  return (
    <section>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {PROMOS.map((promo) => (
          <div
            key={promo.id}
            className={`relative overflow-hidden rounded-xl p-4 shadow-soft ${promo.className} min-h-[120px]`}
          >
            {'image' in promo && promo.image ? (
              <>
                <img
                  src={promo.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-40"
                />
                <div className="relative z-10">
                  <h3 className="text-lg font-bold">{promo.title}</h3>
                  <p className="mt-1 text-sm opacity-90">{promo.subtitle}</p>
                  <button type="button" className="mt-3 text-sm font-bold underline">
                    {promo.cta}
                  </button>
                </div>
              </>
            ) : (
              <>
                {promo.icon && (
                  <promo.icon className="absolute right-3 top-3 h-10 w-10 opacity-30" />
                )}
                <h3 className="text-base font-bold">{promo.title}</h3>
                <p className="mt-1 text-sm opacity-90">{promo.subtitle}</p>
                <button type="button" className="mt-3 text-sm font-bold underline">
                  {promo.cta}
                </button>
              </>
            )}
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-center gap-1.5">
        {PROMOS.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-2 w-2 rounded-full transition ${
              active === i ? 'bg-primary w-4' : 'bg-secondary-300'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
