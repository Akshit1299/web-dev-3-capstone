import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge.js";
import { formatDate, money } from "../services/format.js";
function BookingSummary({ booking, isTraveller }) {
  const rows = [
    ["Status", jsx(StatusBadge, { value: booking.status })],
    ["Payment (test)", jsxs(Fragment, { children: [
      jsx(StatusBadge, { value: booking.paymentStatus }),
      " ",
      jsx("span", { className: "small text-muted", children: booking.paymentRef })
    ] })],
    ["Package", jsx(Link, { to: `/packages/${booking.packageId?._id}`, children: booking.packageId?.title })],
    ["Dates", `${formatDate(booking.startDate)} to ${formatDate(booking.endDate)}`],
    ["Travellers", booking.travellers.map((person) => `${person.name} (${person.age})`).join(", ")],
    ["Total", money(booking.total)],
    ["Provider", booking.providerId?.name],
    !isTraveller && ["Booked by", `${booking.userId?.name} (${booking.userId?.email})`],
    isTraveller && booking.tripId && ["Trip", jsx(Link, { to: `/trips/${booking.tripId._id}`, children: booking.tripId.title })],
    booking.requestNote && ["Request", booking.requestNote],
    booking.responseNote && ["Provider note", booking.responseNote]
  ].filter(Boolean);
  return jsx("div", { className: "card p-3", children: jsx("dl", { className: "mb-0", children: rows.map(([label, value]) => jsxs("div", { className: "row mx-0 px-0", children: [
    jsx("dt", { className: "col-sm-4", children: label }),
    jsx("dd", { className: "col-sm-8", children: value })
  ] }, label)) }) });
}
export {
  BookingSummary as default
};
