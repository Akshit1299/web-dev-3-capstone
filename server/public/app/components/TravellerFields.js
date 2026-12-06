import { jsx, jsxs } from "react/jsx-runtime";
import { useAuth } from "../context/AuthContext.js";
function TravellerFields({ travellers, onChange }) {
  const { user } = useAuth();
  const saved = (user.savedTravellers || []).filter(
    (person) => !travellers.some((item) => item.name.toLowerCase() === person.name.toLowerCase())
  );
  const update = (index, key, value) => onChange(travellers.map((item, i) => i === index ? { ...item, [key]: value } : item));
  const addSaved = (person) => {
    const filled = travellers.filter((item) => item.name || item.age !== "");
    onChange([...filled, { name: person.name, age: person.age }]);
  };
  return jsxs("fieldset", { className: "mb-3", children: [
    jsx("legend", { className: "form-label fs-6", children: "Travellers" }),
    travellers.map((person, index) => jsxs("div", { className: "row g-2 mb-2", children: [
      jsx("div", { className: "col", children: jsx(
        "input",
        {
          className: "form-control",
          placeholder: "Full name",
          "aria-label": "Traveller name",
          required: true,
          minLength: 2,
          value: person.name,
          onChange: (e) => update(index, "name", e.target.value)
        }
      ) }),
      jsx("div", { className: "col-3", children: jsx(
        "input",
        {
          className: "form-control",
          type: "number",
          min: "0",
          max: "120",
          placeholder: "Age",
          "aria-label": "Traveller age",
          required: true,
          value: person.age,
          onChange: (e) => update(index, "age", e.target.value)
        }
      ) }),
      jsx("div", { className: "col-auto", children: jsx(
        "button",
        {
          type: "button",
          className: "btn btn-outline-danger",
          "aria-label": "Remove traveller",
          disabled: travellers.length === 1,
          onClick: () => onChange(travellers.filter((_, i) => i !== index)),
          children: "\xD7"
        }
      ) })
    ] }, index)),
    jsxs("div", { className: "d-flex flex-wrap gap-2", children: [
      jsx("button", { type: "button", className: "btn btn-sm btn-outline-primary", onClick: () => onChange([...travellers, { name: "", age: "" }]), children: "Add traveller" }),
      saved.map((person) => jsxs("button", { type: "button", className: "btn btn-sm btn-light border", onClick: () => addSaved(person), children: [
        "+ ",
        person.name
      ] }, person._id))
    ] })
  ] });
}
export {
  TravellerFields as default
};
