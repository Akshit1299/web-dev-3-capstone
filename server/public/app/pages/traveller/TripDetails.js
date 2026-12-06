import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch.js";
import useAction from "../../hooks/useAction.js";
import AsyncContent from "../../components/AsyncContent.js";
import PageHeader from "../../components/PageHeader.js";
import ItineraryForm from "../../components/ItineraryForm.js";
import ItineraryDay from "../../components/ItineraryDay.js";
import StatusBadge from "../../components/StatusBadge.js";
import { api } from "../../services/api.js";
import { formatDate } from "../../services/format.js";
const DAY = 24 * 60 * 60 * 1e3;
function TripDetails() {
  const { id } = useParams();
  const request = useFetch(`/trips/${id}`);
  const { busy, run } = useAction();
  const [editing, setEditing] = useState(null);
  const save = (values) => run(async () => {
    if (editing) await api.put(`/trips/${id}/items/${editing._id}`, values);
    else await api.post(`/trips/${id}/items`, values);
    setEditing(null);
    await request.reload();
  }, editing ? "Activity updated" : "Activity added");
  const remove = (item) => {
    if (!window.confirm(`Remove "${item.title}" from the itinerary?`)) return;
    run(async () => {
      await api.delete(`/trips/${id}/items/${item._id}`);
      if (editing?._id === item._id) setEditing(null);
      await request.reload();
    }, "Activity removed");
  };
  const move = (dayItems, index, step) => {
    const ids = dayItems.map((item) => item._id);
    [ids[index], ids[index + step]] = [ids[index + step], ids[index]];
    run(async () => {
      await api.put(`/trips/${id}/reorder`, { dayNumber: dayItems[index].dayNumber, itemIds: ids });
      await request.reload();
    });
  };
  return jsx(AsyncContent, { request, children: ({ trip, items, bookings }) => {
    const days = Math.round((new Date(trip.endDate) - new Date(trip.startDate)) / DAY) + 1;
    return jsxs(Fragment, { children: [
      jsxs(PageHeader, { title: trip.title, children: [
        jsx(Link, { className: "btn btn-outline-primary", to: `/trips/${id}/edit`, children: "Edit trip" }),
        jsx(Link, { className: "btn btn-primary", to: `/packages?destination=${trip.destinationId?._id}`, children: "Find packages" })
      ] }),
      jsxs("p", { className: "text-muted mb-1", children: [
        trip.destinationId?.name,
        " \xB7 ",
        formatDate(trip.startDate),
        " to ",
        formatDate(trip.endDate)
      ] }),
      jsxs("p", { className: "small", children: [
        "Travellers: ",
        trip.travellers.map((person) => `${person.name} (${person.age})`).join(", ")
      ] }),
      trip.notes && jsx("div", { className: "alert alert-light border", children: trip.notes }),
      bookings.length > 0 && jsxs("div", { className: "card p-3 mb-3", children: [
        jsx("h3", { className: "h6", children: "Linked bookings" }),
        bookings.map((booking) => jsxs("div", { className: "d-flex justify-content-between mb-1", children: [
          jsxs(Link, { to: `/bookings/${booking._id}`, children: [
            booking.packageId?.title,
            " (",
            booking.bookingRef,
            ")"
          ] }),
          jsx(StatusBadge, { value: booking.status })
        ] }, booking._id))
      ] }),
      jsxs("div", { className: "row g-4", children: [
        jsx("div", { className: "col-lg-7", children: Array.from({ length: days }, (_, i) => jsx(
          ItineraryDay,
          {
            day: i + 1,
            date: new Date(new Date(trip.startDate).getTime() + i * DAY),
            items: items.filter((item) => item.dayNumber === i + 1),
            busy,
            onMove: move,
            onEdit: setEditing,
            onRemove: remove
          },
          i
        )) }),
        jsx("div", { className: "col-lg-5", children: jsx(ItineraryForm, { days, item: editing, busy, onSave: save, onCancel: () => setEditing(null) }, editing?._id || "new") })
      ] })
    ] });
  } });
}
export {
  TripDetails as default
};
