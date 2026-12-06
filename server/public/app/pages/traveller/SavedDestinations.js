import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch.js";
import useAction from "../../hooks/useAction.js";
import { useAuth } from "../../context/AuthContext.js";
import AsyncContent from "../../components/AsyncContent.js";
import PageHeader from "../../components/PageHeader.js";
import DestinationCard from "../../components/DestinationCard.js";
import EmptyState from "../../components/EmptyState.js";
import { api } from "../../services/api.js";
function SavedDestinations() {
  const request = useFetch("/profile/saved");
  const { setUser } = useAuth();
  const { busy, run } = useAction();
  const remove = (id) => run(async () => {
    const data = await api.delete(`/profile/saved/${id}`);
    setUser(data.user);
    await request.reload();
  }, "Removed from saved places");
  return jsxs(Fragment, { children: [
    jsx(PageHeader, { title: "Saved places" }),
    jsx(AsyncContent, { request, children: ({ destinations }) => destinations.length ? jsx("div", { className: "row g-3", children: destinations.map((item) => jsx("div", { className: "col-md-6 col-xl-4", children: jsx(DestinationCard, { destination: item, children: jsx("button", { className: "btn btn-sm btn-outline-danger", disabled: busy, onClick: () => remove(item._id), children: "Remove" }) }) }, item._id)) }) : jsx(EmptyState, { message: "You have not saved any destinations", children: jsx(Link, { className: "btn btn-primary", to: "/destinations", children: "Explore destinations" }) }) })
  ] });
}
export {
  SavedDestinations as default
};
