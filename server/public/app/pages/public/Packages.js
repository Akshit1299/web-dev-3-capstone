import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import useFetch from "../../hooks/useFetch.js";
import useFilters from "../../hooks/useFilters.js";
import AsyncContent from "../../components/AsyncContent.js";
import PackageCard from "../../components/PackageCard.js";
import EmptyState from "../../components/EmptyState.js";
import PageBanner from "../../components/PageBanner.js";
import Pagination from "../../components/Pagination.js";
import { toQuery } from "../../services/api.js";
import { PACKAGE_TYPES } from "../../services/format.js";
function Packages() {
  const [filters, setFilter] = useFilters({ search: "", type: "", destination: "", minPrice: "", maxPrice: "", sort: "newest" });
  const request = useFetch(`/packages${toQuery({ ...filters, limit: 6 })}`);
  const places = useFetch("/destinations?limit=100");
  return jsxs(Fragment, { children: [
    jsx(PageBanner, { title: "Packages, hotels and activities", text: "Compare prices, durations and ratings, then book your dates." }),
    jsxs("div", { className: "container", children: [
      jsx("div", { className: "card filter-panel", children: jsxs("div", { className: "row g-2", children: [
        jsx("div", { className: "col-md-4", children: jsx("input", { className: "form-control", placeholder: "Search by title", "aria-label": "Search", value: filters.search, onChange: (e) => setFilter({ search: e.target.value }) }) }),
        jsx("div", { className: "col-6 col-md-2", children: jsxs("select", { className: "form-select text-capitalize", "aria-label": "Type", value: filters.type, onChange: (e) => setFilter({ type: e.target.value }), children: [
          jsx("option", { value: "", children: "All types" }),
          PACKAGE_TYPES.map((item) => jsx("option", { value: item, children: item }, item))
        ] }) }),
        jsx("div", { className: "col-6 col-md-3", children: jsxs("select", { className: "form-select", "aria-label": "Destination", value: filters.destination, onChange: (e) => setFilter({ destination: e.target.value }), children: [
          jsx("option", { value: "", children: "All destinations" }),
          places.data?.destinations.map((item) => jsx("option", { value: item._id, children: item.name }, item._id))
        ] }) }),
        jsx("div", { className: "col-md-3", children: jsxs("select", { className: "form-select", "aria-label": "Sort", value: filters.sort, onChange: (e) => setFilter({ sort: e.target.value }), children: [
          jsx("option", { value: "newest", children: "Newest first" }),
          jsx("option", { value: "priceLow", children: "Price: low to high" }),
          jsx("option", { value: "priceHigh", children: "Price: high to low" }),
          jsx("option", { value: "rating", children: "Highest rated" })
        ] }) }),
        jsx("div", { className: "col-6 col-md-2", children: jsx("input", { className: "form-control", type: "number", min: "0", placeholder: "Min price", "aria-label": "Minimum price", value: filters.minPrice, onChange: (e) => setFilter({ minPrice: e.target.value }) }) }),
        jsx("div", { className: "col-6 col-md-2", children: jsx("input", { className: "form-control", type: "number", min: "0", placeholder: "Max price", "aria-label": "Maximum price", value: filters.maxPrice, onChange: (e) => setFilter({ maxPrice: e.target.value }) }) })
      ] }) }),
      jsx(AsyncContent, { request, children: (data) => data.packages.length ? jsxs(Fragment, { children: [
        jsx("div", { className: "row g-4", children: data.packages.map((pack) => jsx("div", { className: "col-sm-6 col-lg-4", children: jsx(PackageCard, { pack }) }, pack._id)) }),
        jsx(Pagination, { page: data.page, pages: data.pages, onChange: (page) => setFilter({ page }) })
      ] }) : jsx(EmptyState, { message: "No packages match these filters" }) })
    ] })
  ] });
}
export {
  Packages as default
};
