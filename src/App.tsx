import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import DashboardLayout from './layouts/DashboardLayout.tsx'
import SuperAdminLayout from './layouts/SuperAdminLayout.tsx'
import DashboardPage from './pages/DashboardPage.tsx'
import LoginPage from './pages/LoginPage.tsx'
import MyDealsPage from './pages/MyDealsPage.tsx'
import BannerAdsPage from './pages/BannerAdsPage.tsx'
import ComplaintsPage from './pages/ComplaintsPage.tsx'
import PriceAlertPage from './pages/PriceAlertPage.tsx'
import CreatePriceAlertHubPage from './pages/CreatePriceAlertHubPage.tsx'
import EditPriceAlertHubPage from './pages/EditPriceAlertHubPage.tsx'
import SeatSellerTravelAgentsPage from './pages/SeatSellerTravelAgentsPage.tsx'
import TravelAgentDealsPage from './pages/TravelAgentDealsPage.tsx'
import RouteSuggestionPage from './pages/RouteSuggestionPage.tsx'
import RatesReviewsPage from './pages/RatesReviewsPage.tsx'
import ServiceDetailsPage from './pages/ServiceDetailsPage.tsx'
import ReviewDetailsPage from './pages/ReviewDetailsPage.tsx'
import SponsoredListingPage from './pages/SponsoredListingPage.tsx'
import GpsIconsPage from './pages/GpsIconsPage.tsx'
import SmsTrackingPage from './pages/SmsTrackingPage.tsx'
import ArrivalReportsPage from './pages/ArrivalReportsPage.tsx'
import GeoCodingPage from './pages/GeoCodingPage.tsx'
import GeoCodingServiceLocationPage from './pages/GeoCodingServiceLocationPage.tsx'
import VehicleAssignmentPage from './pages/VehicleAssignmentPage.tsx'
import VehicleManagementPage from './pages/VehicleManagementPage.tsx'
import BusImagesPage from './pages/BusImagesPage.tsx'
import RestStopsPage from './pages/RestStopsPage.tsx'
import AmenitiesPage from './pages/AmenitiesPage.tsx'
import ServiceNotesPage from './pages/ServiceNotesPage.tsx'
import InventoryHealthCheckPage from './pages/InventoryHealthCheckPage.tsx'
import MyAccountPage from './pages/MyAccountPage.tsx'
import UserManagementPage from './pages/UserManagementPage.tsx'
import TrackingDashboardPage from './pages/TrackingDashboardPage.tsx'
import SuperAdminLoginPage from './pages/super-admin/SuperAdminLoginPage.tsx'
import SuperAdminDashboardPage from './pages/super-admin/SuperAdminDashboardPage.tsx'
import SuperAdminOperatorsPage from './pages/super-admin/SuperAdminOperatorsPage.tsx'
import SuperAdminAgreementsPage from './pages/super-admin/SuperAdminAgreementsPage.tsx'
import SuperAdminPlatformUsersPage from './pages/super-admin/SuperAdminPlatformUsersPage.tsx'
import SuperAdminComplaintsPage from './pages/super-admin/SuperAdminComplaintsPage.tsx'
import SuperAdminRevenueReportPage from './pages/super-admin/SuperAdminRevenueReportPage.tsx'
import SuperAdminBookingsReportPage from './pages/super-admin/SuperAdminBookingsReportPage.tsx'
import SuperAdminSettingsPage from './pages/super-admin/SuperAdminSettingsPage.tsx'
import SuperAdminAuditLogsPage from './pages/super-admin/SuperAdminAuditLogsPage.tsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/super-admin/login" element={<SuperAdminLoginPage />} />
        <Route element={<SuperAdminLayout />}>
          <Route path="/super-admin" element={<Navigate to="/super-admin/dashboard" replace />} />
          <Route path="/super-admin/dashboard" element={<SuperAdminDashboardPage />} />
          <Route path="/super-admin/operators" element={<SuperAdminOperatorsPage />} />
          <Route
            path="/super-admin/operators/pending"
            element={<SuperAdminOperatorsPage pendingOnly />}
          />
          <Route path="/super-admin/agreements" element={<SuperAdminAgreementsPage />} />
          <Route path="/super-admin/platform-users" element={<SuperAdminPlatformUsersPage />} />
          <Route path="/super-admin/complaints" element={<SuperAdminComplaintsPage />} />
          <Route path="/super-admin/reports/revenue" element={<SuperAdminRevenueReportPage />} />
          <Route path="/super-admin/reports/bookings" element={<SuperAdminBookingsReportPage />} />
          <Route path="/super-admin/settings" element={<SuperAdminSettingsPage />} />
          <Route path="/super-admin/audit-logs" element={<SuperAdminAuditLogsPage />} />
        </Route>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/account" element={<MyAccountPage />} />
          <Route path="/user-management" element={<UserManagementPage />} />
          <Route path="/deals" element={<MyDealsPage />} />
          <Route path="/sponsored" element={<SponsoredListingPage />} />
          <Route path="/deals/sponsored" element={<SponsoredListingPage />} />
          <Route path="/banner-ads" element={<BannerAdsPage />} />
          <Route path="/complaints" element={<ComplaintsPage />} />
          <Route path="/rates-reviews" element={<RatesReviewsPage />} />
          <Route path="/rates-reviews/services/:serviceId" element={<ServiceDetailsPage />} />
          <Route
            path="/rates-reviews/services/:serviceId/reviews/:reviewId"
            element={<ReviewDetailsPage />}
          />
          <Route path="/price-alert" element={<PriceAlertPage />} />
          <Route path="/price-alert/create-hub" element={<CreatePriceAlertHubPage />} />
          <Route path="/price-alert/edit-hub/:hubName" element={<EditPriceAlertHubPage />} />
          <Route path="/seatseller" element={<SeatSellerTravelAgentsPage />} />
          <Route path="/travel-agent-deals" element={<TravelAgentDealsPage />} />
          <Route path="/route-suggestion" element={<RouteSuggestionPage />} />
          <Route path="/tracking" element={<TrackingDashboardPage />} />
          <Route path="/tracking/gps-icons" element={<GpsIconsPage />} />
          <Route path="/tracking/sms" element={<SmsTrackingPage />} />
          <Route path="/tracking/arrival-reports" element={<ArrivalReportsPage />} />
          <Route path="/tracking/geo-coding" element={<GeoCodingPage />} />
          <Route
            path="/tracking/geo-coding/services/:serviceId"
            element={<GeoCodingServiceLocationPage />}
          />
          <Route path="/tracking/vehicle-assignment" element={<VehicleAssignmentPage />} />
          <Route path="/tracking/vehicle-management" element={<VehicleManagementPage />} />
          <Route path="/bus-config/bus-images" element={<BusImagesPage />} />
          <Route path="/bus-config/rest-stops" element={<RestStopsPage />} />
          <Route path="/bus-config/amenities" element={<AmenitiesPage />} />
          <Route path="/bus-config/service-notes" element={<ServiceNotesPage />} />
          <Route path="/bus-config/inventory-health-check" element={<InventoryHealthCheckPage />} />
        </Route>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
