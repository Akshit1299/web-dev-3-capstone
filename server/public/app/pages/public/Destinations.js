import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import useFetch from "../../hooks/useFetch.js";
import useFilters from "../../hooks/useFilters.js";
import AsyncContent from "../../components/AsyncContent.js";
import DestinationCard from "../../components/DestinationCard.js";
import EmptyState from "../../components/EmptyState.js";
import PageBanner from "../../components/PageBanner.js";
import Pagination from "../../components/Pagination.js";
import { toQuery } from "../../services/api.js";
import { CATEGORIES } from "../../services/format.js";
function Destinations() {
  const [filters, setFilter] = useFilters({ search: "", category: "" });
  const request = useFetch(`/destinations${toQuery({ ...filters, limit: 6 })}`);
  return jsxs(Fragment, { children: [
    jsx(PageBanner, { title: "Destinations", text: "Search by name, country or the kind of trip you want." }),
    jsxs("div", { className: "container", children: [
      jsx("div", { className: "card filter-panel", children: jsxs("div", { className: "row g-2", children: [
        jsx("div", { className: "col-md-8", children: jsx(
          "input",
          {
            className: "form-control",
            placeholder: "Search by name, country or keyword",
            "aria-label": "Search",
            value: filters.search,
            onChange: (e) => setFilter({ search: e.target.value })
          }
        ) }),
        jsx("div", { className: "col-md-4", children: jsxs("select", { className: "form-select", "aria-label": "Category", value: filters.category, onChange: (e) => setFilter({ category: e.target.value }), children: [
          jsx("option", { value: "", children: "All categories" }),
          CATEGORIES.map((item) => jsx("option", { children: item }, item))
        ] }) })
      ] }) }),
      jsx(AsyncContent, { request, children: (data) => data.destinations.length ? jsxs(Fragment, { children: [
        jsx("div", { className: "row g-4", children: data.destinations.map((item) => jsx("div", { className: "col-sm-6 col-lg-4", children: jsx(DestinationCard, { destination: item }) }, item._id)) }),
        jsx(Pagination, { page: data.page, pages: data.pages, onChange: (page) => setFilter({ page }) })
      ] }) : jsx(EmptyState, { message: "No destinations match your search" }) })
    ] })
  ] });
}
export {
  Destinations as default
};
