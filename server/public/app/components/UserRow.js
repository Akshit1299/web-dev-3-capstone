import { jsx, jsxs } from "react/jsx-runtime";
import StatusBadge from "./StatusBadge.js";
import { ROLES } from "../services/format.js";
function UserRow({ user, isSelf, busy, onUpdate }) {
  const action = user.active ? "Deactivate" : "Activate";
  return jsxs("tr", { children: [
    jsx("td", { children: user.name }),
    jsx("td", { children: user.email }),
    jsx("td", { children: jsx(
      "select",
      {
        className: "form-select form-select-sm text-capitalize",
        style: { minWidth: 120 },
        "aria-label": "Change role",
        disabled: isSelf || busy,
        value: user.role,
        onChange: (e) => onUpdate(user, { role: e.target.value }, `Change ${user.name}'s role to ${e.target.value}?`),
        children: ROLES.map((role) => jsx("option", { value: role, children: role }, role))
      }
    ) }),
    jsx("td", { children: jsx(StatusBadge, { value: user.active ? "active" : "inactive" }) }),
    jsx("td", { children: !isSelf && jsx(
      "button",
      {
        className: `btn btn-sm btn-outline-${user.active ? "danger" : "success"}`,
        disabled: busy,
        onClick: () => onUpdate(user, { active: !user.active }, `${action} ${user.name}?`),
        children: action
      }
    ) })
  ] });
}
export {
  UserRow as default
};
