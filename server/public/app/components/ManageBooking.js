import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { localDate, toInputDate } from "../services/format.js";
function ManageBooking({ booking, isAdmin, busy, onChange }) {
  const [note, setNote] = useState("");
  const paid = booking.paymentStatus === "paid";
  const canComplete = isAdmin || toInputDate(booking.endDate) <= localDate();
  return jsxs("div", { className: "card p-3", children: [
    jsx("h3", { className: "h6", children: "Manage booking" }),
    !paid && jsx("p", { className: "small text-muted", children: "Waiting for the traveller's test payment before it can be confirmed." }),
    jsx(
      "textarea",
      {
        className: "form-control mb-2",
        rows: "2",
        maxLength: 500,
        placeholder: "Note to traveller (optional)",
        "aria-label": "Note",
        value: note,
        onChange: (e) => setNote(e.target.value)
      }
    ),
    jsxs("div", { className: "d-flex flex-wrap gap-2", children: [
      booking.status === "pending" && jsxs(Fragment, { children: [
        jsx("button", { className: "btn btn-primary", disabled: busy || !paid, onClick: () => onChange("confirmed", note), children: "Confirm" }),
        jsx("button", { className: "btn btn-outline-danger", disabled: busy, onClick: () => onChange("rejected", note), children: "Reject" })
      ] }),
      booking.status === "confirmed" && jsx("button", { className: "btn btn-success", disabled: busy || !paid || !canComplete, onClick: () => onChange("completed", note), children: "Mark completed" }),
      isAdmin && jsx("button", { className: "btn btn-outline-secondary", disabled: busy, onClick: () => onChange("cancelled", note), children: "Cancel booking" })
    ] }),
    booking.status === "confirmed" && !canComplete && jsx("p", { className: "small text-muted mt-2 mb-0", children: "Can be completed after the trip ends." })
  ] });
}
export {
  ManageBooking as default
};
