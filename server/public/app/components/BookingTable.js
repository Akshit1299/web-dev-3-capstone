import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge.js";
import { formatDate, money } from "../services/format.js";
function BookingTable({ bookings, showTraveller }) {
  return jsx("div", { className: "card table-responsive", children: jsxs("table", { className: "table align-middle mb-0", children: [
    jsx("thead", { children: jsxs("tr", { children: [
      jsx("th", { children: "Reference" }),
      jsx("th", { children: "Package" }),
      showTraveller && jsx("th", { children: "Traveller" }),
      jsx("th", { children: "Date" }),
      jsx("th", { children: "Total" }),
      jsx("th", { children: "Status" }),
      jsx("th", { children: "Payment" }),
      jsx("th", {})
    ] }) }),
    jsx("tbody", { children: bookings.map((booking) => jsxs("tr", { children: [
      jsx("td", { className: "text-nowrap", children: booking.bookingRef }),
      jsx("td", { children: booking.packageId?.title || "Removed package" }),
      showTraveller && jsx("td", { children: booking.userId?.name }),
      jsx("td", { className: "text-nowrap", children: formatDate(booking.startDate) }),
      jsx("td", { children: money(booking.total) }),
      jsx("td", { children: jsx(StatusBadge, { value: booking.status }) }),
      jsx("td", { children: jsx(StatusBadge, { value: booking.paymentStatus }) }),
      jsx("td", { children: jsx(Link, { className: "btn btn-sm btn-outline-primary", to: `/bookings/${booking._id}`, children: "View" }) })
    ] }, booking._id)) })
  ] }) });
}
export {
  BookingTable as default
};
