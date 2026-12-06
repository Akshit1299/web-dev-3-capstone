import { jsx, jsxs } from "react/jsx-runtime";
function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  return jsxs("div", { className: "d-flex justify-content-center align-items-center gap-3 mt-4", children: [
    jsx("button", { className: "btn btn-sm btn-outline-primary", disabled: page <= 1, onClick: () => onChange(page - 1), children: "Previous" }),
    jsxs("span", { className: "small", children: [
      "Page ",
      page,
      " of ",
      pages
    ] }),
    jsx("button", { className: "btn btn-sm btn-outline-primary", disabled: page >= pages, onClick: () => onChange(page + 1), children: "Next" })
  ] });
}
export {
  Pagination as default
};
