import { jsx, jsxs } from "react/jsx-runtime";
function ErrorMessage({ message, onRetry }) {
  return jsxs("div", { className: "alert alert-danger d-flex justify-content-between align-items-center", children: [
    jsx("span", { children: message }),
    onRetry && jsx("button", { className: "btn btn-sm btn-outline-danger", onClick: onRetry, children: "Retry" })
  ] });
}
export {
  ErrorMessage as default
};
