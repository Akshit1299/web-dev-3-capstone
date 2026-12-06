import { jsx, jsxs } from "react/jsx-runtime";
function AuthCard({ title, error, children }) {
  return jsx("div", { className: "auth-wrap", children: jsxs("div", { className: "card p-4", children: [
    jsx("h1", { className: "h4 mb-3", children: title }),
    error && jsx("div", { className: "alert alert-danger py-2", children: error }),
    children
  ] }) });
}
export {
  AuthCard as default
};
