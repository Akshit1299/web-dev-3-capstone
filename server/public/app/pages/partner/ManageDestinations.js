import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch.js";
import useFilters from "../../hooks/useFilters.js";
import useAction from "../../hooks/useAction.js";
import { useAuth } from "../../context/AuthContext.js";
import AsyncContent from "../../components/AsyncContent.js";
import PageHeader from "../../components/PageHeader.js";
import EmptyState from "../../components/EmptyState.js";
import Pagination from "../../components/Pagination.js";
import { api, toQuery } from "../../services/api.js";
function ManageDestinations() {
  const { user } = useAuth();
  const [filters, setFilter] = useFilters({ search: "" });
  const request = useFetch(`/destinations${toQuery({ ...filters, limit: 10, mine: user.role === "partner" })}`);
  const { busy, run } = useAction();
  const remove = (item) => {
    if (!window.confirm(`Delete "${item.name}"?`)) return;
    run(async () => {
      await api.delete(`/destinations/${item._id}`);
      if (request.data.destinations.length === 1 && filters.page > 1) setFilter({ page: filters.page - 1 });
      else await request.reload();
    }, "Destination deleted");
  };
  return jsxs(Fragment, { children: [
    jsx(PageHeader, { title: user.role === "admin" ? "Destinations" : "My destinations", children: jsx(Link, { className: "btn btn-primary", to: "/manage/destinations/new", children: "Add destination" }) }),
    jsx("input", { className: "form-control mb-3", style: { maxWidth: 360 }, placeholder: "Search destinations", "aria-label": "Search", value: filters.search, onChange: (e) => setFilter({ search: e.target.value }) }),
    jsx(AsyncContent, { request, children: (data) => data.destinations.length ? jsxs(Fragment, { children: [
      jsx("div", { className: "card table-responsive", children: jsxs("table", { className: "table align-middle mb-0", children: [
        jsx("thead", { children: jsxs("tr", { children: [
          jsx("th", { children: "Name" }),
          jsx("th", { children: "Country" }),
          jsx("th", { children: "Category" }),
          jsx("th", { children: "Best time" }),
          jsx("th", {})
        ] }) }),
        jsx("tbody", { children: data.destinations.map((item) => jsxs("tr", { children: [
          jsx("td", { children: jsx(Link, { to: `/destinations/${item._id}`, children: item.name }) }),
          jsx("td", { children: item.country }),
          jsx("td", { children: item.category }),
          jsx("td", { children: item.bestSeason }),
          jsxs("td", { className: "text-nowrap", children: [
            jsx(Link, { className: "btn btn-sm btn-outline-primary me-2", to: `/manage/destinations/${item._id}/edit`, children: "Edit" }),
            jsx("button", { className: "btn btn-sm btn-outline-danger", disabled: busy, onClick: () => remove(item), children: "Delete" })
          ] })
        ] }, item._id)) })
      ] }) }),
      jsx(Pagination, { page: data.page, pages: data.pages, onChange: (page) => setFilter({ page }) })
    ] }) : jsx(EmptyState, { message: "No destinations found" }) })
  ] });
}
export {
  ManageDestinations as default
};
