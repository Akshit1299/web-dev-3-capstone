import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useFetch from "../../hooks/useFetch.js";
import AsyncContent from "../../components/AsyncContent.js";
import DestinationTile from "../../components/DestinationTile.js";
import PackageCard from "../../components/PackageCard.js";
import EmptyState from "../../components/EmptyState.js";
import { CATEGORIES, commons } from "../../services/format.js";
const steps = [
  ["\u25CE", "Plan the days", "Create a trip, add activities day by day and reorder them as plans change."],
  ["\u2713", "Book with partners", "Choose a tour, hotel or activity, check seats for your dates and send a booking request."],
  ["\u2605", "Travel and review", "Follow your booking status, keep the itinerary handy and review the trip afterwards."]
];
function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const navigate = useNavigate();
  const destinations = useFetch("/destinations?limit=5");
  const packages = useFetch("/packages?limit=3&sort=rating");
  const handleSearch = (e) => {
    e.preventDefault();
    const query = new URLSearchParams();
    if (search.trim()) query.set("search", search.trim());
    if (category) query.set("category", category);
    navigate(`/destinations?${query.toString()}`);
  };
  const heroImage = commons("Mountains, Manali, Himachal Pradesh.jpg", 2e3);
  return jsxs(Fragment, { children: [
    jsx("section", { className: "hero", style: { backgroundImage: `url("${heroImage}")` }, children: jsxs("div", { className: "container", children: [
      jsx("h1", { children: "Your next trip, planned day by day" }),
      jsx("p", { className: "lead mt-3", children: "Pick a destination, build an itinerary and book tours, hotels and activities from local travel partners." }),
      jsxs("form", { className: "search-bar", onSubmit: handleSearch, children: [
        jsx("input", { className: "form-control", placeholder: "Where do you want to go?", "aria-label": "Search destinations", value: search, onChange: (e) => setSearch(e.target.value) }),
        jsxs("select", { className: "form-select", "aria-label": "Category", value: category, onChange: (e) => setCategory(e.target.value), children: [
          jsx("option", { value: "", children: "Any kind of trip" }),
          CATEGORIES.map((item) => jsx("option", { children: item }, item))
        ] }),
        jsx("button", { className: "btn btn-accent px-4", children: "Search" })
      ] }),
      jsx("div", { className: "chip-row", children: ["Beach", "Mountain", "Heritage", "Wildlife"].map((item) => jsx(Link, { className: "chip", to: `/destinations?category=${item}`, children: item }, item)) })
    ] }) }),
    jsxs("div", { className: "container", children: [
      jsxs("section", { className: "section", children: [
        jsxs("div", { className: "section-head", children: [
          jsxs("div", { children: [
            jsx("h2", { children: "Explore destinations" }),
            jsx("p", { children: "Beaches, mountains, forts and wildlife, with the best time to visit for each." })
          ] }),
          jsx(Link, { to: "/destinations", children: "See all" })
        ] }),
        jsx(AsyncContent, { request: destinations, children: (data) => data.destinations.length ? jsx("div", { className: "mosaic", children: data.destinations.map((item) => jsx(DestinationTile, { destination: item }, item._id)) }) : jsx(EmptyState, { message: "No destinations have been added yet" }) })
      ] }),
      jsxs("section", { className: "section", children: [
        jsxs("div", { className: "section-head", children: [
          jsxs("div", { children: [
            jsx("h2", { children: "Top rated packages" }),
            jsx("p", { children: "Tours, stays and activities travellers have enjoyed." })
          ] }),
          jsx(Link, { to: "/packages", children: "See all" })
        ] }),
        jsx(AsyncContent, { request: packages, children: (data) => data.packages.length ? jsx("div", { className: "row g-4", children: data.packages.map((item) => jsx("div", { className: "col-md-6 col-lg-4", children: jsx(PackageCard, { pack: item }) }, item._id)) }) : jsx(EmptyState, { message: "No packages are available yet" }) })
      ] }),
      jsxs("section", { className: "section", children: [
        jsx("div", { className: "section-head", children: jsx("div", { children: jsx("h2", { children: "How TripNest works" }) }) }),
        jsx("div", { className: "steps", children: steps.map(([icon, title, text]) => jsxs("div", { className: "step", children: [
          jsx("div", { className: "step-icon", "aria-hidden": "true", children: icon }),
          jsx("h3", { children: title }),
          jsx("p", { children: text })
        ] }, title)) })
      ] }),
      jsx("section", { className: "section", children: jsxs("div", { className: "partner-banner", children: [
        jsxs("div", { children: [
          jsx("h2", { children: "Run tours, a hotel or activities?" }),
          jsx("p", { children: "Create a partner account, list your packages with prices and seats, and confirm bookings from your own dashboard." })
        ] }),
        jsx(Link, { className: "btn btn-accent btn-lg", to: "/register", children: "List your packages" })
      ] }) })
    ] })
  ] });
}
export {
  Home as default
};
