import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch.js";
import { useAuth } from "../../context/AuthContext.js";
import AsyncContent from "../../components/AsyncContent.js";
import PageHeader from "../../components/PageHeader.js";
import StatCards from "../../components/StatCards.js";
import BookingTable from "../../components/BookingTable.js";
import EmptyState from "../../components/EmptyState.js";
import { formatDate } from "../../services/format.js";
function TravellerDashboard() {
  const { user } = useAuth();
  const request = useFetch("/dashboard/traveller");
  return jsxs(Fragment, { children: [
    jsx(PageHeader, { title: `Welcome, ${user.name}`, children: jsx(Link, { className: "btn btn-primary", to: "/trips/new", children: "Plan a new trip" }) }),
    jsx(AsyncContent, { request, children: ({ stats, upcomingTrips, recent }) => jsxs(Fragment, { children: [
      jsx(StatCards, { items: [["Trips", stats.trips], ["Bookings", stats.bookings], ["Saved places", stats.saved], ["Reviews", stats.reviews]] }),
      jsx("h3", { className: "h6", children: "Upcoming trips" }),
      upcomingTrips.length ? jsx("div", { className: "list-group mb-4", children: upcomingTrips.map((trip) => jsxs(Link, { className: "list-group-item list-group-item-action", to: `/trips/${trip._id}`, children: [
        jsx("strong", { children: trip.title }),
        jsxs("div", { className: "small text-muted", children: [
          trip.destinationId?.name,
          " \xB7 ",
          formatDate(trip.startDate),
          " to ",
          formatDate(trip.endDate)
        ] })
      ] }, trip._id)) }) : jsx("div", { className: "mb-4", children: jsx(EmptyState, { message: "You have no upcoming trips" }) }),
      jsx("h3", { className: "h6", children: "Recent bookings" }),
      recent.length ? jsx(BookingTable, { bookings: recent }) : jsx(EmptyState, { message: "No bookings yet", children: jsx(Link, { className: "btn btn-outline-primary", to: "/packages", children: "Browse packages" }) })
    ] }) })
  ] });
}
export {
  TravellerDashboard as default
};
