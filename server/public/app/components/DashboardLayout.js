import { jsx, jsxs } from "react/jsx-runtime";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.js";
const menus = {
  traveller: [
    ["/dashboard", "Overview"],
    ["/trips", "My Trips"],
    ["/bookings", "My Bookings"],
    ["/saved", "Saved Places"],
    ["/reviews", "My Reviews"],
    ["/profile", "Profile"]
  ],
  partner: [
    ["/partner", "Overview"],
    ["/manage/packages", "Packages"],
    ["/manage/destinations", "Destinations"],
    ["/bookings", "Bookings"],
    ["/reviews", "Reviews"],
    ["/profile", "Profile"]
  ],
  admin: [
    ["/admin", "Reports"],
    ["/admin/users", "Users"],
    ["/manage/destinations", "Destinations"],
    ["/manage/packages", "Packages"],
    ["/bookings", "Bookings"],
    ["/reviews", "Reviews"],
    ["/profile", "Profile"]
  ]
};
function DashboardLayout() {
  const { user } = useAuth();
  return jsxs("div", { className: "dashboard", children: [
    jsx("aside", { className: "sidebar", children: menus[user.role].map(([to, label]) => jsx(NavLink, { to, end: to === "/admin", children: label }, to)) }),
    jsx("main", { className: "dashboard-content", children: jsx(Outlet, {}) })
  ] });
}
export {
  DashboardLayout as default
};
