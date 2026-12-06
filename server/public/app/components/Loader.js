import { jsx } from "react/jsx-runtime";
function Loader() {
  return jsx("div", { className: "text-center py-5", children: jsx("div", { className: "spinner-border text-secondary", role: "status", children: jsx("span", { className: "visually-hidden", children: "Loading" }) }) });
}
export {
  Loader as default
};
