import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import DashboardLayout from './components/DashboardLayout.jsx';
import Home from './pages/public/Home.jsx';
import Destinations from './pages/public/Destinations.jsx';
import DestinationDetails from './pages/public/DestinationDetails.jsx';
import Packages from './pages/public/Packages.jsx';
import PackageDetails from './pages/public/PackageDetails.jsx';
import NotFound from './pages/public/NotFound.jsx';
import Login from './pages/auth/Login.jsx';
import Register from './pages/auth/Register.jsx';
import ForgotPassword from './pages/auth/ForgotPassword.jsx';
import ResetPassword from './pages/auth/ResetPassword.jsx';
import TravellerDashboard from './pages/traveller/TravellerDashboard.jsx';
import Trips from './pages/traveller/Trips.jsx';
import TripForm from './pages/traveller/TripForm.jsx';
import TripDetails from './pages/traveller/TripDetails.jsx';
import Checkout from './pages/traveller/Checkout.jsx';
import SavedDestinations from './pages/traveller/SavedDestinations.jsx';
import PartnerDashboard from './pages/partner/PartnerDashboard.jsx';
import ManagePackages from './pages/partner/ManagePackages.jsx';
import PackageForm from './pages/partner/PackageForm.jsx';
import ManageDestinations from './pages/partner/ManageDestinations.jsx';
import DestinationForm from './pages/partner/DestinationForm.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import ManageUsers from './pages/admin/ManageUsers.jsx';
import Bookings from './pages/shared/Bookings.jsx';
import BookingDetails from './pages/shared/BookingDetails.jsx';
import Reviews from './pages/shared/Reviews.jsx';
import Profile from './pages/shared/Profile.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const guard = (roles) => (
  <ProtectedRoute roles={roles}>
    <DashboardLayout />
  </ProtectedRoute>
);

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/destinations/:id" element={<DestinationDetails />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/packages/:id" element={<PackageDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        <Route element={guard()}>
          <Route path="/profile" element={<Profile />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/bookings/:id" element={<BookingDetails />} />
          <Route path="/reviews" element={<Reviews />} />
        </Route>

        <Route element={guard(['traveller'])}>
          <Route path="/dashboard" element={<TravellerDashboard />} />
          <Route path="/trips" element={<Trips />} />
          <Route path="/trips/new" element={<TripForm key="new" />} />
          <Route path="/trips/:id" element={<TripDetails />} />
          <Route path="/trips/:id/edit" element={<TripForm key="edit" />} />
          <Route path="/book/:packageId" element={<Checkout />} />
          <Route path="/saved" element={<SavedDestinations />} />
        </Route>

        <Route element={guard(['partner'])}>
          <Route path="/partner" element={<PartnerDashboard />} />
        </Route>

        <Route element={guard(['partner', 'admin'])}>
          <Route path="/manage/packages" element={<ManagePackages />} />
          <Route path="/manage/packages/new" element={<PackageForm key="new" />} />
          <Route path="/manage/packages/:id/edit" element={<PackageForm key="edit" />} />
          <Route path="/manage/destinations" element={<ManageDestinations />} />
          <Route path="/manage/destinations/new" element={<DestinationForm key="new" />} />
          <Route path="/manage/destinations/:id/edit" element={<DestinationForm key="edit" />} />
        </Route>

        <Route element={guard(['admin'])}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<ManageUsers />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}
