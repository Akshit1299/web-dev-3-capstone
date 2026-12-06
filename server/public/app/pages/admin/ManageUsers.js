import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import useFetch from "../../hooks/useFetch.js";
import useFilters from "../../hooks/useFilters.js";
import useAction from "../../hooks/useAction.js";
import { useAuth } from "../../context/AuthContext.js";
import AsyncContent from "../../components/AsyncContent.js";
import PageHeader from "../../components/PageHeader.js";
import EmptyState from "../../components/EmptyState.js";
import Pagination from "../../components/Pagination.js";
import UserRow from "../../components/UserRow.js";
import { api, toQuery } from "../../services/api.js";
import { ROLES } from "../../services/format.js";
function ManageUsers() {
  const { user: me } = useAuth();
  const [filters, setFilter] = useFilters({ search: "", role: "" });
  const request = useFetch(`/admin/users${toQuery(filters)}`);
  const { busy, run } = useAction();
  const update = (user, changes, question) => {
    if (!window.confirm(question)) return;
    run(async () => {
      await api.patch(`/admin/users/${user._id}`, changes);
      await request.reload();
    }, "User updated");
  };
  return jsxs(Fragment, { children: [
    jsx(PageHeader, { title: "Users" }),
    jsxs("div", { className: "row g-2 mb-3", children: [
      jsx("div", { className: "col-sm-6 col-lg-4", children: jsx("input", { className: "form-control", placeholder: "Search by name or email", "aria-label": "Search", value: filters.search, onChange: (e) => setFilter({ search: e.target.value }) }) }),
      jsx("div", { className: "col-sm-4 col-lg-3", children: jsxs("select", { className: "form-select text-capitalize", "aria-label": "Role", value: filters.role, onChange: (e) => setFilter({ role: e.target.value }), children: [
        jsx("option", { value: "", children: "All roles" }),
        ROLES.map((role) => jsx("option", { value: role, children: role }, role))
      ] }) })
    ] }),
    jsx(AsyncContent, { request, children: (data) => data.users.length ? jsxs(Fragment, { children: [
      jsx("div", { className: "card table-responsive", children: jsxs("table", { className: "table align-middle mb-0", children: [
        jsx("thead", { children: jsxs("tr", { children: [
          jsx("th", { children: "Name" }),
          jsx("th", { children: "Email" }),
          jsx("th", { children: "Role" }),
          jsx("th", { children: "Status" }),
          jsx("th", {})
        ] }) }),
        jsx("tbody", { children: data.users.map((user) => jsx(UserRow, { user, isSelf: user._id === me._id, busy, onUpdate: update }, user._id)) })
      ] }) }),
      jsx(Pagination, { page: data.page, pages: data.pages, onChange: (page) => setFilter({ page }) })
    ] }) : jsx(EmptyState, { message: "No users found" }) })
  ] });
}
export {
  ManageUsers as default
};
