import { jsx, jsxs } from "react/jsx-runtime";
function PageBanner({ title, text }) {
  return jsx("div", { className: "page-banner", children: jsxs("div", { className: "container", children: [
    jsx("h1", { children: title }),
    text && jsx("p", { children: text })
  ] }) });
}
export {
  PageBanner as default
};
