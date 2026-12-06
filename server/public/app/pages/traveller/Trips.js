import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch.js";
import useFilters from "../../hooks/useFilters.js";
import useAction from "../../hooks/useAction.js";
import AsyncContent from "../../components/AsyncContent.js";
import PageHeader from "../../components/PageHeader.js";
import EmptyState from "../../components/EmptyState.js";
import Pagination from "../../components/Pagination.js";
import { api, toQuery } from "../../services/api.js";
import { formatDate, imageOf } from "../../services/format.js";
function Trips() {
  const [filters, setFilter] = useFilters({});
  const request = useFetch(`/trips${toQuery(filters)}`);
  const { busy, run } = useAction();
  const remove = (trip) => {
    if (!window.confirm(`Delete the trip "${trip.title}" and its itinerary?`)) return;
    run(async () => {
      await api.delete(`/trips/${trip._id}`);
      if (request.data.trips.length === 1 && filters.page > 1) setFilter({ page: filters.page - 1 });
      else await request.reload();
    }, "Trip deleted");
  };
  return jsxs(Fragment, { children: [
    jsx(PageHeader, { title: "My trips", children: jsx(Link, { className: "btn btn-primary", to: "/trips/new", children: "New trip" }) }),
    jsx(AsyncContent, { request, children: (data) => data.trips.length ? jsxs(Fragment, { children: [
      jsx("div", { className: "row g-3", children: data.trips.map((trip) => jsx("div", { className: "col-md-6 col-xl-4", children: jsxs("div", { className: "card h-100 overflow-hidden", children: [
        jsx("img", { className: "card-image", src: imageOf(trip.destinationId), alt: trip.destinationId?.name || "" }),
        jsxs("div", { className: "card-body", children: [
          jsx("h3", { className: "h6", children: trip.title }),
          jsxs("p", { className: "small text-muted", children: [
            trip.destinationId?.name,
            " \xB7 ",
            formatDate(trip.startDate),
            " to ",
            formatDate(trip.endDate),
            " \xB7 ",
            trip.travellers.length,
            " traveller(s)"
          ] }),
          jsxs("div", { className: "d-flex gap-2", children: [
            jsx(Link, { className: "btn btn-sm btn-primary", to: `/trips/${trip._id}`, children: "Itinerary" }),
            jsx(Link, { className: "btn btn-sm btn-outline-primary", to: `/trips/${trip._id}/edit`, children: "Edit" }),
            jsx("button", { className: "btn btn-sm btn-outline-danger", disabled: busy, onClick: () => remove(trip), children: "Delete" })
          ] })
        ] })
      ] }) }, trip._id)) }),
      jsx(Pagination, { page: data.page, pages: data.pages, onChange: (page) => setFilter({ page }) })
    ] }) : jsx(EmptyState, { message: "You have not planned any trips yet", children: jsx(Link, { className: "btn btn-primary", to: "/trips/new", children: "Plan your first trip" }) }) })
  ] });
}
export {
  Trips as default
};
