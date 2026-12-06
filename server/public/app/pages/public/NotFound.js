import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
function NotFound() {
  return jsxs("div", { className: "container text-center py-5", children: [
    jsx("h1", { className: "display-4", children: "404" }),
    jsx("p", { className: "text-muted", children: "The page you are looking for does not exist." }),
    jsx(Link, { className: "btn btn-primary", to: "/", children: "Go home" })
  ] });
}
export {
  NotFound as default
};
