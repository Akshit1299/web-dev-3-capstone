import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch.js";
import useAction from "../../hooks/useAction.js";
import { useAuth } from "../../context/AuthContext.js";
import AsyncContent from "../../components/AsyncContent.js";
import PageHeader from "../../components/PageHeader.js";
import EmptyState from "../../components/EmptyState.js";
import ReviewForm from "../../components/ReviewForm.js";
import Stars from "../../components/Stars.js";
import { api } from "../../services/api.js";
import { formatDate } from "../../services/format.js";
function Reviews() {
  const { user } = useAuth();
  const request = useFetch("/reviews");
  const { busy, run } = useAction();
  const [editing, setEditing] = useState("");
  const update = (id, values) => run(async () => {
    await api.put(`/reviews/${id}`, values);
    setEditing("");
    await request.reload();
  }, "Review updated");
  const remove = (id) => {
    if (!window.confirm("Delete this review?")) return;
    run(async () => {
      await api.delete(`/reviews/${id}`);
      await request.reload();
    }, "Review deleted");
  };
  return jsxs(Fragment, { children: [
    jsx(PageHeader, { title: user.role === "traveller" ? "My reviews" : "Reviews" }),
    jsx(AsyncContent, { request, children: ({ reviews }) => reviews.length ? reviews.map((review) => jsxs("div", { className: "card p-3 mb-3", children: [
      jsxs("div", { className: "d-flex justify-content-between flex-wrap gap-2", children: [
        jsxs("div", { children: [
          jsx(Link, { to: `/packages/${review.packageId?._id}`, children: review.packageId?.title }),
          jsxs("div", { className: "small text-muted", children: [
            review.userId?.name,
            " \xB7 ",
            formatDate(review.createdAt)
          ] })
        ] }),
        jsx(Stars, { value: review.rating })
      ] }),
      editing === review._id ? jsx("div", { className: "mt-3", children: jsx(ReviewForm, { review, busy, onSave: (values) => update(review._id, values), onCancel: () => setEditing("") }) }) : jsxs(Fragment, { children: [
        jsx("p", { className: "my-2", children: review.comment }),
        jsxs("div", { className: "d-flex gap-2", children: [
          user.role === "traveller" && jsx("button", { className: "btn btn-sm btn-outline-primary", onClick: () => setEditing(review._id), children: "Edit" }),
          user.role !== "partner" && jsx("button", { className: "btn btn-sm btn-outline-danger", disabled: busy, onClick: () => remove(review._id), children: "Delete" })
        ] })
      ] })
    ] }, review._id)) : jsx(EmptyState, { message: user.role === "traveller" ? "You can write a review from any completed booking" : "No reviews yet" }) })
  ] });
}
export {
  Reviews as default
};
