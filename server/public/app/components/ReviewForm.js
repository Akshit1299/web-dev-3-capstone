import { jsx, jsxs } from "react/jsx-runtime";
import useForm from "../hooks/useForm.js";
import Field from "./Field.js";
function ReviewForm({ review, busy, onSave, onCancel }) {
  const { values, bind } = useForm({ rating: review?.rating || 5, comment: review?.comment || "" });
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ rating: Number(values.rating), comment: values.comment });
  };
  return jsxs("form", { onSubmit: handleSubmit, children: [
    jsx(Field, { label: "Rating", as: "select", options: [[5, "5 - Excellent"], [4, "4 - Good"], [3, "3 - Average"], [2, "2 - Poor"], [1, "1 - Bad"]], ...bind("rating") }),
    jsx(Field, { label: "Comment", as: "textarea", rows: "3", required: true, minLength: 5, maxLength: 600, ...bind("comment") }),
    jsxs("div", { className: "d-flex gap-2", children: [
      jsx("button", { className: "btn btn-primary", disabled: busy, children: "Save review" }),
      onCancel && jsx("button", { type: "button", className: "btn btn-outline-secondary", onClick: onCancel, children: "Cancel" })
    ] })
  ] });
}
export {
  ReviewForm as default
};
