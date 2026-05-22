import AlertBanners from '../components/dashboard/AlertBanners.tsx'
import PerformanceChart from '../components/dashboard/PerformanceChart.tsx'
import ProgramCards from '../components/dashboard/ProgramCards.tsx'
import PromoCarousel from '../components/dashboard/PromoCarousel.tsx'
import ServicesAttention from '../components/dashboard/ServicesAttention.tsx'
import TodaysSales from '../components/dashboard/TodaysSales.tsx'

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <AlertBanners />
      <TodaysSales />
      <ServicesAttention />
      <PerformanceChart />
      <ProgramCards />
      <PromoCarousel />
    </div>
  )
}
