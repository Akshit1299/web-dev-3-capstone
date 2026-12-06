import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import useFetch from "../../hooks/useFetch.js";
import AsyncContent from "../../components/AsyncContent.js";
import PageHeader from "../../components/PageHeader.js";
import StatCards from "../../components/StatCards.js";
import StatusSummary from "../../components/StatusSummary.js";
import BookingTable from "../../components/BookingTable.js";
import EmptyState from "../../components/EmptyState.js";
import { money } from "../../services/format.js";
function AdminDashboard() {
  const request = useFetch("/dashboard/admin");
  return jsxs(Fragment, { children: [
    jsx(PageHeader, { title: "Admin reports" }),
    jsx(AsyncContent, { request, children: ({ stats, roleCounts, statusCounts, topPackages, recent }) => jsxs(Fragment, { children: [
      jsx(StatCards, { items: [["Users", stats.users], ["Destinations", stats.destinations], ["Packages", stats.packages], ["Bookings", stats.bookings], ["Test revenue", money(stats.revenue)]] }),
      jsxs("div", { className: "row g-3", children: [
        jsx("div", { className: "col-lg-6", children: jsx(StatusSummary, { counts: statusCounts }) }),
        jsx("div", { className: "col-lg-6", children: jsxs("div", { className: "card p-3 mb-4", children: [
          jsx("h3", { className: "h6", children: "Users by role" }),
          jsx("ul", { className: "list-group list-group-flush", children: Object.entries(roleCounts).map(([role, count]) => jsxs("li", { className: "list-group-item d-flex justify-content-between px-0 text-capitalize", children: [
            jsx("span", { children: role }),
            jsx("strong", { children: count })
          ] }, role)) })
        ] }) })
      ] }),
      jsx("h3", { className: "h6", children: "Most booked packages" }),
      jsx("div", { className: "card table-responsive mb-4", children: jsxs("table", { className: "table mb-0", children: [
        jsx("thead", { children: jsxs("tr", { children: [
          jsx("th", { children: "Package" }),
          jsx("th", { children: "Bookings" }),
          jsx("th", { children: "Test revenue" })
        ] }) }),
        jsx("tbody", { children: topPackages.map((item) => jsxs("tr", { children: [
          jsx("td", { children: item.title }),
          jsx("td", { children: item.bookings }),
          jsx("td", { children: money(item.revenue) })
        ] }, item.id)) })
      ] }) }),
      jsx("h3", { className: "h6", children: "Recent bookings" }),
      recent.length ? jsx(BookingTable, { bookings: recent, showTraveller: true }) : jsx(EmptyState, { message: "No bookings yet" })
    ] }) })
  ] });
}
export {
  AdminDashboard as default
};
