import { jsx, jsxs } from "react/jsx-runtime";
import { formatDate } from "../services/format.js";
function ItineraryDay({ day, date, items, busy, onMove, onEdit, onRemove }) {
  return jsxs("div", { className: "card mb-3", children: [
    jsxs("div", { className: "card-header", children: [
      jsxs("strong", { children: [
        "Day ",
        day
      ] }),
      " ",
      jsx("span", { className: "text-muted small", children: formatDate(date) })
    ] }),
    jsxs("ul", { className: "list-group list-group-flush", children: [
      items.length === 0 && jsx("li", { className: "list-group-item text-muted small", children: "Nothing planned yet" }),
      items.map((item, index) => jsxs("li", { className: "list-group-item d-flex flex-wrap justify-content-between gap-2", children: [
        jsxs("div", { children: [
          jsxs("div", { children: [
            item.time && jsx("span", { className: "badge text-bg-light me-2", children: item.time }),
            item.title
          ] }),
          item.location && jsx("div", { className: "small text-muted", children: item.location }),
          item.notes && jsx("div", { className: "small", children: item.notes })
        ] }),
        jsxs("div", { className: "btn-group btn-group-sm align-self-start", children: [
          jsx("button", { className: "btn btn-outline-secondary", "aria-label": "Move up", disabled: busy || index === 0, onClick: () => onMove(items, index, -1), children: "\u2191" }),
          jsx("button", { className: "btn btn-outline-secondary", "aria-label": "Move down", disabled: busy || index === items.length - 1, onClick: () => onMove(items, index, 1), children: "\u2193" }),
          jsx("button", { className: "btn btn-outline-primary", onClick: () => onEdit(item), children: "Edit" }),
          jsx("button", { className: "btn btn-outline-danger", disabled: busy, onClick: () => onRemove(item), children: "Delete" })
        ] })
      ] }, item._id))
    ] })
  ] });
}
export {
  ItineraryDay as default
};
