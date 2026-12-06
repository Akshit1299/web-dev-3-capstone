import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch.js";
import useForm from "../../hooks/useForm.js";
import useAction from "../../hooks/useAction.js";
import { useToast } from "../../context/ToastContext.js";
import AsyncContent from "../../components/AsyncContent.js";
import Field from "../../components/Field.js";
import PageHeader from "../../components/PageHeader.js";
import { api } from "../../services/api.js";
import { PACKAGE_TYPES, localDate, toInputDate } from "../../services/format.js";
function PackageForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { busy, run } = useAction();
  const places = useFetch("/destinations?limit=100");
  const existing = useFetch(id ? `/packages/${id}` : null);
  const { values, setValues, bind } = useForm({
    title: "",
    destinationId: "",
    type: "tour",
    description: "",
    price: "",
    durationDays: 1,
    capacity: 10,
    availableFrom: localDate(),
    availableTo: localDate(180),
    inclusions: "",
    images: "",
    status: "active"
  });
  useEffect(() => {
    if (!existing.data) return;
    const pack = existing.data.package;
    setValues({
      title: pack.title,
      destinationId: pack.destinationId?._id || "",
      type: pack.type,
      description: pack.description,
      price: pack.price,
      durationDays: pack.durationDays,
      capacity: pack.capacity,
      availableFrom: toInputDate(pack.availableFrom),
      availableTo: toInputDate(pack.availableTo),
      inclusions: pack.inclusions.join("\n"),
      images: pack.images.join("\n"),
      status: pack.status
    });
  }, [existing.data]);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (values.availableTo < values.availableFrom) return toast.error("Availability end date must be after the start date");
    run(async () => {
      if (id) await api.put(`/packages/${id}`, values);
      else await api.post("/packages", values);
      navigate("/manage/packages");
    }, id ? "Package updated" : "Package added");
  };
  const form = (destinations) => jsxs("form", { className: "card p-4", onSubmit: handleSubmit, children: [
    jsx(Field, { label: "Title", required: true, maxLength: 100, ...bind("title") }),
    jsxs("div", { className: "row", children: [
      jsx(Field, { className: "col-sm-6 mb-3", label: "Destination", as: "select", required: true, options: [["", "Select destination"], ...destinations.map((item) => [item._id, item.name])], ...bind("destinationId") }),
      jsx(Field, { className: "col-sm-6 mb-3", label: "Type", as: "select", options: PACKAGE_TYPES, ...bind("type") })
    ] }),
    jsx(Field, { label: "Description", as: "textarea", rows: "3", required: true, ...bind("description") }),
    jsxs("div", { className: "row", children: [
      jsx(Field, { className: "col-sm-4 mb-3", label: "Price per person (\u20B9)", type: "number", min: "1", required: true, ...bind("price") }),
      jsx(Field, { className: "col-sm-4 mb-3", label: "Duration (days)", type: "number", min: "1", max: "60", required: true, ...bind("durationDays") }),
      jsx(Field, { className: "col-sm-4 mb-3", label: "Capacity", type: "number", min: "1", max: "500", required: true, ...bind("capacity") })
    ] }),
    jsxs("div", { className: "row", children: [
      jsx(Field, { className: "col-sm-6 mb-3", label: "Available from", type: "date", required: true, ...bind("availableFrom") }),
      jsx(Field, { className: "col-sm-6 mb-3", label: "Available to", type: "date", required: true, min: values.availableFrom, ...bind("availableTo") })
    ] }),
    jsx(Field, { label: "Inclusions (one per line)", as: "textarea", rows: "4", ...bind("inclusions") }),
    jsx(Field, { label: "Image URLs (one per line)", as: "textarea", rows: "2", placeholder: "/images/goa.svg", ...bind("images") }),
    jsx(Field, { label: "Status", as: "select", options: [["active", "Active"], ["inactive", "Inactive"]], ...bind("status") }),
    jsxs("div", { className: "d-flex gap-2", children: [
      jsx("button", { className: "btn btn-primary", disabled: busy, children: "Save package" }),
      jsx("button", { type: "button", className: "btn btn-outline-secondary", onClick: () => navigate(-1), children: "Cancel" })
    ] })
  ] });
  return jsxs("div", { style: { maxWidth: 760 }, children: [
    jsx(PageHeader, { title: id ? "Edit package" : "New package" }),
    jsx(AsyncContent, { request: places, children: ({ destinations }) => id ? jsx(AsyncContent, { request: existing, children: () => form(destinations) }) : form(destinations) })
  ] });
}
export {
  PackageForm as default
};
