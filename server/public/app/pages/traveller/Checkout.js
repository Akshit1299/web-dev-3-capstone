import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useNavigate, useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch.js";
import useForm from "../../hooks/useForm.js";
import useAction from "../../hooks/useAction.js";
import AsyncContent from "../../components/AsyncContent.js";
import Field from "../../components/Field.js";
import PageHeader from "../../components/PageHeader.js";
import TravellerFields from "../../components/TravellerFields.js";
import { api } from "../../services/api.js";
import { formatDate, localDate, money, toInputDate } from "../../services/format.js";
function Checkout() {
  const { packageId } = useParams();
  const navigate = useNavigate();
  const request = useFetch(`/packages/${packageId}`);
  const trips = useFetch("/trips?limit=100");
  const { busy, run } = useAction();
  const { values, setValues, bind } = useForm({ startDate: "", tripId: "", requestNote: "", travellers: [{ name: "", age: "" }] });
  const availability = useFetch(values.startDate ? `/packages/${packageId}/availability?startDate=${values.startDate}` : null);
  const handleSubmit = (e) => {
    e.preventDefault();
    run(async () => {
      const data = await api.post("/bookings", { ...values, packageId });
      navigate(`/bookings/${data.booking._id}`);
    }, "Booking request submitted. Complete the test payment to continue");
  };
  const chooseTrip = (e) => {
    const tripId = e.target.value;
    const trip = trips.data?.trips.find((item) => item._id === tripId);
    setValues((current) => ({
      ...current,
      tripId,
      ...trip ? { startDate: toInputDate(trip.startDate), travellers: trip.travellers } : {}
    }));
  };
  return jsx(AsyncContent, { request, children: ({ package: pack }) => {
    const info = availability.data;
    const tooMany = info?.inWindow && values.travellers.length > info.seats;
    const earliest = [localDate(1), toInputDate(pack.availableFrom)].sort()[1];
    const matching = (trips.data?.trips || []).filter((trip) => trip.destinationId?._id === pack.destinationId?._id);
    return jsxs(Fragment, { children: [
      jsx(PageHeader, { title: "Booking request" }),
      jsxs("div", { className: "row g-4", children: [
        jsx("div", { className: "col-lg-7", children: jsxs("form", { className: "card p-4", onSubmit: handleSubmit, children: [
          jsx(
            Field,
            {
              label: "Link to a trip (optional)",
              as: "select",
              name: "tripId",
              value: values.tripId,
              onChange: chooseTrip,
              options: [["", "No trip"], ...matching.map((trip) => [trip._id, trip.title])]
            }
          ),
          jsx(Field, { label: "Travel date", type: "date", required: true, min: earliest, max: toInputDate(pack.availableTo), ...bind("startDate") }),
          availability.error && jsx("div", { className: "alert alert-danger py-2", children: availability.error }),
          info && jsx("div", { className: `alert py-2 ${info.inWindow && info.seats ? "alert-success" : "alert-warning"}`, children: info.inWindow ? `${info.seats} seat(s) available, returning ${formatDate(info.endDate)}` : "Not available on this date" }),
          jsx(TravellerFields, { travellers: values.travellers, onChange: (travellers) => setValues((current) => ({ ...current, travellers })) }),
          jsx(Field, { label: "Special requests", as: "textarea", rows: "2", maxLength: 500, ...bind("requestNote") }),
          jsx("button", { className: "btn btn-primary", disabled: busy || !info?.inWindow || !info.seats || tooMany, children: "Submit booking request" }),
          tooMany && jsxs("div", { className: "text-danger small mt-2", children: [
            "Not enough seats for ",
            values.travellers.length,
            " travellers"
          ] })
        ] }) }),
        jsx("div", { className: "col-lg-5", children: jsxs("div", { className: "card p-3", children: [
          jsx("h3", { className: "h5", children: pack.title }),
          jsxs("p", { className: "text-muted", children: [
            pack.destinationId?.name,
            " \xB7 ",
            pack.durationDays,
            " day(s)"
          ] }),
          jsxs("div", { className: "d-flex justify-content-between", children: [
            jsxs("span", { children: [
              money(pack.price),
              " \xD7 ",
              values.travellers.length
            ] }),
            jsx("strong", { children: money(pack.price * values.travellers.length) })
          ] }),
          jsx("p", { className: "small text-muted mt-3 mb-0", children: "Payment on the next step is a test simulation. No card or bank details are collected." })
        ] }) })
      ] })
    ] });
  } });
}
export {
  Checkout as default
};
