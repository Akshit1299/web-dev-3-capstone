import { jsx, jsxs } from "react/jsx-runtime";
function Field({ label, as = "input", options, className = "mb-3", ...props }) {
  const id = props.id || props.name;
  const Tag = as;
  return jsxs("div", { className, children: [
    jsx("label", { className: "form-label", htmlFor: id, children: label }),
    as === "select" ? jsx("select", { className: "form-select", id, ...props, children: options.map((option) => {
      const [value, text] = Array.isArray(option) ? option : [option, option];
      return jsx("option", { value, children: text }, value);
    }) }) : jsx(Tag, { className: "form-control", id, ...props })
  ] });
}
export {
  Field as default
};
