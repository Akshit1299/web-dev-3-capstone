import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
function Footer() {
  return jsx("footer", { className: "site-footer", children: jsxs("div", { className: "container", children: [
    jsxs("div", { className: "row g-4", children: [
      jsxs("div", { className: "col-md-5", children: [
        jsx("h4", { children: "TripNest" }),
        jsx("p", { className: "mb-0", children: "Discover destinations, plan day-wise itineraries and book tours, hotels and activities from local travel partners." })
      ] }),
      jsxs("div", { className: "col-6 col-md-3", children: [
        jsx("h4", { children: "Explore" }),
        jsx(Link, { to: "/destinations", children: "Destinations" }),
        jsx(Link, { to: "/packages", children: "Packages" }),
        jsx(Link, { to: "/trips/new", children: "Trip planner" })
      ] }),
      jsxs("div", { className: "col-6 col-md-4", children: [
        jsx("h4", { children: "Account" }),
        jsx(Link, { to: "/login", children: "Log in" }),
        jsx(Link, { to: "/register", children: "Create an account" }),
        jsx(Link, { to: "/register", children: "List your packages" })
      ] })
    ] }),
    jsx("div", { className: "footer-note", children: "Student capstone project. All payments are simulated and no card details are collected. Destination photos from Wikimedia Commons." })
  ] }) });
}
export {
  Footer as default
};
