import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch.js";
import useForm from "../../hooks/useForm.js";
import useAction from "../../hooks/useAction.js";
import AsyncContent from "../../components/AsyncContent.js";
import Field from "../../components/Field.js";
import PageHeader from "../../components/PageHeader.js";
import { api } from "../../services/api.js";
import { CATEGORIES } from "../../services/format.js";
function DestinationForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { busy, run } = useAction();
  const existing = useFetch(id ? `/destinations/${id}` : null);
  const { values, setValues, bind } = useForm({ name: "", country: "", category: CATEGORIES[0], bestSeason: "", description: "", images: "" });
  useEffect(() => {
    if (!existing.data) return;
    const { name, country, category, bestSeason, description, images } = existing.data.destination;
    setValues({ name, country, category, bestSeason, description, images: images.join("\n") });
  }, [existing.data]);
  const handleSubmit = (e) => {
    e.preventDefault();
    run(async () => {
      if (id) await api.put(`/destinations/${id}`, values);
      else await api.post("/destinations", values);
      navigate("/manage/destinations");
    }, id ? "Destination updated" : "Destination added");
  };
  const form = () => jsxs("form", { className: "card p-4", onSubmit: handleSubmit, children: [
    jsxs("div", { className: "row", children: [
      jsx(Field, { className: "col-sm-6 mb-3", label: "Name", required: true, maxLength: 80, ...bind("name") }),
      jsx(Field, { className: "col-sm-6 mb-3", label: "Country", required: true, ...bind("country") }),
      jsx(Field, { className: "col-sm-6 mb-3", label: "Category", as: "select", options: CATEGORIES, ...bind("category") }),
      jsx(Field, { className: "col-sm-6 mb-3", label: "Best time to visit", required: true, ...bind("bestSeason") })
    ] }),
    jsx(Field, { label: "Description", as: "textarea", rows: "4", required: true, minLength: 20, ...bind("description") }),
    jsx(Field, { label: "Image URLs (one per line)", as: "textarea", rows: "2", placeholder: "/images/manali.svg", ...bind("images") }),
    jsxs("div", { className: "d-flex gap-2", children: [
      jsx("button", { className: "btn btn-primary", disabled: busy, children: "Save destination" }),
      jsx("button", { type: "button", className: "btn btn-outline-secondary", onClick: () => navigate(-1), children: "Cancel" })
    ] })
  ] });
  return jsxs("div", { style: { maxWidth: 760 }, children: [
    jsx(PageHeader, { title: id ? "Edit destination" : "New destination" }),
    id ? jsx(AsyncContent, { request: existing, children: form }) : form()
  ] });
}
export {
  DestinationForm as default
};
