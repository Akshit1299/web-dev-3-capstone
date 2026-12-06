import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch.js";
import useForm from "../../hooks/useForm.js";
import useAction from "../../hooks/useAction.js";
import { useToast } from "../../context/ToastContext.js";
import AsyncContent from "../../components/AsyncContent.js";
import Field from "../../components/Field.js";
import PageHeader from "../../components/PageHeader.js";
import TravellerFields from "../../components/TravellerFields.js";
import { api } from "../../services/api.js";
import { localDate, toInputDate } from "../../services/format.js";
function TripForm() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { busy, run } = useAction();
  const places = useFetch("/destinations?limit=100");
  const existing = useFetch(id ? `/trips/${id}` : null);
  const { values, setValues, bind } = useForm({
    title: "",
    destinationId: params.get("destination") || "",
    startDate: "",
    endDate: "",
    notes: "",
    travellers: [{ name: "", age: "" }]
  });
  useEffect(() => {
    if (!existing.data) return;
    const { trip } = existing.data;
    setValues({
      title: trip.title,
      destinationId: trip.destinationId?._id || "",
      startDate: toInputDate(trip.startDate),
      endDate: toInputDate(trip.endDate),
      notes: trip.notes,
      travellers: trip.travellers
    });
  }, [existing.data]);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!values.destinationId) return toast.error("Select a destination");
    if (values.endDate < values.startDate) return toast.error("End date must be on or after the start date");
    run(async () => {
      const data = id ? await api.put(`/trips/${id}`, values) : await api.post("/trips", values);
      navigate(`/trips/${data.trip._id}`);
    }, id ? "Trip updated" : "Trip created");
  };
  const form = (destinations) => jsxs("form", { className: "card p-4", onSubmit: handleSubmit, children: [
    jsx(Field, { label: "Trip title", required: true, maxLength: 100, ...bind("title") }),
    jsx(Field, { label: "Destination", as: "select", required: true, options: [["", "Select destination"], ...destinations.map((item) => [item._id, item.name])], ...bind("destinationId") }),
    jsxs("div", { className: "row", children: [
      jsx(Field, { className: "col-sm-6 mb-3", label: "Start date", type: "date", required: true, min: id ? void 0 : localDate(), ...bind("startDate") }),
      jsx(Field, { className: "col-sm-6 mb-3", label: "End date", type: "date", required: true, min: values.startDate || localDate(), ...bind("endDate") })
    ] }),
    jsx(TravellerFields, { travellers: values.travellers, onChange: (travellers) => setValues((current) => ({ ...current, travellers })) }),
    jsx(Field, { label: "Notes", as: "textarea", rows: "3", maxLength: 1e3, ...bind("notes") }),
    jsxs("div", { className: "d-flex gap-2", children: [
      jsx("button", { className: "btn btn-primary", disabled: busy, children: "Save trip" }),
      jsx("button", { type: "button", className: "btn btn-outline-secondary", onClick: () => navigate(-1), children: "Cancel" })
    ] })
  ] });
  return jsxs("div", { style: { maxWidth: 680 }, children: [
    jsx(PageHeader, { title: id ? "Edit trip" : "Trip planner" }),
    jsx(AsyncContent, { request: places, children: ({ destinations }) => id ? jsx(AsyncContent, { request: existing, children: () => form(destinations) }) : form(destinations) })
  ] });
}
export {
  TripForm as default
};
