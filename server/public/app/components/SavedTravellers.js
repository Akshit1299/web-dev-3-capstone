import { jsx, jsxs } from "react/jsx-runtime";
import useForm from "../hooks/useForm.js";
import useAction from "../hooks/useAction.js";
import { useAuth } from "../context/AuthContext.js";
import { api } from "../services/api.js";
const blank = { name: "", age: "", relation: "" };
function SavedTravellers() {
  const { user, setUser } = useAuth();
  const { busy, run } = useAction();
  const { values, setValues, bind } = useForm(blank);
  const add = (e) => {
    e.preventDefault();
    run(async () => {
      const data = await api.post("/profile/travellers", values);
      setUser(data.user);
      setValues(blank);
    }, "Traveller saved");
  };
  const remove = (person) => {
    if (!window.confirm(`Remove ${person.name}?`)) return;
    run(async () => {
      const data = await api.delete(`/profile/travellers/${person._id}`);
      setUser(data.user);
    }, "Traveller removed");
  };
  return jsxs("div", { className: "card p-3 mb-4", children: [
    jsx("h3", { className: "h6", children: "Saved travellers" }),
    user.savedTravellers.length === 0 && jsx("p", { className: "small text-muted", children: "No saved travellers yet" }),
    jsx("ul", { className: "list-group list-group-flush mb-3", children: user.savedTravellers.map((person) => jsxs("li", { className: "list-group-item d-flex justify-content-between px-0", children: [
      jsxs("span", { children: [
        person.name,
        ", ",
        person.age,
        " ",
        person.relation && jsxs("span", { className: "text-muted", children: [
          "(",
          person.relation,
          ")"
        ] })
      ] }),
      jsx("button", { className: "btn btn-sm btn-outline-danger", disabled: busy, onClick: () => remove(person), children: "Remove" })
    ] }, person._id)) }),
    jsxs("form", { className: "row g-2", onSubmit: add, children: [
      jsx("div", { className: "col-12", children: jsx("input", { className: "form-control", placeholder: "Name", "aria-label": "Name", required: true, minLength: 2, ...bind("name") }) }),
      jsx("div", { className: "col-4", children: jsx("input", { className: "form-control", type: "number", min: "0", max: "120", placeholder: "Age", "aria-label": "Age", required: true, ...bind("age") }) }),
      jsx("div", { className: "col-8", children: jsx("input", { className: "form-control", placeholder: "Relation", "aria-label": "Relation", ...bind("relation") }) }),
      jsx("div", { className: "col-12", children: jsx("button", { className: "btn btn-outline-primary", disabled: busy, children: "Add traveller" }) })
    ] })
  ] });
}
export {
  SavedTravellers as default
};
