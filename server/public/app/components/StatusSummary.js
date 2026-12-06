import { jsx, jsxs } from "react/jsx-runtime";
import { BOOKING_STATUS } from "../services/format.js";
function StatusSummary({ counts }) {
  const total = Object.values(counts).reduce((sum, value) => sum + value, 0);
  return jsxs("div", { className: "card p-3 mb-4", children: [
    jsx("h3", { className: "h6", children: "Bookings by status" }),
    BOOKING_STATUS.map((status) => jsxs("div", { className: "d-flex align-items-center gap-2 mb-2", children: [
      jsx("span", { className: "small text-capitalize", style: { width: 90 }, children: status }),
      jsx("div", { className: "progress flex-grow-1", role: "progressbar", "aria-label": status, "aria-valuenow": counts[status], "aria-valuemin": "0", "aria-valuemax": total, children: jsx("div", { className: "progress-bar", style: { width: `${total ? counts[status] / total * 100 : 0}%`, background: "var(--brand)" } }) }),
      jsx("span", { className: "small", style: { width: 28 }, children: counts[status] })
    ] }, status))
  ] });
}
export {
  StatusSummary as default
};
