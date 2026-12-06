import { jsx, jsxs } from "react/jsx-runtime";
import useForm from "../hooks/useForm.js";
import Field from "./Field.js";
const blank = { dayNumber: 1, time: "", title: "", location: "", notes: "" };
function ItineraryForm({ days, item, busy, onSave, onCancel }) {
  const { values, setValues, bind } = useForm(item ? { ...blank, ...item } : blank);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { dayNumber, time, title, location, notes } = values;
    const saved = await onSave({ dayNumber: Number(dayNumber), time, title, location, notes });
    if (saved && !item) setValues({ ...blank, dayNumber });
  };
  const options = Array.from({ length: days }, (_, i) => [i + 1, `Day ${i + 1}`]);
  return jsxs("form", { className: "card p-3", onSubmit: handleSubmit, children: [
    jsx("h3", { className: "h6", children: item ? "Edit activity" : "Add activity" }),
    jsxs("div", { className: "row", children: [
      jsx(Field, { className: "col-6 mb-2", label: "Day", as: "select", options, ...bind("dayNumber") }),
      jsx(Field, { className: "col-6 mb-2", label: "Time", type: "time", ...bind("time") })
    ] }),
    jsx(Field, { className: "mb-2", label: "Activity", required: true, maxLength: 100, ...bind("title") }),
    jsx(Field, { className: "mb-2", label: "Place", ...bind("location") }),
    jsx(Field, { label: "Notes", as: "textarea", rows: "2", maxLength: 500, ...bind("notes") }),
    jsxs("div", { className: "d-flex gap-2", children: [
      jsx("button", { className: "btn btn-primary", disabled: busy, children: item ? "Update" : "Add" }),
      item && jsx("button", { type: "button", className: "btn btn-outline-secondary", onClick: onCancel, children: "Cancel" })
    ] })
  ] });
}
export {
  ItineraryForm as default
};
