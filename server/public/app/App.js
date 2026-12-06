import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.js";
import Footer from "./components/Footer.js";
import ProtectedRoute from "./components/ProtectedRoute.js";
import DashboardLayout from "./components/DashboardLayout.js";
import Home from "./pages/public/Home.js";
import Destinations from "./pages/public/Destinations.js";
import DestinationDetails from "./pages/public/DestinationDetails.js";
import Packages from "./pages/public/Packages.js";
import PackageDetails from "./pages/public/PackageDetails.js";
import NotFound from "./pages/public/NotFound.js";
import Login from "./pages/auth/Login.js";
import Register from "./pages/auth/Register.js";
import ForgotPassword from "./pages/auth/ForgotPassword.js";
import ResetPassword from "./pages/auth/ResetPassword.js";
import TravellerDashboard from "./pages/traveller/TravellerDashboard.js";
import Trips from "./pages/traveller/Trips.js";
import TripForm from "./pages/traveller/TripForm.js";
import TripDetails from "./pages/traveller/TripDetails.js";
import Checkout from "./pages/traveller/Checkout.js";
import SavedDestinations from "./pages/traveller/SavedDestinations.js";
import PartnerDashboard from "./pages/partner/PartnerDashboard.js";
import ManagePackages from "./pages/partner/ManagePackages.js";
import PackageForm from "./pages/partner/PackageForm.js";
import ManageDestinations from "./pages/partner/ManageDestinations.js";
import DestinationForm from "./pages/partner/DestinationForm.js";
import AdminDashboard from "./pages/admin/AdminDashboard.js";
import ManageUsers from "./pages/admin/ManageUsers.js";
import Bookings from "./pages/shared/Bookings.js";
import BookingDetails from "./pages/shared/BookingDetails.js";
import Reviews from "./pages/shared/Reviews.js";
import Profile from "./pages/shared/Profile.js";
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
const guard = (roles) => jsx(ProtectedRoute, { roles, children: jsx(DashboardLayout, {}) });
function App() {
  return jsxs(Fragment, { children: [
    jsx(ScrollToTop, {}),
    jsx(Navbar, {}),
    jsxs(Routes, { children: [
      jsx(Route, { path: "/", element: jsx(Home, {}) }),
      jsx(Route, { path: "/destinations", element: jsx(Destinations, {}) }),
      jsx(Route, { path: "/destinations/:id", element: jsx(DestinationDetails, {}) }),
      jsx(Route, { path: "/packages", element: jsx(Packages, {}) }),
      jsx(Route, { path: "/packages/:id", element: jsx(PackageDetails, {}) }),
      jsx(Route, { path: "/login", element: jsx(Login, {}) }),
      jsx(Route, { path: "/register", element: jsx(Register, {}) }),
      jsx(Route, { path: "/forgot-password", element: jsx(ForgotPassword, {}) }),
      jsx(Route, { path: "/reset-password/:token", element: jsx(ResetPassword, {}) }),
      jsxs(Route, { element: guard(), children: [
        jsx(Route, { path: "/profile", element: jsx(Profile, {}) }),
        jsx(Route, { path: "/bookings", element: jsx(Bookings, {}) }),
        jsx(Route, { path: "/bookings/:id", element: jsx(BookingDetails, {}) }),
        jsx(Route, { path: "/reviews", element: jsx(Reviews, {}) })
      ] }),
      jsxs(Route, { element: guard(["traveller"]), children: [
        jsx(Route, { path: "/dashboard", element: jsx(TravellerDashboard, {}) }),
        jsx(Route, { path: "/trips", element: jsx(Trips, {}) }),
        jsx(Route, { path: "/trips/new", element: jsx(TripForm, {}, "new") }),
        jsx(Route, { path: "/trips/:id", element: jsx(TripDetails, {}) }),
        jsx(Route, { path: "/trips/:id/edit", element: jsx(TripForm, {}, "edit") }),
        jsx(Route, { path: "/book/:packageId", element: jsx(Checkout, {}) }),
        jsx(Route, { path: "/saved", element: jsx(SavedDestinations, {}) })
      ] }),
      jsx(Route, { element: guard(["partner"]), children: jsx(Route, { path: "/partner", element: jsx(PartnerDashboard, {}) }) }),
      jsxs(Route, { element: guard(["partner", "admin"]), children: [
        jsx(Route, { path: "/manage/packages", element: jsx(ManagePackages, {}) }),
        jsx(Route, { path: "/manage/packages/new", element: jsx(PackageForm, {}, "new") }),
        jsx(Route, { path: "/manage/packages/:id/edit", element: jsx(PackageForm, {}, "edit") }),
        jsx(Route, { path: "/manage/destinations", element: jsx(ManageDestinations, {}) }),
        jsx(Route, { path: "/manage/destinations/new", element: jsx(DestinationForm, {}, "new") }),
        jsx(Route, { path: "/manage/destinations/:id/edit", element: jsx(DestinationForm, {}, "edit") })
      ] }),
      jsxs(Route, { element: guard(["admin"]), children: [
        jsx(Route, { path: "/admin", element: jsx(AdminDashboard, {}) }),
        jsx(Route, { path: "/admin/users", element: jsx(ManageUsers, {}) })
      ] }),
      jsx(Route, { path: "*", element: jsx(NotFound, {}) })
    ] }),
    jsx(Footer, {})
  ] });
}
export {
  App as default
};
