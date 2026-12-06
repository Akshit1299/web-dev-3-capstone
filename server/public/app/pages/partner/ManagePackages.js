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
import StatusBadge from "../../components/StatusBadge.js";
import { api, toQuery } from "../../services/api.js";
import { money } from "../../services/format.js";
function ManagePackages() {
  const { user } = useAuth();
  const [filters, setFilter] = useFilters({ search: "" });
  const request = useFetch(`/packages/manage${toQuery(filters)}`);
  const { busy, run } = useAction();
  const remove = (pack) => {
    if (!window.confirm(`Delete "${pack.title}"?`)) return;
    run(async () => {
      await api.delete(`/packages/${pack._id}`);
      if (request.data.packages.length === 1 && filters.page > 1) setFilter({ page: filters.page - 1 });
      else await request.reload();
    }, "Package deleted");
  };
  return jsxs(Fragment, { children: [
    jsx(PageHeader, { title: "Packages and services", children: jsx(Link, { className: "btn btn-primary", to: "/manage/packages/new", children: "Add package" }) }),
    jsx("input", { className: "form-control mb-3", style: { maxWidth: 360 }, placeholder: "Search by title", "aria-label": "Search", value: filters.search, onChange: (e) => setFilter({ search: e.target.value }) }),
    jsx(AsyncContent, { request, children: (data) => data.packages.length ? jsxs(Fragment, { children: [
      jsx("div", { className: "card table-responsive", children: jsxs("table", { className: "table align-middle mb-0", children: [
        jsx("thead", { children: jsxs("tr", { children: [
          jsx("th", { children: "Title" }),
          jsx("th", { children: "Destination" }),
          user.role === "admin" && jsx("th", { children: "Provider" }),
          jsx("th", { children: "Price" }),
          jsx("th", { children: "Capacity" }),
          jsx("th", { children: "Status" }),
          jsx("th", {})
        ] }) }),
        jsx("tbody", { children: data.packages.map((pack) => jsxs("tr", { children: [
          jsx("td", { children: jsx(Link, { to: `/packages/${pack._id}`, children: pack.title }) }),
          jsx("td", { children: pack.destinationId?.name }),
          user.role === "admin" && jsx("td", { children: pack.providerId?.name }),
          jsx("td", { children: money(pack.price) }),
          jsx("td", { children: pack.capacity }),
          jsx("td", { children: jsx(StatusBadge, { value: pack.status }) }),
          jsxs("td", { className: "text-nowrap", children: [
            jsx(Link, { className: "btn btn-sm btn-outline-primary me-2", to: `/manage/packages/${pack._id}/edit`, children: "Edit" }),
            jsx("button", { className: "btn btn-sm btn-outline-danger", disabled: busy, onClick: () => remove(pack), children: "Delete" })
          ] })
        ] }, pack._id)) })
      ] }) }),
      jsx(Pagination, { page: data.page, pages: data.pages, onChange: (page) => setFilter({ page }) })
    ] }) : jsx(EmptyState, { message: "No packages found" }) })
  ] });
}
export {
  ManagePackages as default
};
