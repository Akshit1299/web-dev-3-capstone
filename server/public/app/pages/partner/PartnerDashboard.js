import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch.js";
import AsyncContent from "../../components/AsyncContent.js";
import PageHeader from "../../components/PageHeader.js";
import StatCards from "../../components/StatCards.js";
import StatusSummary from "../../components/StatusSummary.js";
import BookingTable from "../../components/BookingTable.js";
import EmptyState from "../../components/EmptyState.js";
import { money } from "../../services/format.js";
function PartnerDashboard() {
  const request = useFetch("/dashboard/partner");
  return jsxs(Fragment, { children: [
    jsx(PageHeader, { title: "Provider dashboard", children: jsx(Link, { className: "btn btn-primary", to: "/manage/packages/new", children: "Add package" }) }),
    jsx(AsyncContent, { request, children: ({ stats, statusCounts, recent }) => jsxs(Fragment, { children: [
      jsx(StatCards, { items: [["Packages", stats.packages], ["Bookings", stats.bookings], ["Reviews", stats.reviews], ["Test earnings", money(stats.earnings)]] }),
      jsx(StatusSummary, { counts: statusCounts }),
      jsx("h3", { className: "h6", children: "Recent booking requests" }),
      recent.length ? jsx(BookingTable, { bookings: recent, showTraveller: true }) : jsx(EmptyState, { message: "No booking requests yet" })
    ] }) })
  ] });
}
export {
  PartnerDashboard as default
};
