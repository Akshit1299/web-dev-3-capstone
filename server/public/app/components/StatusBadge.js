import { jsx } from "react/jsx-runtime";
const colors = {
  pending: "warning",
  confirmed: "primary",
  completed: "success",
  rejected: "danger",
  cancelled: "secondary",
  paid: "success",
  unpaid: "warning",
  failed: "danger",
  refunded: "info",
  active: "success",
  inactive: "secondary"
};
function StatusBadge({ value }) {
  return jsx("span", { className: `badge text-bg-${colors[value] || "secondary"} text-capitalize`, children: value });
}
export {
  StatusBadge as default
};
