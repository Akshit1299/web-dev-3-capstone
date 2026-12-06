import { jsx, jsxs } from "react/jsx-runtime";
function StatCards({ items }) {
  return jsx("div", { className: "row g-3 mb-4", children: items.map(([label, value]) => jsx("div", { className: "col-6 col-lg", children: jsxs("div", { className: "card p-3 h-100", children: [
    jsx("div", { className: "stat-value", children: value }),
    jsx("div", { className: "text-muted small", children: label })
  ] }) }, label)) });
}
export {
  StatCards as default
};
