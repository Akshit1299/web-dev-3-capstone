import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import useFetch from "../../hooks/useFetch.js";
import useFilters from "../../hooks/useFilters.js";
import { useAuth } from "../../context/AuthContext.js";
import AsyncContent from "../../components/AsyncContent.js";
import PageHeader from "../../components/PageHeader.js";
import BookingTable from "../../components/BookingTable.js";
import EmptyState from "../../components/EmptyState.js";
import Pagination from "../../components/Pagination.js";
import { toQuery } from "../../services/api.js";
import { BOOKING_STATUS } from "../../services/format.js";
function Bookings() {
  const { user } = useAuth();
  const [filters, setFilter] = useFilters({ status: "", search: "" });
  const request = useFetch(`/bookings${toQuery(filters)}`);
  const title = { traveller: "My bookings", partner: "Booking requests", admin: "All bookings" }[user.role];
  return jsxs(Fragment, { children: [
    jsx(PageHeader, { title }),
    jsxs("div", { className: "row g-2 mb-3", children: [
      jsx("div", { className: "col-sm-6 col-lg-4", children: jsx("input", { className: "form-control", placeholder: "Search by booking reference", "aria-label": "Search", value: filters.search, onChange: (e) => setFilter({ search: e.target.value }) }) }),
      jsx("div", { className: "col-sm-4 col-lg-3", children: jsxs("select", { className: "form-select text-capitalize", "aria-label": "Status", value: filters.status, onChange: (e) => setFilter({ status: e.target.value }), children: [
        jsx("option", { value: "", children: "All statuses" }),
        BOOKING_STATUS.map((item) => jsx("option", { value: item, children: item }, item))
      ] }) })
    ] }),
    jsx(AsyncContent, { request, children: (data) => data.bookings.length ? jsxs(Fragment, { children: [
      jsx(BookingTable, { bookings: data.bookings, showTraveller: user.role !== "traveller" }),
      jsx(Pagination, { page: data.page, pages: data.pages, onChange: (page) => setFilter({ page }) })
    ] }) : jsx(EmptyState, { message: "No bookings found" }) })
  ] });
}
export {
  Bookings as default
};
