import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.js";
import { homeFor } from "../services/format.js";
function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const floating = pathname === "/" || pathname === "/login" || pathname === "/register" || pathname === "/forgot-password" || pathname.startsWith("/reset-password");
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const handleLogout = async () => {
    navigate("/");
    await logout();
  };
  const classes = ["navbar", "navbar-expand-md", "navbar-dark", "navbar-main"];
  if (floating) classes.push("navbar-floating");
  else classes.push("sticky-top");
  if (scrolled) classes.push("navbar-scrolled");
  return jsx("nav", { className: classes.join(" "), children: jsxs("div", { className: "container", children: [
    jsxs(Link, { className: "navbar-brand", to: "/", children: [
      "Trip",
      jsx("span", { children: "Nest" })
    ] }),
    jsx("button", { className: "navbar-toggler", type: "button", "aria-label": "Menu", onClick: () => setOpen(!open), children: jsx("span", { className: "navbar-toggler-icon" }) }),
    jsxs("div", { className: `collapse navbar-collapse ${open ? "show" : ""}`, children: [
      jsxs("div", { className: "navbar-nav me-auto", children: [
        jsx(NavLink, { className: "nav-link", to: "/destinations", children: "Destinations" }),
        jsx(NavLink, { className: "nav-link", to: "/packages", children: "Packages" })
      ] }),
      jsx("div", { className: "navbar-nav align-items-md-center gap-md-2", children: user ? jsxs(Fragment, { children: [
        jsx(NavLink, { className: "nav-link", to: homeFor(user.role), children: "Dashboard" }),
        jsx(NavLink, { className: "nav-link", to: "/profile", children: user.name }),
        jsx("button", { className: "btn btn-sm btn-light align-self-start align-self-md-center", onClick: handleLogout, children: "Logout" })
      ] }) : jsxs(Fragment, { children: [
        jsx(NavLink, { className: "nav-link", to: "/login", children: "Login" }),
        jsx(Link, { className: "btn btn-sm btn-accent align-self-start align-self-md-center", to: "/register", children: "Register" })
      ] }) })
    ] })
  ] }) });
}
export {
  Navbar as default
};
