import { jsx, jsxs } from "react/jsx-runtime";
function Stars({ value, count }) {
  const filled = Math.round(value || 0);
  if (count === 0) return jsx("span", { className: "text-muted small", children: "No reviews yet" });
  return jsxs("span", { children: [
    jsxs("span", { className: "stars", children: [
      "\u2605".repeat(filled),
      "\u2606".repeat(5 - filled)
    ] }),
    count !== void 0 && jsxs("span", { className: "text-muted small ms-1", children: [
      value,
      " (",
      count,
      ")"
    ] })
  ] });
}
export {
  Stars as default
};
