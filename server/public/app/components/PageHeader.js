import { jsx, jsxs } from "react/jsx-runtime";
function PageHeader({ title, children }) {
  return jsxs("div", { className: "d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4", children: [
    jsx("h2", { className: "h4 mb-0", children: title }),
    jsx("div", { className: "d-flex gap-2", children })
  ] });
}
export {
  PageHeader as default
};
