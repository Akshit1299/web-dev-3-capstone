import { jsx, jsxs } from "react/jsx-runtime";
function EmptyState({ message, children }) {
  return jsxs("div", { className: "card text-center p-5", children: [
    jsx("p", { className: "text-muted mb-3", children: message }),
    jsx("div", { children })
  ] });
}
export {
  EmptyState as default
};
